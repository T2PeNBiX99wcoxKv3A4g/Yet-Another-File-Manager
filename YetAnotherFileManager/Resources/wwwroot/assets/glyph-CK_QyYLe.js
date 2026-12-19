import{At as e,Cn as t,D as n,Et as r,H as i,Ht as a,I as o,On as s,P as c,Pt as l,R as u,Rt as d,Tn as f,V as p,Y as m,c as h,ct as g,gn as _,hn as v,i as y,it as b,lt as x,ot as S,s as C,tt as w,yn as T}from"./buttons-BdGfPVuI.js";import{C as E,G as D,K as O,O as ee,S as k,U as A,et as j,g as te,q as M,rt as ne,w as re}from"./scrollbars-rL5c0pEA.js";import{C as ie,G as ae,Tt as oe,a as se,b as ce,j as N,n as le,o as ue,t as de}from"./ConfirmDialog-cjBG2nLB.js";import{A as fe,i as P,k as pe,x as me}from"./dialogs-CJW1jEY2.js";import{A as he,S as ge,T as _e,f as ve,j as ye,o as be,p as xe,q as F}from"./share-DyxJiyWY.js";import{c as Se,r as Ce,s as we,t as Te}from"./grouping-CUPgniLK.js";import{_ as Ee,a as De,c as I,g as L,i as Oe,l as R,n as ke,p as Ae,t as je}from"./ssh-BzAAbrnb.js";import{t as Me}from"./atoms-CCyGdX2b.js";import{i as Ne,n as Pe,r as Fe,t as Ie}from"./dialog-Btuf-pZ0.js";import{a as Le,t as Re}from"./SelectMenu-D-xfhNRt.js";import{C as ze,_ as Be,a as Ve,b as He,g as Ue,h as We,i as Ge,l as Ke,n as qe,o as Je,r as Ye,s as Xe,t as Ze,u as Qe,v as $e,w as et,y as tt}from"./EntryTiles-BKAKa2E7.js";import{t as nt}from"./IconPicker-DkIVt-NN.js";var rt=`home`;function it(e){return e.split(`:`)[0]===rt}function at(e){return e.startsWith(`folder:`)||it(e)?`folder`:e.split(`:`)[0]}function ot(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function st(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>D(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(k(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var z=s(f(),1),B=_(),ct=null,lt=null;function ut(e){ct=e}function dt(e){lt=e}function ft(e){return ct?ct(e):Promise.resolve(null)}function pt(e){return lt?lt(e):Promise.resolve(!1)}function mt(e){let t=e.host?.trim()??``,n=e.username?.trim()??``;return`${n?`${n}@${t}`:t}${e.port&&e.port!==22?`:${e.port}`:``}`}function ht(e){return e.name?.trim()||mt(e)}function gt(e){let t=e.name?.trim(),n=mt(e);return t?`${t} (${n})`:n}var _t={authentication_failed:`Authentication failed. Check the username and password and try again.`,invalid_passphrase:`The passphrase did not unlock the private key. Try again.`,host_key_changed_message:`The host key for {host}:{port} has changed.
New key ({algorithm}): {fingerprint}
Previously trusted: {expected}
Forget the saved host key from the connection menu before connecting again.`,ssh_key_error:`The private key file could not be read: {error}`,ssh_public_key_selected:`That is a public key (.pub). Choose the matching private key without the .pub extension; the public key belongs on the server in ~/.ssh/authorized_keys.`,ssh_system_failed:`System SSH could not connect: {error}`,ssh_connection_failed:`Could not connect to the SSH server: {error}`,ssh_connection_not_found:`That SSH connection no longer exists.`,ssh_unavailable:`SSH connections need the desktop app.`,ssh_invalid_connection:`The SSH connection settings are not valid: {error}`};function vt(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n])):e}var yt=((e,t)=>vt(_t[e]??e,t));async function bt(e,t=yt){let n=t,r=gt(e),i=e.auth===`key`;if(e.client===`system`){try{let t=await je(e.id,{});if(t.ok)return t.location??null;await P(n(`ssh_system_failed`,{error:t.error?.trim()||t.errorCode||`unknown error`}))}catch(e){await P(n(`ssh_system_failed`,{error:e instanceof Error?e.message:String(e)}))}return null}let a,o,s,c,l=!1,u;for(;;){let t={};i?o!==void 0&&(t.passphrase=o):a!==void 0&&(t.password=a),l&&u&&(t.trustHostKey=!0,t.hostKeyFingerprint=u);let d;try{d=await je(e.id,t)}catch(e){return await P(n(`ssh_connection_failed`,{error:e instanceof Error?e.message:String(e)})),null}if(d.ok)return d.location??null;let f=d.errorCode??``;switch(f){case`password_required`:{let e=await ft({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`auth_failed`:{if(i)return await P(n(`authentication_failed`)),null;a=void 0,s=n(`authentication_failed`);let e=await ft({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`passphrase_required`:{let e=await ft({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`invalid_passphrase`:{o=void 0,c=n(`invalid_passphrase`);let e=await ft({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`host_key_unknown`:{let t=d.hostKeyAlgorithm??``,n=d.hostKeyFingerprint??``;if(!await pt({connectionLabel:r,host:e.host,port:e.port,algorithm:t,fingerprint:n}))return null;l=!0,u=n;break}case`host_key_changed`:return await P(n(`host_key_changed_message`,{host:e.host,port:e.port,algorithm:d.hostKeyAlgorithm??``,fingerprint:d.hostKeyFingerprint??``,expected:d.expectedHostKeyFingerprint??``})),null;case`key_error`:return await P(n(`ssh_key_error`,{error:d.error?.trim()||f})),null;case`public_key_selected`:return await P(n(`ssh_public_key_selected`)),null;case`connection_failed`:return await P(n(`ssh_connection_failed`,{error:d.error?.trim()||f})),null;case`not_found`:return await P(n(`ssh_connection_not_found`)),null;case`unavailable`:return await P(n(`ssh_unavailable`)),null;case`invalid`:return await P(n(`ssh_invalid_connection`,{error:d.error?.trim()||f})),null;default:return await P(d.error?.trim()||n(`ssh_connection_failed`,{error:f})),null}}}var xt={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:8,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:9,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,platforms:[`windows`],addable:!0,defaultPinned:!1},ssh:{title:`ssh`,addOrder:10,defaultOrder:7,addable:!0,defaultPinned:!1}},V=xt;function St(e){return V[e]??V.folder}var Ct=Object.keys(xt),wt=Ct.filter(e=>V[e].defaultOrder!==void 0).sort((e,t)=>(V[e].defaultOrder??0)-(V[t].defaultOrder??0));Object.fromEntries(Ct.map(e=>[e,V[e].title]));var Tt=wt.filter(e=>V[e].defaultPinned),Et=Ct.filter(e=>V[e].addable).sort((e,t)=>(V[e].addOrder??2**53-1)-(V[t].addOrder??2**53-1));function Dt(e,t){let n=V[e].platforms;if(!n||t===void 0)return!0;let r=t.toLowerCase();return n.some(e=>e===r)}function Ot(e){return Ct.filter(t=>Dt(t,e))}function kt(e){return wt.filter(t=>Dt(t,e))}function At(e){return Tt.filter(t=>Dt(t,e))}function jt(e){return Et.filter(t=>Dt(t,e))}var Mt=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function Nt(e){let t=e&&e.length>0?e:Mt;return new Set(t.map(e=>at(e)))}function Pt(e,t,n){let r=kt(n),i=Nt(t),a=r.filter(e=>!i.has(e));if(a.length===0)return[...e];let o=[...e],s=new Set(o.map(e=>at(e))),c=new Map(r.map((e,t)=>[e,t]));for(let e of a){if(s.has(e))continue;let t=c.get(e)??r.length,n=o.findIndex(e=>{let n=c.get(at(e));return n!==void 0&&n>t});o.splice(n<0?o.length:n,0,e),s.add(e)}return o}function Ft(e){return e.startsWith(`folder:`)||it(e)?!0:Ct.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}function It(e,t=``,n){let r=e?.overviewPanels,i=e?.overviewHidden??[],a=r==null?kt(n):Pt(r,e?.overviewPanelCatalog,n),o=[...new Set(a)].filter(e=>!i.includes(e)&&Ft(e)&&Dt(at(e),n)),s=e?.overviewTitles??{},c=e?.overviewViews??{},l=e?.overviewIcons??{},u=e?.overviewPinned??At(n);return o.map(n=>{let r=at(n),i=St(r);return{id:n,kind:r,path:r===`folder`?it(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:s[n]??Lt(n,r),view:c[n]===`grid`?`grid`:c[n]===`list`?`list`:i.defaultView??`list`,icon:l[n],pinned:u.includes(n)}})}function Lt(e,t){return it(e)?`home`:t===`folder`?k(e.slice(7))||e:`${St(t).title}${ot(e)}`}var Rt={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function zt(e){return!e.kind||e.kind===`volume`}function Bt(e){return e.provider&&Rt[e.provider]?Rt[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function Vt({drive:e,size:t=18}){return e.kind===`cloud`?(0,B.jsx)(u,{size:t}):e.kind===`wsl`?(0,B.jsx)(a,{size:t}):e.kind===`network`?(0,B.jsx)(l,{size:t}):(0,B.jsx)(m,{size:t})}function Ht({value:e,onChange:t,onCommit:n,onCancel:r,maxLength:a=120}){let o=v();return(0,B.jsxs)(Ut,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,B.jsx)(`input`,{autoFocus:!0,maxLength:a,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&n(),e.key===`Escape`&&r()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,B.jsx)(Wt,{onClick:r,title:o(`cancel`),type:`button`,children:(0,B.jsx)(i,{size:11})}),(0,B.jsx)(Wt,{$apply:!0,onClick:n,title:o(`rename_volume`),type:`button`,children:(0,B.jsx)(c,{size:12})})]})}var Ut=t.span`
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
`,Wt=t.button`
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
`,Gt=(0,z.createContext)(null);function H(){let e=(0,z.useContext)(Gt);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var Kt=t.button`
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
`,qt=t.button`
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
`,Jt=t.div`
    position: relative;
    display: inline-flex;
`,Yt=t.div`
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
`,Xt=t.button`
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
`,Zt=t.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Qt=t.section`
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
`,$t=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,en=t.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,tn=t.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,nn=t.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,rn=t.input`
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
`,an=t.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,on=t.div`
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
`,U=t.span`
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
`,W=t.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,G=t.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,K=t.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,q=t.button`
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
`,J=t.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,sn=t.button`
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
`,cn=t.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,ln=t.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,un=t.span`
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
`,dn=t.span`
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
`,fn=t(G)`
    color: inherit;
    opacity: 0.8;
`,pn=t.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,mn=t.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,hn=t.button`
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
`,gn=t.button`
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
`,_n=t.button`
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
`,Y=t.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function vn({panel:e}){let t=v(),{drives:n,editing:i,platform:a,selectedPath:o,pickCard:s,onOpen:c,openCardMenu:l,driveRename:u,setDriveRename:d,startDriveRename:f,applyDriveRename:p}=H();if(n.length===0)return(0,B.jsx)(Y,{children:t(`no_drives_are_available`)});let m=a===`windows`,h=n.map(n=>{let a=zt(n),h=a&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,g=Math.round(Math.min(Math.max(h,0),1)*100),_=M(h),v=a?(0,B.jsx)(cn,{"aria-hidden":`true`,children:(0,B.jsx)(ln,{style:{width:`${g}%`,background:_}})}):null,y=u?.drive.name===n.name,b=y?(0,B.jsx)(Ht,{maxLength:32,onCancel:()=>d(null),onChange:e=>d({drive:n,label:e}),onCommit:()=>void p(),value:u?.label??``}):(0,B.jsx)(B.Fragment,{children:re(n)}),x=!y&&i&&m&&a&&(0,B.jsx)(_n,{onClick:e=>{e.stopPropagation(),f(n)},title:t(`rename_volume`),type:`button`,children:(0,B.jsx)(r,{size:11})}),S=a?(0,B.jsx)(fn,{children:t(`free_free_of_total`,{free:ee(n.freeSpace),total:ee(n.totalSize)})}):(0,B.jsx)(fn,{children:Bt(n)});return e.view===`grid`?(0,B.jsxs)(on,{$plain:!1,$selected:o===n.name,onClick:e=>{!y&&s(n.name,!0)||y||c(n.name,F(e))},onDoubleClick:()=>!y&&c(n.name,!1),onContextMenu:e=>!y&&l(e,n.name,!0),title:n.name,children:[v,(0,B.jsxs)(un,{children:[(0,B.jsx)(U,{children:(0,B.jsx)(Vt,{drive:n,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsxs)(`strong`,{children:[b,y&&E(n),x]}),S]}),a&&(0,B.jsxs)(dn,{$ink:O(h),children:[g,`%`]})]})]},n.name):(0,B.jsxs)(q,{as:y?`div`:`button`,$selected:o===n.name,onClick:y?void 0:e=>{s(n.name,!0)||c(n.name,F(e))},onDoubleClick:y?void 0:()=>c(n.name,!1),onContextMenu:y?void 0:e=>l(e,n.name,!0),title:n.name,type:y?void 0:`button`,children:[v,(0,B.jsxs)(un,{children:[(0,B.jsx)(Vt,{drive:n,size:18}),(0,B.jsxs)(J,{children:[(0,B.jsxs)(`strong`,{children:[b,y&&E(n),x]}),S]}),a&&(0,B.jsxs)(dn,{$ink:O(h),children:[g,`%`]})]})]},n.name)});return e.view===`grid`?(0,B.jsx)(an,{children:h}):(0,B.jsx)(K,{children:h})}function yn({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function bn(t,r,i){return[{label:t(`open`),icon:(0,B.jsx)(n,{size:14}),onSelect:r},{label:t(`open_in_new_tab`),icon:(0,B.jsx)(e,{size:14}),onSelect:i}]}function xn(t,r){let o=r.local??!0,s=[{label:t(`open`),icon:(0,B.jsx)(n,{size:14}),onSelect:r.onOpen}];return r.onOpenInNewTab&&s.push({label:t(`open_in_new_tab`),icon:(0,B.jsx)(e,{size:14}),onSelect:r.onOpenInNewTab}),o&&(s.push({label:t(`copy_as_path`),icon:(0,B.jsx)(p,{size:14}),separatorBefore:!0,onSelect:()=>void Se(r.path)}),r.isDirectory&&s.push({label:t(`open_in_terminal`),icon:(0,B.jsx)(a,{size:14}),onSelect:()=>void me(r.path)}),r.favorite&&s.push({label:t(r.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:r.favorite.active?(0,B.jsx)(x,{size:14}):(0,B.jsx)(g,{size:14}),onSelect:r.favorite.onSelect})),r.remove&&s.push({label:t(r.remove.label),icon:(0,B.jsx)(i,{size:14}),onSelect:r.remove.onSelect}),o&&s.push({label:t(r.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:(0,B.jsx)(w,{size:14}),separatorBefore:!0,onSelect:()=>void pe(r.path)},{label:t(`properties`),icon:(0,B.jsx)(b,{size:14}),onSelect:()=>void fe([r.path])}),s}function Sn({panel:t}){let n=v(),r=Ee(),{settings:a,save:o,editing:s,selectedPath:c,pickCard:l,onOpen:u,openCardMenu:d}=H(),f=a?.favorites??[],p=async e=>{await o({favorites:f.filter(t=>t.path!==e)})},m=async(e,t)=>{e&&!f.some(t=>D(t.path,e))&&await o({favorites:[...f,{path:e,name:k(e)||e,isDirectory:t}]})},h=(e,t,n)=>{s||l(t,n)||(n?u(t,F(e)):N(t))},g=s?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(sn,{$row:t.view===`list`,onClick:()=>void he().then(e=>m(e,!1)),title:n(`pin_any_file_here`),type:`button`,children:[t.view===`list`?(0,B.jsx)(e,{size:15}):(0,B.jsx)(U,{children:(0,B.jsx)(e,{size:15})}),t.view===`list`?(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:n(`add_file`)}),(0,B.jsx)(G,{children:n(`pin_any_file_here`)})]}):(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:n(`add_file`)}),(0,B.jsx)(G,{children:n(`pin_any_file_here`)})]})]}),(0,B.jsxs)(sn,{$row:t.view===`list`,onClick:()=>void ye().then(e=>m(e,!0)),title:n(`pin_any_folder_here`),type:`button`,children:[t.view===`list`?(0,B.jsx)(e,{size:15}):(0,B.jsx)(U,{children:(0,B.jsx)(e,{size:15})}),t.view===`list`?(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:n(`add_folder`)}),(0,B.jsx)(G,{children:n(`pin_any_folder_here`)})]}):(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:n(`add_folder`)}),(0,B.jsx)(G,{children:n(`pin_any_folder_here`)})]})]})]}):null;return f.length===0&&!s?(0,B.jsx)(Y,{children:n(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):t.view===`grid`?(0,B.jsxs)(an,{children:[f.map(e=>{let t=L(r,e.path);return(0,B.jsxs)(on,{$plain:s,$selected:c===e.path,onClick:t=>h(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&u(e.path,!1),onContextMenu:t=>yn({editing:s})&&d(t,e.path,e.isDirectory),title:e.path,children:[s&&(0,B.jsx)(gn,{onClick:t=>{t.stopPropagation(),p(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,B.jsx)(i,{size:11})}),(0,B.jsx)(U,{children:t&&r.useIcons?(0,B.jsx)(R,{place:t,size:18}):(0,B.jsx)(I,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:e.path})]})]},e.path)}),g]}):(0,B.jsxs)(K,{children:[f.map(e=>{let t=L(r,e.path);return(0,B.jsxs)(q,{$selected:c===e.path,onClick:t=>h(t,e.path,e.isDirectory),onDoubleClick:()=>!s&&u(e.path,!1),onContextMenu:t=>yn({editing:s})&&d(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&r.useIcons?(0,B.jsx)(R,{place:t,size:15}):(0,B.jsx)(I,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:e.path})]}),s&&(0,B.jsx)(gn,{$inline:!0,onClick:t=>{t.stopPropagation(),p(e.path)},title:n(`remove_from_favorites`),type:`button`,children:(0,B.jsx)(i,{size:11})})]},e.path)}),g]})}function Cn({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=H(),l=r[e.id]??ge();return(0,B.jsx)(Dn,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??ae().showCheckboxes,visibilityVersion:i})}var wn=t(qe)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Tn=t(Qe)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,En=t(Ue)`
    user-select: none;
`;function Dn({path:e,mode:t,iconSize:n,gridSize:r,onOpen:i,onContextMenu:a,onPick:o,onSelectionChange:s,showCheckboxes:l,visibilityVersion:u}){let d=v(),[f,p]=(0,z.useState)(null),[m,h]=(0,z.useState)(()=>new Set),g=(0,z.useRef)(null),_=Ee();(0,z.useEffect)(()=>{e&&(p(null),ce(e).then(p,()=>p(null)))},[e,u]),(0,z.useEffect)(()=>{if(T.available)return te(`fs.changed`,t=>{typeof t?.path==`string`&&D(t.path,e)&&ce(e,!1,!1,0,void 0,void 0,!0).then(p,()=>void 0)})},[e]),(0,z.useEffect)(()=>h(new Set),[e]);let y=(0,z.useMemo)(()=>f?Ce(f.entries,Te,e=>e):[],[f]),b=(0,z.useMemo)(()=>y.flatMap(e=>e.items.map(e=>e.fullPath)),[y]);if((0,z.useEffect)(()=>s?.([...m]),[m,s]),!f)return(0,B.jsx)(Y,{children:d(`reading`)});let x=b.length>0&&m.size>=b.length,S=m.size>0&&!x,C=Math.max(34,n+14),w=(e,t)=>{let n=e.ctrlKey||e.metaKey;h(r=>{if(e.shiftKey&&g.current!==null){let e=b.indexOf(g.current),i=b.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(b[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),g.current=t,e}return g.current=t,new Set([t])})},E=e=>{g.current=e,h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},O=(e,t)=>{h(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},k=()=>{x?h(new Set):(g.current=b[0]??null,h(new Set(b)))},A=(e,t)=>{t.isDirectory?i(t.fullPath,F(e)):o?o(t.fullPath):N(t.fullPath)},j=e=>{let t=Ae(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:ee(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},M=e=>{let t=L(_,e.fullPath),n=m.has(e.fullPath);return(0,B.jsxs)(We,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>w(t,e.fullPath),onContextMenu:t=>a?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>A(t,e),title:e.name,children:[l&&(0,B.jsx)(Tn,{$checked:n,onClick:t=>{t.stopPropagation(),E(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(n?`deselect`:`select`),type:`button`,children:n&&(0,B.jsx)(c,{size:10})}),(0,B.jsx)($e,{children:(0,B.jsx)(Be,{children:t&&_.useIcons?(0,B.jsx)(R,{place:t,size:et(r)}):(0,B.jsx)(I,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:et(r)})})}),(0,B.jsxs)(En,{children:[(0,B.jsx)(He,{children:t?.name||e.name}),(0,B.jsx)(tt,{children:j(e)})]})]},e.fullPath)},ne=e=>{let t=L(_,e.fullPath),r=m.has(e.fullPath);return(0,B.jsxs)(q,{as:`div`,$height:C,$selected:r,"data-path":e.fullPath,onClick:t=>w(t,e.fullPath),onContextMenu:t=>a?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>A(t,e),title:e.name,children:[l&&(0,B.jsx)(Qe,{$checked:r,onClick:t=>{t.stopPropagation(),E(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,B.jsx)(c,{size:10})}),t&&_.useIcons?(0,B.jsx)(R,{place:t,size:n}):(0,B.jsx)(I,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:j(e)})]})]},e.fullPath)};return(0,B.jsx)(wn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||h(new Set)},children:f.entries.length===0?(0,B.jsx)(Y,{children:d(`this_folder_is_empty`)}):(0,B.jsxs)(B.Fragment,{children:[l&&(0,B.jsxs)(Xe,{children:[(0,B.jsx)(Ke,{$checked:x,$partial:S,"aria-label":d(x?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),k()},title:d(x?`select_none`:`select_all`),type:`button`,children:x?(0,B.jsx)(c,{size:10}):S?(0,B.jsx)(Ze,{}):null}),(0,B.jsx)(`span`,{children:d(x?`select_none`:`select_all`)})]}),y.map(e=>{let n=e.items.map(e=>e.fullPath),i=n.filter(e=>m.has(e)).length,a=n.length>0&&i===n.length;return(0,B.jsxs)(Je,{children:[(0,B.jsxs)(Ge,{children:[l&&(0,B.jsx)(Ke,{$checked:a,$partial:i>0&&!a,"aria-label":d(a?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),O(n,!a)},title:d(a?`select_none`:`select_all`),type:`button`,children:a?(0,B.jsx)(c,{size:10}):i>0?(0,B.jsx)(Ze,{}):null}),d(e.label),(0,B.jsx)(Ye,{children:e.items.length}),(0,B.jsx)(Ve,{})]}),t===`grid`?(0,B.jsx)(ze,{$size:r,children:e.items.map(M)}):(0,B.jsx)(K,{children:e.items.map(ne)})]},e.id)})]})})}function On({panel:e}){let t=v(),n=Ee(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=H(),[c,l]=(0,z.useState)(null),[u,d]=(0,z.useState)(null),f=e=>i?(d(e),o?.([e]),!0):!1;if((0,z.useEffect)(()=>{ie().then(l,()=>l([]))},[r]),!c)return(0,B.jsx)(Y,{children:t(`reading`)});if(c.length===0)return(0,B.jsx)(Y,{children:t(`folders_you_open_often_show_up_here`)});let p=e=>A(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),m=(e,t)=>{f(e.path)||(e.isDirectory?a(e.path,t):N(e.path))};return e.view===`grid`?(0,B.jsx)(an,{children:c.map(e=>{let t=L(n,e.path);return(0,B.jsxs)(on,{$plain:!1,$selected:u===e.path,onClick:t=>m(e,F(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):N(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,children:[(0,B.jsx)(U,{children:t&&n.useIcons?(0,B.jsx)(R,{place:t,size:18}):(0,B.jsx)(I,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:p(e)})]})]},e.path)})}):(0,B.jsx)(K,{children:c.map(e=>{let t=L(n,e.path);return(0,B.jsxs)(q,{$selected:u===e.path,onClick:t=>m(e,F(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):N(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,B.jsx)(R,{place:t,size:15}):(0,B.jsx)(I,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:p(e)})]})]},e.path)})})}function kn({panel:t}){let n=v(),{places:a,editing:o,settings:s,selectedPath:c,readOnly:l,pickCard:u,onOpen:d,openCardMenu:f,setIconEditor:p,isPlaceIconOpen:m,setPlaceIcon:h,placeRename:g,setPlaceRename:_,renamePlaceName:y,placeDrop:b,addPlace:x,removePlace:S}=H(),C=st(t,a,s),w=(e,r)=>f(e,r,!0,l?void 0:[{label:n(`remove_from_quick_access`),icon:(0,B.jsx)(i,{size:14}),onSelect:()=>void S(t,r)}]);return!o&&C.length===0?(0,B.jsx)(Y,{children:n(`no_folders_in_this_quick_access_panel_yet`)}):t.view===`grid`?(0,B.jsxs)(an,{children:[C.map(e=>(0,B.jsxs)(on,{$plain:o,$selected:c===e.path,...b(t,e.path),onClick:t=>{!o&&!u(e.path,!0)&&d(e.path,F(t))},onDoubleClick:()=>!o&&d(e.path,!1),onContextMenu:t=>yn({editing:o})&&w(t,e.path),title:e.path,children:[o&&(0,B.jsx)(gn,{onClick:n=>{n.stopPropagation(),S(t,e.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,B.jsx)(i,{size:11})}),(0,B.jsxs)(mn,{children:[o?(0,B.jsx)(hn,{onClick:t=>{t.stopPropagation(),p(m(e.path)?null:{kind:`place`,id:e.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,B.jsx)(U,{children:(0,B.jsx)(R,{place:e})})}):(0,B.jsx)(U,{children:(0,B.jsx)(R,{place:e})}),m(e.path)&&(0,B.jsx)(nt,{onPick:t=>void h(e.path,t),value:s?.placeIcons?.[e.path]??e.icon})]}),(0,B.jsxs)(W,{children:[g?.path===e.path?(0,B.jsx)(`strong`,{children:(0,B.jsx)(Ht,{onCancel:()=>_(null),onChange:t=>_({path:e.path,name:t}),onCommit:()=>void y(e.path,g?.name??``),value:g?.name??``})}):(0,B.jsxs)(`strong`,{children:[e.name,o&&(0,B.jsx)(_n,{onClick:t=>{t.stopPropagation(),p(null),_({path:e.path,name:e.name})},title:n(`rename_folder`),type:`button`,children:(0,B.jsx)(r,{size:11})})]}),(0,B.jsx)(G,{children:e.path})]})]},e.path)),o&&(0,B.jsxs)(sn,{onClick:()=>void x(t),title:n(`pin_a_folder_here`),type:`button`,children:[(0,B.jsx)(U,{children:(0,B.jsx)(e,{size:15})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:n(`add_folder`)}),(0,B.jsx)(G,{children:n(`pin_a_directory_here`)})]})]})]}):(0,B.jsxs)(K,{children:[C.map(e=>(0,B.jsxs)(q,{$selected:c===e.path,...b(t,e.path),onClick:t=>{!o&&!u(e.path,!0)&&d(e.path,F(t))},onDoubleClick:()=>!o&&d(e.path,!1),onContextMenu:t=>yn({editing:o})&&w(t,e.path),title:e.path,type:`button`,children:[(0,B.jsxs)(mn,{children:[o?(0,B.jsx)(hn,{onClick:t=>{t.stopPropagation(),p(m(e.path)?null:{kind:`place`,id:e.path})},onPointerDown:e=>e.stopPropagation(),title:n(`change_icon`),type:`button`,children:(0,B.jsx)(R,{place:e,size:15})}):(0,B.jsx)(R,{place:e,size:15}),m(e.path)&&(0,B.jsx)(nt,{onPick:t=>void h(e.path,t),value:s?.placeIcons?.[e.path]??e.icon})]}),(0,B.jsxs)(J,{children:[g?.path===e.path?(0,B.jsx)(`strong`,{children:(0,B.jsx)(Ht,{onCancel:()=>_(null),onChange:t=>_({path:e.path,name:t}),onCommit:()=>void y(e.path,g?.name??``),value:g?.name??``})}):(0,B.jsxs)(`strong`,{children:[e.name,o&&(0,B.jsx)(_n,{onClick:t=>{t.stopPropagation(),p(null),_({path:e.path,name:e.name})},title:n(`rename_folder`),type:`button`,children:(0,B.jsx)(r,{size:11})})]}),(0,B.jsx)(G,{children:e.path})]}),o&&(0,B.jsx)(gn,{$inline:!0,onClick:n=>{n.stopPropagation(),S(t,e.path)},title:n(`remove_from_quick_access`),type:`button`,children:(0,B.jsx)(i,{size:11})})]},e.path)),o&&(0,B.jsxs)(sn,{$row:!0,onClick:()=>void x(t),title:n(`pin_a_folder_here`),type:`button`,children:[(0,B.jsx)(e,{size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:n(`add_folder`)}),(0,B.jsx)(G,{children:n(`pin_a_directory_here`)})]})]})]})}function An({panel:e}){let t=v(),n=Ee(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=H();if(r.length===0)return(0,B.jsx)(Y,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?(0,B.jsx)(an,{children:l.map(e=>{let t=L(n,e.path);return(0,B.jsxs)(on,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,F(t)):N(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):N(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[(0,B.jsx)(U,{children:t&&n.useIcons?(0,B.jsx)(R,{place:t,size:18}):(0,B.jsx)(I,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:e.path})]})]},e.path)})}):(0,B.jsx)(K,{children:l.map(e=>{let t=L(n,e.path);return(0,B.jsxs)(q,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,F(t)):N(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):N(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,B.jsx)(R,{place:t,size:15}):(0,B.jsx)(I,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:e.path})]})]},e.path)})})}function jn(){let e=v(),{onOpen:t,platform:n}=H(),[r,i]=(0,z.useState)([]),[a,o]=(0,z.useState)(null),[s,c]=(0,z.useState)(``),[u,d]=(0,z.useState)(null);(0,z.useEffect)(()=>{if(T.available)return xe().then(i,()=>void 0),T.on(e=>{e.type===`share.peers`&&be().then(i,()=>void 0)})},[]);let f=async e=>{o(e.id);try{await ve(e.host,e.port)}finally{o(null)}},p=async()=>{let e=s.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){o(`manual`);try{await ve(n,r)}finally{o(null)}}};return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Mn,{children:[(0,B.jsxs)(Nn,{children:[(0,B.jsx)(Pn,{onChange:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&p()},placeholder:e(`address_e_g_192_168_1_20_45701`),value:s}),(0,B.jsx)(zn,{disabled:a!==null||!s.includes(`:`),onClick:()=>void p(),type:`button`,children:e(a===`manual`?`pairing`:`pair_by_address`)})]}),r.length===0&&(0,B.jsx)(Y,{children:e(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),r.map(n=>(0,B.jsxs)(Fn,{children:[(0,B.jsxs)(In,{children:[(0,B.jsx)(l,{size:14}),(0,B.jsx)(Ln,{title:n.host,children:n.name}),(0,B.jsx)(Rn,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?e(`paired`):e(`offline`):e(`not_paired`)}),!n.paired&&n.online&&(0,B.jsx)(zn,{disabled:a===n.id,onClick:()=>void f(n),type:`button`,children:a===n.id?e(`pairing`):e(`pair`)})]}),n.paired&&n.shares.length===0&&(0,B.jsx)(G,{children:e(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(e=>(0,B.jsxs)(q,{onClick:r=>t(j(n.id,e.id),F(r)),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),d({x:t.clientX,y:t.clientY,location:j(n.id,e.id)})},title:`${n.name} · ${e.name}`,type:`button`,children:[(0,B.jsx)(l,{size:14}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:e.name}),(0,B.jsx)(G,{children:n.name})]}),(0,B.jsx)(S,{size:12})]},e.id))]},n.id))]}),u&&(0,B.jsx)(we,{items:xn(e,{path:u.location,isDirectory:!0,local:!1,platform:n,onOpen:()=>t(u.location,!1),onOpenInNewTab:()=>t(u.location,!0)}),onClose:()=>d(null),x:u.x,y:u.y})]})}var Mn=t.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Nn=t.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Pn=t.input`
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
`,Fn=t.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${h}
`,In=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Ln=t.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rn=t(Me)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,zn=t.button`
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
`;function Bn({panel:e}){let t=v(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=H(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?(0,B.jsx)(Y,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?(0,B.jsx)(an,{children:c.map(e=>(0,B.jsx)(on,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,F(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:(0,B.jsxs)(un,{children:[(0,B.jsx)(U,{children:(0,B.jsx)(Vt,{drive:e,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:re(e)}),(0,B.jsx)(fn,{children:Bt(e)})]})]})},e.name))}):(0,B.jsx)(K,{children:c.map(e=>(0,B.jsx)(q,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,F(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:(0,B.jsxs)(un,{children:[(0,B.jsx)(Vt,{drive:e,size:18}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:re(e)}),(0,B.jsx)(fn,{children:Bt(e)})]})]})},e.name))})}var Vn=ne(),Hn=[{value:`password`,label:`authentication_password`},{value:`key`,label:`authentication_private_key`}],Un=[{value:`builtin`,label:`ssh_client_builtin`},{value:`system`,label:`ssh_client_system`}];function Wn(){try{let e=globalThis.crypto?.randomUUID?.();if(e)return e}catch{}return`ssh-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Gn({connection:e,onCancel:t,onSave:n}){let r=v(),i=(0,z.useRef)(null),a=(0,z.useRef)(e?.id??Wn()),[o,s]=(0,z.useState)(e?.name??``),[c,l]=(0,z.useState)(e?.host??``),[u,d]=(0,z.useState)(String(e?.port??22)),[f,p]=(0,z.useState)(e?.username??``),[m,h]=(0,z.useState)(e?.client===`system`?`system`:`builtin`),[g,_]=(0,z.useState)(e?.auth===`key`?`key`:`password`),[y,b]=(0,z.useState)(e?.keyPath??``),[x,S]=(0,z.useState)(e?.defaultPath??``),[C,w]=(0,z.useState)(!1);le({onCancel:()=>{C||t()},initialFocus:i,stopOtherKeys:!1});let T=c.trim(),E=f.trim(),D=u.trim(),O=/^\d+$/.test(D)?Number(D):NaN,ee=Number.isInteger(O)&&O>=1&&O<=65535,k=m===`system`,A=!k&&g===`key`&&/\.pub$/i.test(y.trim()),j=T.length>0&&(k||E.length>0)&&ee&&!A&&!C,te=async()=>{if(!j)return;let e=y.trim(),t=x.trim(),r={id:a.current,name:o.trim()||(E?`${E}@${T}`:T),host:T,port:O,username:E,auth:g,keyPath:g===`key`&&e||null,defaultPath:t||null,client:m};w(!0);try{await n(r)}catch{}finally{w(!1)}},M=e=>{e.key===`Enter`&&(e.preventDefault(),te())};return(0,Vn.createPortal)((0,B.jsx)(Fe,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!C&&t()},children:(0,B.jsxs)(Kn,{"aria-modal":`true`,role:`dialog`,children:[(0,B.jsx)(qn,{children:r(e?`edit_connection`:`add_connection`)}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:r(`name`)}),(0,B.jsx)(Jn,{onChange:e=>s(e.target.value),onKeyDown:M,value:o})]}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:r(`ssh_client`)}),(0,B.jsx)(Re,{onChange:e=>h(e===`system`?`system`:`builtin`),options:Un.map(e=>({value:e.value,label:r(e.label)})),value:m,width:236,zIndex:3700})]}),k&&(0,B.jsx)(Qn,{children:r(`ssh_system_help`)}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:r(`host`)}),(0,B.jsx)(Jn,{onChange:e=>l(e.target.value),onKeyDown:M,ref:i,spellCheck:!1,value:c})]}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:r(`port`)}),(0,B.jsx)(Yn,{inputMode:`numeric`,onChange:e=>d(e.target.value),onKeyDown:M,value:u})]}),!ee&&(0,B.jsx)(Zn,{children:r(`port_invalid`)}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:r(`username`)}),(0,B.jsx)(Jn,{onChange:e=>p(e.target.value),onKeyDown:M,spellCheck:!1,value:f})]}),!k&&(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:r(`authentication`)}),(0,B.jsx)(Re,{onChange:e=>_(e===`key`?`key`:`password`),options:Hn.map(e=>({value:e.value,label:r(e.label)})),value:g,width:236,zIndex:3700})]}),!k&&g===`key`&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:r(`private_key_path`)}),(0,B.jsxs)(Xn,{children:[(0,B.jsx)(Jn,{onChange:e=>b(e.target.value),onKeyDown:M,placeholder:r(`private_key_hint`),spellCheck:!1,value:y}),(0,B.jsx)(tr,{onClick:()=>{he().then(e=>{e&&b(e)})},type:`button`,children:r(`choose_a_file`)})]})]}),A?(0,B.jsx)(Zn,{children:r(`ssh_public_key_selected`)}):(0,B.jsx)(Qn,{children:r(`private_key_help`)})]}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:r(`default_remote_folder`)}),(0,B.jsx)(Jn,{onChange:e=>S(e.target.value),onKeyDown:M,placeholder:r(`default_remote_folder_hint`),spellCheck:!1,value:x})]}),(0,B.jsxs)($n,{children:[(0,B.jsx)(er,{disabled:C,onClick:t,type:`button`,children:r(`cancel`)}),(0,B.jsx)(nr,{disabled:!j,onClick:()=>void te(),type:`button`,children:r(`save`)})]})]})}),document.body)}var Kn=t(Pe)`
    width: min(510px, 100%);
    padding: 18px;
`,qn=t(Ne)`
    margin: 0 0 18px;
`,X=t.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Z=t.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Jn=t(Le)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,Yn=t(Jn)`
    flex: 0 0 110px;
`,Xn=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`,Zn=t.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
    line-height: 1.45;
`,Qn=t.div`
    margin: -8px 0 12px 124px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.45;
`,$n=t(Ie)`
    margin-top: 20px;
`,er=t(C)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,tr=t(er)`
    flex-shrink: 0;
`,nr=t(y)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function rr({panel:t}){let n=v(),{settings:o,save:s,editing:c,onOpen:l}=H(),u=o?.sshConnections??[],[d,f]=(0,z.useState)([]),[p,m]=(0,z.useState)(null),[h,g]=(0,z.useState)(null),[_,y]=(0,z.useState)(null),[b,x]=(0,z.useState)(null),S=(0,z.useCallback)(()=>{T.available&&De().then(f,()=>void 0)},[]);(0,z.useEffect)(()=>{if(T.available)return S(),T.on(e=>{e.type===`ssh.changed`&&S()})},[S]);let C=new Map(d.map(e=>[e.id,e])),w=async(e,t)=>{if(!(c||p!==null)){m(e.id);try{let r=await bt(e,n);r&&(S(),l(r,t))}finally{m(null)}}},E=async e=>{try{f(await ke(e.id))}catch{S()}},D=async e=>{try{f(await Oe(e.id))}catch{S()}},O=async e=>{let t=o?.sshConnections??[],n=t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e];await s({sshConnections:n}),y(null)},ee=async()=>{let e=b;if(!e)return;x(null);let t=(o?.sshConnections??[]).filter(t=>t.id!==e.id);try{await s({sshConnections:t})}catch{return}C.get(e.id)?.connected&&ke(e.id).then(f,()=>S())},k=(e,t)=>{c||(e.preventDefault(),e.stopPropagation(),g({x:e.clientX,y:e.clientY,connection:t}))},A=e=>(0,B.jsxs)(sr,{children:[(0,B.jsx)(cr,{onClick:t=>{t.stopPropagation(),y({connection:e})},title:n(`edit`),type:`button`,children:(0,B.jsx)(r,{size:11})}),(0,B.jsx)(cr,{$danger:!0,onClick:t=>{t.stopPropagation(),x(e)},title:n(`delete`),type:`button`,children:(0,B.jsx)(i,{size:11})})]}),j=e=>{let t=p===e.id?`busy`:C.get(e.id)?.connected?`connected`:`disconnected`;return(0,B.jsx)(lr,{$state:t,filled:!0,padding:`1px 7px`,size:9.5,children:n(t===`busy`?`connecting`:t===`connected`?`connected`:`disconnected`)})},te=(0,B.jsxs)(ar,{$row:t.view===`list`,onClick:()=>y({connection:null}),title:n(`add_connection`),type:`button`,children:[t.view===`list`?(0,B.jsx)(e,{size:15}):(0,B.jsx)(U,{children:(0,B.jsx)(e,{size:15})}),t.view===`list`?(0,B.jsx)(J,{children:(0,B.jsx)(`strong`,{children:n(`add_connection`)})}):(0,B.jsx)(W,{children:(0,B.jsx)(`strong`,{children:n(`add_connection`)})})]}),M=[];if(h){let e=h.connection,t=C.get(e.id)?.connected??!1;M.push({label:n(`connect`),onSelect:()=>void w(e,!1),disabled:p!==null}),t&&M.push({label:n(`disconnect`),onSelect:()=>void E(e)}),M.push({label:n(`edit`),onSelect:()=>y({connection:e}),separatorBefore:!0},{label:n(`forget_host_key`),onSelect:()=>void D(e)},{label:n(`delete`),onSelect:()=>x(e),danger:!0,separatorBefore:!0})}let ne=(0,B.jsxs)(B.Fragment,{children:[_&&(0,B.jsx)(Gn,{connection:_.connection,onCancel:()=>y(null),onSave:O},_.connection?.id??`new`),(0,B.jsx)(de,{confirmLabel:n(`delete`),danger:!0,message:b?n(`delete_connection_question`,{name:ht(b)}):``,onCancel:()=>x(null),onConfirm:()=>void ee(),open:b!==null,title:n(`delete_connection`)}),h&&(0,B.jsx)(we,{items:M,onClose:()=>g(null),x:h.x,y:h.y})]});return u.length===0?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Y,{children:n(`no_ssh_connections_yet`)}),(0,B.jsx)(or,{children:te}),ne]}):t.view===`grid`?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(an,{children:[u.map(e=>{let t=ht(e),n=mt(e);return(0,B.jsx)(on,{$plain:c,onClick:t=>{c||w(e,F(t))},onContextMenu:t=>{c||k(t,e)},title:n,children:(0,B.jsxs)(un,{children:[(0,B.jsx)(U,{children:(0,B.jsx)(a,{size:18})}),(0,B.jsxs)(ir,{children:[(0,B.jsx)(`strong`,{children:t}),(0,B.jsx)(fn,{children:n})]}),c?A(e):j(e)]})},e.id)}),c&&te]}),ne]}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(K,{children:[u.map(e=>{let t=ht(e),n=mt(e);return(0,B.jsxs)(q,{onClick:t=>{c||w(e,F(t))},onContextMenu:t=>{c||k(t,e)},title:n,type:`button`,children:[(0,B.jsx)(a,{size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t}),(0,B.jsx)(G,{children:n})]}),c?A(e):j(e)]},e.id)}),c&&te]}),ne]})}var ir=t(W)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,ar=t(sn)`
    width: 100%;
`,or=t.div`
    margin-top: 8px;
`,sr=t.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`,cr=t.button`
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
`,lr=t(Me)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state:e})=>e===`connected`?`rgba(var(--accent-rgb), 0.14)`:e===`busy`?`rgba(251, 191, 36, 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$state:e})=>e===`connected`?`var(--accent-primary)`:e===`busy`?`#fcd34d`:`var(--text-muted)`};
`;function ur(){let e=v(),{onRecentCleared:t}=H();return(0,B.jsx)(qt,{onClick:()=>void ue().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})}function dr(){let e=v(),{onHistoryChanged:t}=H();return(0,B.jsx)(qt,{onClick:()=>void se().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})}function fr({panel:e}){let t=v(),{homePath:n,onOpen:r}=H();return(0,B.jsx)(qt,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})}function pr(){let e=v(),{settings:t,save:n}=H(),[r,i]=(0,z.useState)(!1);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(qt,{onClick:()=>i(!0),title:e(`add_connection`),type:`button`,children:e(`add_connection`)}),r&&(0,B.jsx)(Gn,{connection:null,onCancel:()=>i(!1),onSave:async e=>{t&&(await n({sshConnections:[...t.sshConnections??[],e]}),i(!1))}})]})}var mr=(0,z.createContext)(null);function Q(){let e=(0,z.useContext)(mr);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var hr=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function gr(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{hr(t)&&e(t)}}}function _r(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var vr=t.aside`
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

    &:not(:hover):not(:focus-within) ${()=>Er} {
        display: none;
    }

    &:hover ${()=>$},
    &:focus-within ${()=>$} {
        opacity: 1;
    }
`,yr=t.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,br=t(yr)`
    margin-top: auto;
`,xr=t.div`
    display: flex;
    flex-direction: column;
`,Sr=t.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${vr}:hover ${xr}:hover > &,
    ${vr}:focus-within ${xr}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Cr=t.div`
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
`,wr=t.button`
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
`,Tr=t.span`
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
`,Er=t.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Dr=t.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Or=t.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,kr=t.span`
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
`,Ar=t($)`
    flex: 1;
`,jr=t.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Mr=t.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nr=t.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,Pr=t(Er)`
    color: inherit;
    opacity: 0.78;
`;function Fr({children:e}){return(0,B.jsx)(wr,{as:`div`,$active:!1,children:(0,B.jsx)($,{children:e})})}function Ir({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=Ee(),d=L(u,e),f=o??(d&&u.useIcons?(0,B.jsx)(R,{place:d}):(0,B.jsx)(I,{isDirectory:n,name:t,path:e,size:18}));return(0,B.jsxs)(wr,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,...gr(l),title:s??e,type:`button`,children:[f,(0,B.jsx)($,{children:a??(d?.name||t)})]})}function Lr({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=zt(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=M(s),u=r&&o;return(0,B.jsxs)(wr,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,...gr(a),title:e.name,type:`button`,children:[u&&(0,B.jsx)(Dr,{"aria-hidden":`true`,children:(0,B.jsx)(Or,{style:{width:`${c}%`,background:l}})}),(0,B.jsxs)(kr,{children:[(0,B.jsx)(Vt,{drive:e}),(0,B.jsxs)(Ar,{children:[(0,B.jsxs)(jr,{children:[(0,B.jsx)(Mr,{children:re(e)}),u&&(0,B.jsxs)(Nr,{$ink:O(s),children:[c,`%`]})]}),(0,B.jsx)(Pr,{children:u?`${ee(e.freeSpace)} free`:Bt(e)})]})]})]})}function Rr(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=Q();return(0,B.jsx)(B.Fragment,{children:e.map(e=>(0,B.jsx)(Lr,{drive:e,active:n&&D(t,e.name),showUsage:!0,onActivate:t=>r(e.name,F(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}function zr(){let e=v(),{settings:t,onNavigate:n,openPathMenu:r}=Q(),i=t?.favorites??[];return i.length===0?(0,B.jsx)(Fr,{children:e(`no_favorites_yet`)}):(0,B.jsx)(B.Fragment,{children:i.map(e=>(0,B.jsx)(Ir,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,F(t)):void N(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void N(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}var Br=10,Vr=40;function Hr({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=Q(),i=e.path||t,[a,o]=(0,z.useState)(null);(0,z.useEffect)(()=>{i&&(o(null),ce(i,!1).then(o,()=>o(null)))},[i]),(0,z.useEffect)(()=>{if(i&&T.available)return te(`fs.changed`,e=>{typeof e?.path==`string`&&D(e.path,i)&&ce(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,Br),l=s.filter(e=>!e.isDirectory).slice(0,Vr),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void N(e.fullPath);return(0,B.jsx)(Ir,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,F(t)):void N(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return(0,B.jsxs)(B.Fragment,{children:[c.map(u),l.map(u)]})}function Ur(){let e=v(),{historyVersion:t,onNavigate:n,openPathMenu:r}=Q(),[i,a]=(0,z.useState)(null);return(0,z.useEffect)(()=>{ie().then(a,()=>a([]))},[t]),(0,B.jsx)(B.Fragment,{children:(i??[]).slice(0,15).map(t=>(0,B.jsx)(Ir,{path:t.path,name:t.name,isDirectory:t.isDirectory,title:A(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>t.isDirectory?n(t.path,F(e)):void N(t.path),onPathMenu:e=>r(e,t.path,t.isDirectory,{onOpen:()=>t.isDirectory?n(t.path,!1):void N(t.path),onOpenInNewTab:t.isDirectory?()=>n(t.path,!0):void 0})},t.path))})}function Wr({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=Q();return(0,B.jsx)(B.Fragment,{children:st(e,t,n).map(t=>{let n=i&&D(r,t.path);return(0,B.jsx)(Ir,{path:t.path,name:t.name,label:t.name,icon:(0,B.jsx)(R,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,F(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}function Gr(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Q();return(0,B.jsx)(B.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&D(n,e.path);return(0,B.jsx)(Ir,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,F(t)):void N(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void N(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}function Kr(){let e=v(),{onNavigate:t,openPathMenu:n}=Q(),[r,i]=(0,z.useState)(null);(0,z.useEffect)(()=>{be().then(i,()=>i([]))},[]),(0,z.useEffect)(()=>T.on(e=>{e.type===`share.peers`&&be().then(i,()=>void 0)}),[]);let a=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?(0,B.jsx)(Fr,{children:e(`nothing_is_shared_yet`)}):(0,B.jsx)(B.Fragment,{children:a.map(({peer:e,share:r})=>(0,B.jsxs)(wr,{$active:!1,onClick:n=>t(j(e.id,r.id),F(n)),...gr(i=>n(i,j(e.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>t(j(e.id,r.id),!1),onOpenInNewTab:()=>t(j(e.id,r.id),!0)})),title:`${e.name} · ${r.name}`,type:`button`,children:[(0,B.jsx)(l,{size:16}),(0,B.jsxs)($,{children:[r.name,(0,B.jsx)(Er,{children:e.name})]})]},`${e.id}:${r.id}`))})}function qr({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Q();return(0,B.jsx)(B.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>(0,B.jsx)(Lr,{drive:e,active:r&&D(n,e.name),trackActive:!0,onActivate:t=>i(e.name,F(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}function Jr(){let e=v(),{settings:t,onNavigate:n}=Q(),[r,i]=(0,z.useState)(null),o=t?.sshConnections??[];if(o.length===0)return(0,B.jsx)(Fr,{children:e(`no_ssh_connections_yet`)});let s=async(t,a)=>{if(r===null){i(t.id);try{let r=await bt(t,e);r&&n(r,a)}finally{i(null)}}};return(0,B.jsx)(B.Fragment,{children:o.map(t=>{let n=ht(t),i=mt(t);return(0,B.jsxs)(wr,{$active:!1,onClick:e=>void s(t,F(e)),title:`${n} · ${i}`,type:`button`,children:[(0,B.jsx)(a,{size:16}),(0,B.jsxs)($,{children:[n,(0,B.jsx)(Er,{children:r===t.id?e(`connecting`):i})]})]},t.id)})})}var Yr={quick:{icon:w,overviewBody:kn,sidebarBody:Wr},recent:{icon:o,overviewBody:An,overviewActions:ur,sidebarBody:Gr},frequent:{icon:d,overviewBody:On,overviewActions:dr,sidebarBody:Ur},drives:{icon:m,overviewBody:vn,sidebarBody:Rr},folder:{icon:w,overviewBody:Cn,overviewActions:fr,sidebarBody:Hr},share:{icon:l,overviewBody:jn,sidebarBody:Kr},favorites:{icon:g,overviewBody:Sn,sidebarBody:zr},network:{icon:S,overviewBody:Bn,sidebarBody:qr},cloud:{icon:u,overviewBody:Bn,sidebarBody:qr},wsl:{icon:a,overviewBody:Bn,sidebarBody:qr},ssh:{icon:a,overviewBody:rr,overviewActions:pr,sidebarBody:Jr}},Xr=Object.fromEntries(Ct.map(e=>[e,{kind:e,...V[e],...Yr[e]}]));function Zr(e){return Xr[e]??Xr.folder}Et.map(e=>Xr[e]);function Qr(e){return jt(e).map(e=>Xr[e])}function $r({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=oe(n);if(r)return(0,B.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?_e[e.icon]:void 0;if(i)return(0,B.jsx)(B.Fragment,{children:i(t)});let a=Zr(e.kind).icon;return(0,B.jsx)(a,{size:t})}export{Qt as A,dt as B,mn as C,Xt as D,Yt as E,zt as F,It as I,kt as L,rn as M,Gt as N,Zt as O,H as P,Ot as R,en as S,hn as T,ut as V,bn as _,br as a,$t as b,wr as c,xr as d,Sr as f,xn as g,mr as h,vr as i,nn as j,pn as k,$ as l,gr as m,Qr as n,Tr as o,_r as p,Zr as r,Cr as s,$r as t,yr as u,Jt as v,Kt as w,tn as x,qt as y,Dt as z};