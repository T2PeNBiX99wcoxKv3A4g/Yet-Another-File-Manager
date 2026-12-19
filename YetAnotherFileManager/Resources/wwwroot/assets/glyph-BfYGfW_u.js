import{A as e,F as t,I as n,It as r,M as i,Mt as a,O as o,Ot as s,Q as c,Sn as l,U as u,Y as d,_n as f,b as p,bt as m,et as h,ln as g,nt as _,pn as v,rt as y,t as b,un as x,wt as S,yn as C}from"./panel-Co6G2Po3.js";import{C as w,G as T,K as E,O as ee,S as D,U as te,et as O,g as ne,q as re,rt as k,w as A}from"./scrollbars-D7lLcZHm.js";import{Ct as j,U as M,i as ie,k as N,r as ae,v as oe,x as se}from"./files-CQ-QC62_.js";import{c as ce,r as le,s as ue,t as de}from"./grouping-B1vOmMll.js";import{A as fe,i as P,k as pe,x as me}from"./dialogs-DYX7UbuD.js";import{A as he,G as F,S as ge,T as _e,f as ve,j as ye,o as be,p as xe}from"./share-B-mTVMK4.js";import{a as Se,c as I,f as Ce,g as we,h as L,i as Te,n as Ee,t as De}from"./ssh-B8Zre8-9.js";import{t as Oe}from"./SelectMenu-DS0X36fQ.js";import{t as ke}from"./atoms-1N6FtGkf.js";import{i as Ae,s as je}from"./buttons-DLuGu8S5.js";import{i as Me,n as Ne,r as Pe,t as Fe}from"./dialog-BH-0RR8g.js";import{i as Ie}from"./inputs-Bv7C_c2g.js";import{n as Le,t as Re}from"./ConfirmDialog-CoINL740.js";import{C as ze,_ as Be,a as Ve,b as He,g as Ue,h as We,i as Ge,l as Ke,n as qe,o as Je,r as Ye,s as Xe,t as Ze,u as Qe,v as $e,w as et,y as tt}from"./EntryTiles-DbA4iHg9.js";import{t as R}from"./PathIcon-Ds_F_FUl.js";import{t as nt}from"./IconPicker-BEadiEk6.js";var rt=`home`;function it(e){return e.split(`:`)[0]===rt}function at(e){return e.startsWith(`folder:`)||it(e)?`folder`:e.split(`:`)[0]}function ot(e){let t=e.split(`:`);return t.length>1?` ${t[1]}`:``}function st(e,t,n){return e.id===`quick`?t:(e.places??[]).map(e=>{let r=t.find(t=>T(t.path,e));return{name:n?.placeNames?.[e]??r?.name??(D(e)||e),path:e,kind:`folder`,icon:r?.icon??n?.placeIcons?.[e]??null}})}var z=l(C(),1),B=x(),ct=null,lt=null;function ut(e){ct=e}function dt(e){lt=e}function ft(e){return ct?ct(e):Promise.resolve(null)}function pt(e){return lt?lt(e):Promise.resolve(!1)}function mt(e){let t=e.host?.trim()??``,n=e.username?.trim()??``;return`${n?`${n}@${t}`:t}${e.port&&e.port!==22?`:${e.port}`:``}`}function ht(e){return e.name?.trim()||mt(e)}function gt(e){let t=e.name?.trim(),n=mt(e);return t?`${t} (${n})`:n}var _t={authentication_failed:`Authentication failed. Check the username and password and try again.`,invalid_passphrase:`The passphrase did not unlock the private key. Try again.`,host_key_changed_message:`The host key for {host}:{port} has changed.
New key ({algorithm}): {fingerprint}
Previously trusted: {expected}
Forget the saved host key from the connection menu before connecting again.`,ssh_key_error:`The private key file could not be read: {error}`,ssh_public_key_selected:`That is a public key (.pub). Choose the matching private key without the .pub extension; the public key belongs on the server in ~/.ssh/authorized_keys.`,ssh_system_failed:`System SSH could not connect: {error}`,ssh_connection_failed:`Could not connect to the SSH server: {error}`,ssh_connection_not_found:`That SSH connection no longer exists.`,ssh_unavailable:`SSH connections need the desktop app.`,ssh_invalid_connection:`The SSH connection settings are not valid: {error}`};function vt(e,t){return t?e.replace(/\{(\w+)\}/g,(e,n)=>t[n]===void 0?e:String(t[n])):e}var yt=((e,t)=>vt(_t[e]??e,t));async function bt(e,t=yt){let n=t,r=gt(e),i=e.auth===`key`;if(e.client===`system`){try{let t=await De(e.id,{});if(t.ok)return t.location??null;await P(n(`ssh_system_failed`,{error:t.error?.trim()||t.errorCode||`unknown error`}))}catch(e){await P(n(`ssh_system_failed`,{error:e instanceof Error?e.message:String(e)}))}return null}let a,o,s,c,l=!1,u;for(;;){let t={};i?o!==void 0&&(t.passphrase=o):a!==void 0&&(t.password=a),l&&u&&(t.trustHostKey=!0,t.hostKeyFingerprint=u);let d;try{d=await De(e.id,t)}catch(e){return await P(n(`ssh_connection_failed`,{error:e instanceof Error?e.message:String(e)})),null}if(d.ok)return d.location??null;let f=d.errorCode??``;switch(f){case`password_required`:{let e=await ft({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`auth_failed`:{if(i)return await P(n(`authentication_failed`)),null;a=void 0,s=n(`authentication_failed`);let e=await ft({kind:`password`,connectionLabel:r,error:s});if(e===null)return null;a=e,s=void 0;break}case`passphrase_required`:{let e=await ft({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`invalid_passphrase`:{o=void 0,c=n(`invalid_passphrase`);let e=await ft({kind:`passphrase`,connectionLabel:r,error:c});if(e===null)return null;o=e,c=void 0;break}case`host_key_unknown`:{let t=d.hostKeyAlgorithm??``,n=d.hostKeyFingerprint??``;if(!await pt({connectionLabel:r,host:e.host,port:e.port,algorithm:t,fingerprint:n}))return null;l=!0,u=n;break}case`host_key_changed`:return await P(n(`host_key_changed_message`,{host:e.host,port:e.port,algorithm:d.hostKeyAlgorithm??``,fingerprint:d.hostKeyFingerprint??``,expected:d.expectedHostKeyFingerprint??``})),null;case`key_error`:return await P(n(`ssh_key_error`,{error:d.error?.trim()||f})),null;case`public_key_selected`:return await P(n(`ssh_public_key_selected`)),null;case`connection_failed`:return await P(n(`ssh_connection_failed`,{error:d.error?.trim()||f})),null;case`not_found`:return await P(n(`ssh_connection_not_found`)),null;case`unavailable`:return await P(n(`ssh_unavailable`)),null;case`invalid`:return await P(n(`ssh_invalid_connection`,{error:d.error?.trim()||f})),null;default:return await P(d.error?.trim()||n(`ssh_connection_failed`,{error:f})),null}}}var xt={quick:{title:`quick_access`,addOrder:0,defaultOrder:0,defaultView:`grid`,addable:!0,defaultPinned:!0},recent:{title:`recent`,addOrder:1,defaultOrder:2,addable:!0,defaultPinned:!0},frequent:{title:`frequent`,addOrder:2,defaultOrder:1,addable:!0,defaultPinned:!0},drives:{title:`drives`,addLabel:`this_pc`,addOrder:3,defaultOrder:3,addable:!0,defaultPinned:!0},folder:{title:`folder_2`,addOrder:6,addable:!0,defaultPinned:!1,selfFramed:!0,resizable:!0},share:{title:`shared`,addOrder:4,defaultOrder:8,addable:!0,defaultPinned:!1},favorites:{title:`favorites`,addOrder:5,defaultOrder:9,addable:!0,defaultPinned:!1},network:{title:`network`,addOrder:7,defaultOrder:4,addable:!0,defaultPinned:!1},cloud:{title:`cloud`,addOrder:8,defaultOrder:5,addable:!0,defaultPinned:!1},wsl:{title:`wsl`,addOrder:9,defaultOrder:6,platforms:[`windows`],addable:!0,defaultPinned:!1},ssh:{title:`ssh`,addOrder:10,defaultOrder:7,addable:!0,defaultPinned:!1}},V=xt;function St(e){return V[e]??V.folder}var Ct=Object.keys(xt),wt=Ct.filter(e=>V[e].defaultOrder!==void 0).sort((e,t)=>(V[e].defaultOrder??0)-(V[t].defaultOrder??0));Object.fromEntries(Ct.map(e=>[e,V[e].title]));var Tt=wt.filter(e=>V[e].defaultPinned),Et=Ct.filter(e=>V[e].addable).sort((e,t)=>(V[e].addOrder??2**53-1)-(V[t].addOrder??2**53-1));function Dt(e,t){let n=V[e].platforms;if(!n||t===void 0)return!0;let r=t.toLowerCase();return n.some(e=>e===r)}function Ot(e){return Ct.filter(t=>Dt(t,e))}function kt(e){return wt.filter(t=>Dt(t,e))}function At(e){return Tt.filter(t=>Dt(t,e))}function jt(e){return Et.filter(t=>Dt(t,e))}var Mt=[`quick`,`recent`,`frequent`,`drives`,`folder`,`share`,`favorites`];function Nt(e){let t=e&&e.length>0?e:Mt;return new Set(t.map(e=>at(e)))}function Pt(e,t,n){let r=kt(n),i=Nt(t),a=r.filter(e=>!i.has(e));if(a.length===0)return[...e];let o=[...e],s=new Set(o.map(e=>at(e))),c=new Map(r.map((e,t)=>[e,t]));for(let e of a){if(s.has(e))continue;let t=c.get(e)??r.length,n=o.findIndex(e=>{let n=c.get(at(e));return n!==void 0&&n>t});o.splice(n<0?o.length:n,0,e),s.add(e)}return o}function Ft(e){return e.startsWith(`folder:`)||it(e)?!0:Ct.some(t=>t!==`folder`&&(e===t||e.startsWith(`${t}:`)))}function It(e,t=``,n){let r=e?.overviewPanels,i=e?.overviewHidden??[],a=r==null?kt(n):Pt(r,e?.overviewPanelCatalog,n),o=[...new Set(a)].filter(e=>!i.includes(e)&&Ft(e)&&Dt(at(e),n)),s=e?.overviewTitles??{},c=e?.overviewViews??{},l=e?.overviewIcons??{},u=e?.overviewPinned??At(n);return o.map(n=>{let r=at(n),i=St(r);return{id:n,kind:r,path:r===`folder`?it(n)?t||void 0:n.slice(7):void 0,places:r===`quick`&&n!==`quick`?e?.panelPlaces?.[n]??[]:void 0,title:s[n]??Lt(n,r),view:c[n]===`grid`?`grid`:c[n]===`list`?`list`:i.defaultView??`list`,icon:l[n],pinned:u.includes(n)}})}function Lt(e,t){return it(e)?`home`:t===`folder`?D(e.slice(7))||e:`${St(t).title}${ot(e)}`}var Rt={onedrive:`OneDrive`,"google-drive":`Google Drive`,dropbox:`Dropbox`,icloud:`iCloud Drive`,nextcloud:`Nextcloud`,owncloud:`ownCloud`,pcloud:`pCloud`,mega:`MEGA`,box:`Box`,wsl:`WSL`,smb:`SMB`,nfs:`NFS`,ssh:`SSH`,webdav:`WebDAV`,afp:`AFP`,seafile:`Seafile`,"synology-drive":`Synology Drive`,"proton-drive":`Proton Drive`,filen:`Filen`,kdrive:`kDrive`,jottacloud:`Jottacloud`,"yandex-disk":`Yandex Disk`,koofr:`Koofr`};function zt(e){return!e.kind||e.kind===`volume`}function Bt(e){return e.provider&&Rt[e.provider]?Rt[e.provider]:e.format?e.format.toUpperCase():e.kind===`wsl`?`WSL`:e.kind===`cloud`?`Cloud`:e.kind===`network`?`Network`:``}function Vt({drive:e,size:t=18}){return e.kind===`cloud`?(0,B.jsx)(i,{size:t}):e.kind===`wsl`?(0,B.jsx)(r,{size:t}):e.kind===`network`?(0,B.jsx)(s,{size:t}):(0,B.jsx)(u,{size:t})}function Ht({value:e,onChange:t,onCommit:r,onCancel:i,maxLength:a=120}){let s=g();return(0,B.jsxs)(Ut,{onClick:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation(),children:[(0,B.jsx)(`input`,{autoFocus:!0,maxLength:a,onChange:e=>t(e.target.value),onFocus:e=>e.currentTarget.select(),onKeyDown:e=>{e.key===`Enter`&&r(),e.key===`Escape`&&i()},spellCheck:!1,style:{width:`${Math.max(e.length+1,8)}ch`},value:e}),(0,B.jsx)(Wt,{onClick:i,title:s(`cancel`),type:`button`,children:(0,B.jsx)(n,{size:11})}),(0,B.jsx)(Wt,{$apply:!0,onClick:r,title:s(`rename_volume`),type:`button`,children:(0,B.jsx)(o,{size:12})})]})}var Ut=f.span`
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
`,Wt=f.button`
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
`,Gt=(0,z.createContext)(null);function H(){let e=(0,z.useContext)(Gt);if(!e)throw Error(`Overview panel components must be rendered inside OverviewView.`);return e}var Kt=f.button`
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
`,qt=f.button`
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
`,Jt=f.div`
    position: relative;
    display: inline-flex;
`,Yt=f.div`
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
`,Xt=f.button`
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
`,Zt=f.div`
    display: grid;
    grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
    gap: 24px 26px;
    align-items: start;
`,Qt=f.section`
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
`,$t=f.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    /* Headers without a trailing action are shorter than one with a clear/open button, which
       would move their panel bodies a few pixels up. Keep every head one height so each row's
       panel cards start on the same line. */
    min-height: 26px;
`,en=f.div`
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
`,tn=f.div`
    display: flex;
    align-items: center;
    gap: 4px;
`,nn=f.h1`
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
`,rn=f.input`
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
`,an=f.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 10px;
`,on=f.div`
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
`,U=f.span`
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
`,W=f.span`
    display: flex;
    flex-direction: column;
    min-width: 0;

    strong {
        font-size: 13px;
        font-weight: 600;
    }
`,G=f.span`
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    text-overflow: ellipsis;
    white-space: nowrap;
`,K=f.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,q=f.button`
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
`,J=f.span`
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1;

    strong {
        font-size: 12.5px;
        font-weight: 500;
    }
`,sn=f.button`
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
`,cn=f.span`
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,ln=f.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,un=f.span`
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
`,dn=f.span`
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
`,fn=f(G)`
    color: inherit;
    opacity: 0.8;
`,pn=f.div`
    max-height: 320px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    overflow-y: auto;
`,mn=f.span`
    position: relative;
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
`,hn=f.button`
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
`,gn=f.button`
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
`,_n=f.button`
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
`,Y=f.p`
    padding: 14px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    font-size: 12px;
    color: var(--text-muted);
    text-align: center;
`;function vn({panel:e}){let t=g(),{drives:n,editing:r,platform:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c,driveRename:l,setDriveRename:u,startDriveRename:d,applyDriveRename:f}=H();if(n.length===0)return(0,B.jsx)(Y,{children:t(`no_drives_are_available`)});let p=i===`windows`,h=n.map(n=>{let i=zt(n),h=i&&n.totalSize>0?1-n.freeSpace/n.totalSize:0,g=Math.round(Math.min(Math.max(h,0),1)*100),_=re(h),v=i?(0,B.jsx)(cn,{"aria-hidden":`true`,children:(0,B.jsx)(ln,{style:{width:`${g}%`,background:_}})}):null,y=l?.drive.name===n.name,b=y?(0,B.jsx)(Ht,{maxLength:32,onCancel:()=>u(null),onChange:e=>u({drive:n,label:e}),onCommit:()=>void f(),value:l?.label??``}):(0,B.jsx)(B.Fragment,{children:A(n)}),x=!y&&r&&p&&i&&(0,B.jsx)(_n,{onClick:e=>{e.stopPropagation(),d(n)},title:t(`rename_volume`),type:`button`,children:(0,B.jsx)(m,{size:11})}),S=i?(0,B.jsx)(fn,{children:t(`free_free_of_total`,{free:ee(n.freeSpace),total:ee(n.totalSize)})}):(0,B.jsx)(fn,{children:Bt(n)});return e.view===`grid`?(0,B.jsxs)(on,{$plain:!1,$selected:a===n.name,onClick:e=>{!y&&o(n.name,!0)||y||s(n.name,F(e))},onDoubleClick:()=>!y&&s(n.name,!1),onContextMenu:e=>!y&&c(e,n.name,!0),title:n.name,children:[v,(0,B.jsxs)(un,{children:[(0,B.jsx)(U,{children:(0,B.jsx)(Vt,{drive:n,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsxs)(`strong`,{children:[b,y&&w(n),x]}),S]}),i&&(0,B.jsxs)(dn,{$ink:E(h),children:[g,`%`]})]})]},n.name):(0,B.jsxs)(q,{as:y?`div`:`button`,$selected:a===n.name,onClick:y?void 0:e=>{o(n.name,!0)||s(n.name,F(e))},onDoubleClick:y?void 0:()=>s(n.name,!1),onContextMenu:y?void 0:e=>c(e,n.name,!0),title:n.name,type:y?void 0:`button`,children:[v,(0,B.jsxs)(un,{children:[(0,B.jsx)(Vt,{drive:n,size:18}),(0,B.jsxs)(J,{children:[(0,B.jsxs)(`strong`,{children:[b,y&&w(n),x]}),S]}),i&&(0,B.jsxs)(dn,{$ink:E(h),children:[g,`%`]})]})]},n.name)});return e.view===`grid`?(0,B.jsx)(an,{children:h}):(0,B.jsx)(K,{children:h})}function yn({editing:e=!1,renaming:t=!1}={}){return!e&&!t}function bn(e,t,n){return[{label:e(`open`),icon:(0,B.jsx)(p,{size:14}),onSelect:t},{label:e(`open_in_new_tab`),icon:(0,B.jsx)(S,{size:14}),onSelect:n}]}function xn(e,i){let a=i.local??!0,o=[{label:e(`open`),icon:(0,B.jsx)(p,{size:14}),onSelect:i.onOpen}];return i.onOpenInNewTab&&o.push({label:e(`open_in_new_tab`),icon:(0,B.jsx)(S,{size:14}),onSelect:i.onOpenInNewTab}),a&&(o.push({label:e(`copy_as_path`),icon:(0,B.jsx)(t,{size:14}),separatorBefore:!0,onSelect:()=>void ce(i.path)}),i.isDirectory&&o.push({label:e(`open_in_terminal`),icon:(0,B.jsx)(r,{size:14}),onSelect:()=>void me(i.path)}),i.favorite&&o.push({label:e(i.favorite.active?`remove_from_favorites`:`add_to_favorites`),icon:i.favorite.active?(0,B.jsx)(y,{size:14}):(0,B.jsx)(_,{size:14}),onSelect:i.favorite.onSelect})),i.remove&&o.push({label:e(i.remove.label),icon:(0,B.jsx)(n,{size:14}),onSelect:i.remove.onSelect}),a&&o.push({label:e(i.platform===`windows`?`show_in_explorer`:`show_in_file_manager`),icon:(0,B.jsx)(d,{size:14}),separatorBefore:!0,onSelect:()=>void pe(i.path)},{label:e(`properties`),icon:(0,B.jsx)(c,{size:14}),onSelect:()=>void fe([i.path])}),o}function Sn({panel:e}){let t=g(),r=we(),{settings:i,save:a,editing:o,selectedPath:s,pickCard:c,onOpen:l,openCardMenu:u}=H(),d=i?.favorites??[],f=async e=>{await a({favorites:d.filter(t=>t.path!==e)})},p=async(e,t)=>{e&&!d.some(t=>T(t.path,e))&&await a({favorites:[...d,{path:e,name:D(e)||e,isDirectory:t}]})},m=(e,t,n)=>{o||c(t,n)||(n?l(t,F(e)):N(t))},h=o?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(sn,{$row:e.view===`list`,onClick:()=>void he().then(e=>p(e,!1)),title:t(`pin_any_file_here`),type:`button`,children:[e.view===`list`?(0,B.jsx)(S,{size:15}):(0,B.jsx)(U,{children:(0,B.jsx)(S,{size:15})}),e.view===`list`?(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t(`add_file`)}),(0,B.jsx)(G,{children:t(`pin_any_file_here`)})]}):(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:t(`add_file`)}),(0,B.jsx)(G,{children:t(`pin_any_file_here`)})]})]}),(0,B.jsxs)(sn,{$row:e.view===`list`,onClick:()=>void ye().then(e=>p(e,!0)),title:t(`pin_any_folder_here`),type:`button`,children:[e.view===`list`?(0,B.jsx)(S,{size:15}):(0,B.jsx)(U,{children:(0,B.jsx)(S,{size:15})}),e.view===`list`?(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t(`add_folder`)}),(0,B.jsx)(G,{children:t(`pin_any_folder_here`)})]}):(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:t(`add_folder`)}),(0,B.jsx)(G,{children:t(`pin_any_folder_here`)})]})]})]}):null;return d.length===0&&!o?(0,B.jsx)(Y,{children:t(`no_favorites_yet_right_click_any_file_or_folder_and_add_it_here`)}):e.view===`grid`?(0,B.jsxs)(an,{children:[d.map(e=>{let i=L(r,e.path);return(0,B.jsxs)(on,{$plain:o,$selected:s===e.path,onClick:t=>m(t,e.path,e.isDirectory),onDoubleClick:()=>!o&&l(e.path,!1),onContextMenu:t=>yn({editing:o})&&u(t,e.path,e.isDirectory),title:e.path,children:[o&&(0,B.jsx)(gn,{onClick:t=>{t.stopPropagation(),f(e.path)},title:t(`remove_from_favorites`),type:`button`,children:(0,B.jsx)(n,{size:11})}),(0,B.jsx)(U,{children:i&&r.useIcons?(0,B.jsx)(I,{place:i,size:18}):(0,B.jsx)(R,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:i?.name||e.name}),(0,B.jsx)(G,{children:e.path})]})]},e.path)}),h]}):(0,B.jsxs)(K,{children:[d.map(e=>{let i=L(r,e.path);return(0,B.jsxs)(q,{$selected:s===e.path,onClick:t=>m(t,e.path,e.isDirectory),onDoubleClick:()=>!o&&l(e.path,!1),onContextMenu:t=>yn({editing:o})&&u(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[i&&r.useIcons?(0,B.jsx)(I,{place:i,size:15}):(0,B.jsx)(R,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:i?.name||e.name}),(0,B.jsx)(G,{children:e.path})]}),o&&(0,B.jsx)(gn,{$inline:!0,onClick:t=>{t.stopPropagation(),f(e.path)},title:t(`remove_from_favorites`),type:`button`,children:(0,B.jsx)(n,{size:11})})]},e.path)}),h]})}function Cn({panel:e}){let{homePath:t,settings:n,panelSizes:r,visibilityVersion:i,openCardMenu:a,onOpen:o,onPick:s,onSelectionChange:c}=H(),l=r[e.id]??ge();return(0,B.jsx)(Dn,{gridSize:l.gridSize,iconSize:l.iconSize,mode:e.view,onContextMenu:a,onOpen:o,onPick:s,onSelectionChange:c,path:e.path??t,showCheckboxes:n?.showCheckboxes??M().showCheckboxes,visibilityVersion:i})}var wn=f(qe)`
    max-height: 320px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
`,Tn=f(Qe)`
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 3;
    background: ${({$checked:e})=>e?`rgba(var(--accent-rgb), 0.9)`:`rgba(var(--bg-rgb), 0.6)`};
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
`,En=f(Ue)`
    user-select: none;
`;function Dn({path:e,mode:t,iconSize:n,gridSize:r,onOpen:i,onContextMenu:a,onPick:s,onSelectionChange:c,showCheckboxes:l,visibilityVersion:u}){let d=g(),[f,p]=(0,z.useState)(null),[m,h]=(0,z.useState)(()=>new Set),_=(0,z.useRef)(null),y=we();(0,z.useEffect)(()=>{e&&(p(null),oe(e).then(p,()=>p(null)))},[e,u]),(0,z.useEffect)(()=>{if(v.available)return ne(`fs.changed`,t=>{typeof t?.path==`string`&&T(t.path,e)&&oe(e,!1,!1,0,void 0,void 0,!0).then(p,()=>void 0)})},[e]),(0,z.useEffect)(()=>h(new Set),[e]);let b=(0,z.useMemo)(()=>f?le(f.entries,de,e=>e):[],[f]),x=(0,z.useMemo)(()=>b.flatMap(e=>e.items.map(e=>e.fullPath)),[b]);if((0,z.useEffect)(()=>c?.([...m]),[m,c]),!f)return(0,B.jsx)(Y,{children:d(`reading`)});let S=x.length>0&&m.size>=x.length,C=m.size>0&&!S,w=Math.max(34,n+14),E=(e,t)=>{let n=e.ctrlKey||e.metaKey;h(r=>{if(e.shiftKey&&_.current!==null){let e=x.indexOf(_.current),i=x.indexOf(t);if(e>=0&&i>=0){let t=n?new Set(r):new Set;for(let n=Math.min(e,i);n<=Math.max(e,i);n++)t.add(x[n]);return t}}if(n){let e=new Set(r);return e.delete(t)||e.add(t),_.current=t,e}return _.current=t,new Set([t])})},D=e=>{_.current=e,h(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},te=(e,t)=>{h(n=>{let r=new Set(n);for(let n of e)t?r.add(n):r.delete(n);return r})},O=()=>{S?h(new Set):(_.current=x[0]??null,h(new Set(x)))},re=(e,t)=>{t.isDirectory?i(t.fullPath,F(e)):s?s(t.fullPath):N(t.fullPath)},k=e=>{let t=Ce(e.name,e.isDirectory,null,d);if(!e.isDirectory)return d(`type_size`,{type:t,size:ee(e.size)});let n=f.counts[e.name];return n===void 0?t:d(`type_count_items`,{type:t,count:n})},A=e=>{let t=L(y,e.fullPath),n=m.has(e.fullPath);return(0,B.jsxs)(We,{$busy:!1,$current:!1,$dim:!1,$image:!1,$selected:n,"data-directory":e.isDirectory?`true`:void 0,"data-path":e.fullPath,onClick:t=>E(t,e.fullPath),onContextMenu:t=>a?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>re(t,e),title:e.name,children:[l&&(0,B.jsx)(Tn,{$checked:n,onClick:t=>{t.stopPropagation(),D(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(n?`deselect`:`select`),type:`button`,children:n&&(0,B.jsx)(o,{size:10})}),(0,B.jsx)($e,{children:(0,B.jsx)(Be,{children:t&&y.useIcons?(0,B.jsx)(I,{place:t,size:et(r)}):(0,B.jsx)(R,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:et(r)})})}),(0,B.jsxs)(En,{children:[(0,B.jsx)(He,{children:t?.name||e.name}),(0,B.jsx)(tt,{children:k(e)})]})]},e.fullPath)},j=e=>{let t=L(y,e.fullPath),r=m.has(e.fullPath);return(0,B.jsxs)(q,{as:`div`,$height:w,$selected:r,"data-path":e.fullPath,onClick:t=>E(t,e.fullPath),onContextMenu:t=>a?.(t,e.fullPath,e.isDirectory),onDoubleClick:t=>re(t,e),title:e.name,children:[l&&(0,B.jsx)(Qe,{$checked:r,onClick:t=>{t.stopPropagation(),D(e.fullPath)},onDoubleClick:e=>e.stopPropagation(),title:d(r?`deselect`:`select`),type:`button`,children:r&&(0,B.jsx)(o,{size:10})}),t&&y.useIcons?(0,B.jsx)(I,{place:t,size:n}):(0,B.jsx)(R,{isDirectory:e.isDirectory,name:e.name,path:e.fullPath,size:n}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:k(e)})]})]},e.fullPath)};return(0,B.jsx)(wn,{onClick:e=>{e.target instanceof Element&&e.target.closest(`[data-path]`)||h(new Set)},children:f.entries.length===0?(0,B.jsx)(Y,{children:d(`this_folder_is_empty`)}):(0,B.jsxs)(B.Fragment,{children:[l&&(0,B.jsxs)(Xe,{children:[(0,B.jsx)(Ke,{$checked:S,$partial:C,"aria-label":d(S?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),O()},title:d(S?`select_none`:`select_all`),type:`button`,children:S?(0,B.jsx)(o,{size:10}):C?(0,B.jsx)(Ze,{}):null}),(0,B.jsx)(`span`,{children:d(S?`select_none`:`select_all`)})]}),b.map(e=>{let n=e.items.map(e=>e.fullPath),i=n.filter(e=>m.has(e)).length,a=n.length>0&&i===n.length;return(0,B.jsxs)(Je,{children:[(0,B.jsxs)(Ge,{children:[l&&(0,B.jsx)(Ke,{$checked:a,$partial:i>0&&!a,"aria-label":d(a?`select_none`:`select_all`),onClick:e=>{e.stopPropagation(),te(n,!a)},title:d(a?`select_none`:`select_all`),type:`button`,children:a?(0,B.jsx)(o,{size:10}):i>0?(0,B.jsx)(Ze,{}):null}),d(e.label),(0,B.jsx)(Ye,{children:e.items.length}),(0,B.jsx)(Ve,{})]}),t===`grid`?(0,B.jsx)(ze,{$size:r,children:e.items.map(A)}):(0,B.jsx)(K,{children:e.items.map(j)})]},e.id)})]})})}function On({panel:e}){let t=g(),n=we(),{historyVersion:r,selectCards:i,onOpen:a,onSelectionChange:o,openCardMenu:s}=H(),[c,l]=(0,z.useState)(null),[u,d]=(0,z.useState)(null),f=e=>i?(d(e),o?.([e]),!0):!1;if((0,z.useEffect)(()=>{se().then(l,()=>l([]))},[r]),!c)return(0,B.jsx)(Y,{children:t(`reading`)});if(c.length===0)return(0,B.jsx)(Y,{children:t(`folders_you_open_often_show_up_here`)});let p=e=>te(t,e.count,`k_1_visit_path`,`count_visits_path`,{path:e.path}),m=(e,t)=>{f(e.path)||(e.isDirectory?a(e.path,t):N(e.path))};return e.view===`grid`?(0,B.jsx)(an,{children:c.map(e=>{let t=L(n,e.path);return(0,B.jsxs)(on,{$plain:!1,$selected:u===e.path,onClick:t=>m(e,F(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):N(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,children:[(0,B.jsx)(U,{children:t&&n.useIcons?(0,B.jsx)(I,{place:t,size:18}):(0,B.jsx)(R,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:p(e)})]})]},e.path)})}):(0,B.jsx)(K,{children:c.map(e=>{let t=L(n,e.path);return(0,B.jsxs)(q,{$selected:u===e.path,onClick:t=>m(e,F(t)),onDoubleClick:()=>{e.isDirectory?a(e.path,!1):N(e.path)},onContextMenu:t=>s(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,B.jsx)(I,{place:t,size:15}):(0,B.jsx)(R,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:p(e)})]})]},e.path)})})}function kn({panel:e}){let t=g(),{places:r,editing:i,settings:a,selectedPath:o,readOnly:s,pickCard:c,onOpen:l,openCardMenu:u,setIconEditor:d,isPlaceIconOpen:f,setPlaceIcon:p,placeRename:h,setPlaceRename:_,renamePlaceName:v,placeDrop:y,addPlace:b,removePlace:x}=H(),C=st(e,r,a),w=(r,i)=>u(r,i,!0,s?void 0:[{label:t(`remove_from_quick_access`),icon:(0,B.jsx)(n,{size:14}),onSelect:()=>void x(e,i)}]);return!i&&C.length===0?(0,B.jsx)(Y,{children:t(`no_folders_in_this_quick_access_panel_yet`)}):e.view===`grid`?(0,B.jsxs)(an,{children:[C.map(r=>(0,B.jsxs)(on,{$plain:i,$selected:o===r.path,...y(e,r.path),onClick:e=>{!i&&!c(r.path,!0)&&l(r.path,F(e))},onDoubleClick:()=>!i&&l(r.path,!1),onContextMenu:e=>yn({editing:i})&&w(e,r.path),title:r.path,children:[i&&(0,B.jsx)(gn,{onClick:t=>{t.stopPropagation(),x(e,r.path)},title:t(`remove_from_quick_access`),type:`button`,children:(0,B.jsx)(n,{size:11})}),(0,B.jsxs)(mn,{children:[i?(0,B.jsx)(hn,{onClick:e=>{e.stopPropagation(),d(f(r.path)?null:{kind:`place`,id:r.path})},onPointerDown:e=>e.stopPropagation(),title:t(`change_icon`),type:`button`,children:(0,B.jsx)(U,{children:(0,B.jsx)(I,{place:r})})}):(0,B.jsx)(U,{children:(0,B.jsx)(I,{place:r})}),f(r.path)&&(0,B.jsx)(nt,{onPick:e=>void p(r.path,e),value:a?.placeIcons?.[r.path]??r.icon})]}),(0,B.jsxs)(W,{children:[h?.path===r.path?(0,B.jsx)(`strong`,{children:(0,B.jsx)(Ht,{onCancel:()=>_(null),onChange:e=>_({path:r.path,name:e}),onCommit:()=>void v(r.path,h?.name??``),value:h?.name??``})}):(0,B.jsxs)(`strong`,{children:[r.name,i&&(0,B.jsx)(_n,{onClick:e=>{e.stopPropagation(),d(null),_({path:r.path,name:r.name})},title:t(`rename_folder`),type:`button`,children:(0,B.jsx)(m,{size:11})})]}),(0,B.jsx)(G,{children:r.path})]})]},r.path)),i&&(0,B.jsxs)(sn,{onClick:()=>void b(e),title:t(`pin_a_folder_here`),type:`button`,children:[(0,B.jsx)(U,{children:(0,B.jsx)(S,{size:15})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:t(`add_folder`)}),(0,B.jsx)(G,{children:t(`pin_a_directory_here`)})]})]})]}):(0,B.jsxs)(K,{children:[C.map(r=>(0,B.jsxs)(q,{$selected:o===r.path,...y(e,r.path),onClick:e=>{!i&&!c(r.path,!0)&&l(r.path,F(e))},onDoubleClick:()=>!i&&l(r.path,!1),onContextMenu:e=>yn({editing:i})&&w(e,r.path),title:r.path,type:`button`,children:[(0,B.jsxs)(mn,{children:[i?(0,B.jsx)(hn,{onClick:e=>{e.stopPropagation(),d(f(r.path)?null:{kind:`place`,id:r.path})},onPointerDown:e=>e.stopPropagation(),title:t(`change_icon`),type:`button`,children:(0,B.jsx)(I,{place:r,size:15})}):(0,B.jsx)(I,{place:r,size:15}),f(r.path)&&(0,B.jsx)(nt,{onPick:e=>void p(r.path,e),value:a?.placeIcons?.[r.path]??r.icon})]}),(0,B.jsxs)(J,{children:[h?.path===r.path?(0,B.jsx)(`strong`,{children:(0,B.jsx)(Ht,{onCancel:()=>_(null),onChange:e=>_({path:r.path,name:e}),onCommit:()=>void v(r.path,h?.name??``),value:h?.name??``})}):(0,B.jsxs)(`strong`,{children:[r.name,i&&(0,B.jsx)(_n,{onClick:e=>{e.stopPropagation(),d(null),_({path:r.path,name:r.name})},title:t(`rename_folder`),type:`button`,children:(0,B.jsx)(m,{size:11})})]}),(0,B.jsx)(G,{children:r.path})]}),i&&(0,B.jsx)(gn,{$inline:!0,onClick:t=>{t.stopPropagation(),x(e,r.path)},title:t(`remove_from_quick_access`),type:`button`,children:(0,B.jsx)(n,{size:11})})]},r.path)),i&&(0,B.jsxs)(sn,{$row:!0,onClick:()=>void b(e),title:t(`pin_a_folder_here`),type:`button`,children:[(0,B.jsx)(S,{size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t(`add_folder`)}),(0,B.jsx)(G,{children:t(`pin_a_directory_here`)})]})]})]})}function An({panel:e}){let t=g(),n=we(),{recent:r,recentLimit:i,selectedPath:a,pickCard:o,onOpen:s,openCardMenu:c}=H();if(r.length===0)return(0,B.jsx)(Y,{children:t(`files_and_folders_you_open_show_up_here`)});let l=r.slice(0,i);return e.view===`grid`?(0,B.jsx)(an,{children:l.map(e=>{let t=L(n,e.path);return(0,B.jsxs)(on,{$plain:!1,$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,F(t)):N(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):N(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,children:[(0,B.jsx)(U,{children:t&&n.useIcons?(0,B.jsx)(I,{place:t,size:18}):(0,B.jsx)(R,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:e.path})]})]},e.path)})}):(0,B.jsx)(K,{children:l.map(e=>{let t=L(n,e.path);return(0,B.jsxs)(q,{$selected:a===e.path,onClick:t=>{o(e.path,e.isDirectory)||(e.isDirectory?s(e.path,F(t)):N(e.path))},onDoubleClick:()=>{e.isDirectory?s(e.path,!1):N(e.path)},onContextMenu:t=>c(t,e.path,e.isDirectory),title:e.path,type:`button`,children:[t&&n.useIcons?(0,B.jsx)(I,{place:t,size:15}):(0,B.jsx)(R,{isDirectory:e.isDirectory,name:e.name,path:e.path,size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t?.name||e.name}),(0,B.jsx)(G,{children:e.path})]})]},e.path)})})}function jn(){let e=g(),{onOpen:t,platform:n}=H(),[r,i]=(0,z.useState)([]),[a,o]=(0,z.useState)(null),[c,l]=(0,z.useState)(``),[u,d]=(0,z.useState)(null);(0,z.useEffect)(()=>{if(v.available)return xe().then(i,()=>void 0),v.on(e=>{e.type===`share.peers`&&be().then(i,()=>void 0)})},[]);let f=async e=>{o(e.id);try{await ve(e.host,e.port)}finally{o(null)}},p=async()=>{let e=c.trim(),t=e.lastIndexOf(`:`);if(t<=0)return;let n=e.slice(0,t).replace(/^\[|\]$/g,``),r=Number(e.slice(t+1));if(!(!Number.isFinite(r)||r<=0||r>65535)){o(`manual`);try{await ve(n,r)}finally{o(null)}}};return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Mn,{children:[(0,B.jsxs)(Nn,{children:[(0,B.jsx)(Pn,{onChange:e=>l(e.target.value),onKeyDown:e=>{e.key===`Enter`&&p()},placeholder:e(`address_e_g_192_168_1_20_45701`),value:c}),(0,B.jsx)(zn,{disabled:a!==null||!c.includes(`:`),onClick:()=>void p(),type:`button`,children:e(a===`manual`?`pairing`:`pair_by_address`)})]}),r.length===0&&(0,B.jsx)(Y,{children:e(`no_sharing_devices_on_this_network_yet_pair_one_by_address_or_share_a_folder_from_the_title_bar`)}),r.map(n=>(0,B.jsxs)(Fn,{children:[(0,B.jsxs)(In,{children:[(0,B.jsx)(s,{size:14}),(0,B.jsx)(Ln,{title:n.host,children:n.name}),(0,B.jsx)(Rn,{$online:n.online,filled:!0,padding:`1px 7px`,size:9.5,children:n.paired?n.online?e(`paired`):e(`offline`):e(`not_paired`)}),!n.paired&&n.online&&(0,B.jsx)(zn,{disabled:a===n.id,onClick:()=>void f(n),type:`button`,children:a===n.id?e(`pairing`):e(`pair`)})]}),n.paired&&n.shares.length===0&&(0,B.jsx)(G,{children:e(`no_folders_are_shared_with_the_app_on_this_device`)}),n.shares.map(e=>(0,B.jsxs)(q,{onClick:r=>t(O(n.id,e.id),F(r)),onContextMenu:t=>{t.preventDefault(),t.stopPropagation(),d({x:t.clientX,y:t.clientY,location:O(n.id,e.id)})},title:`${n.name} · ${e.name}`,type:`button`,children:[(0,B.jsx)(s,{size:14}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:e.name}),(0,B.jsx)(G,{children:n.name})]}),(0,B.jsx)(h,{size:12})]},e.id))]},n.id))]}),u&&(0,B.jsx)(ue,{items:xn(e,{path:u.location,isDirectory:!0,local:!1,platform:n,onOpen:()=>t(u.location,!1),onOpenInNewTab:()=>t(u.location,!0)}),onClose:()=>d(null),x:u.x,y:u.y})]})}var Mn=f.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`,Nn=f.div`
    display: flex;
    gap: 6px;
    align-items: center;
`,Pn=f.input`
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
`,Fn=f.section`
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 10px 10px;
    ${b}
`,In=f.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 2px 2px 6px;
    border-bottom: 1px solid var(--border-color);

    svg {
        flex-shrink: 0;
        color: var(--accent-primary);
    }
`,Ln=f.strong`
    min-width: 0;
    overflow: hidden;
    color: var(--text-primary);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rn=f(ke)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$online:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$online:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
`,zn=f.button`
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
`;function Bn({panel:e}){let t=g(),{drives:n,selectedPath:r,pickCard:i,onOpen:a,openCardMenu:o}=H(),s=e.kind,c=n.filter(e=>e.kind===s);return c.length===0?(0,B.jsx)(Y,{children:t(s===`network`?`no_network_locations_are_available`:s===`cloud`?`no_cloud_locations_are_available`:`no_wsl_distributions_are_available`)}):e.view===`grid`?(0,B.jsx)(an,{children:c.map(e=>(0,B.jsx)(on,{$plain:!1,$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,F(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,children:(0,B.jsxs)(un,{children:[(0,B.jsx)(U,{children:(0,B.jsx)(Vt,{drive:e,size:18})}),(0,B.jsxs)(W,{children:[(0,B.jsx)(`strong`,{children:A(e)}),(0,B.jsx)(fn,{children:Bt(e)})]})]})},e.name))}):(0,B.jsx)(K,{children:c.map(e=>(0,B.jsx)(q,{$selected:r===e.name,onClick:t=>{i(e.name,!0)||a(e.name,F(t))},onDoubleClick:()=>a(e.name,!1),onContextMenu:t=>o(t,e.name,!0),title:e.name,type:`button`,children:(0,B.jsxs)(un,{children:[(0,B.jsx)(Vt,{drive:e,size:18}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:A(e)}),(0,B.jsx)(fn,{children:Bt(e)})]})]})},e.name))})}function Vn(e){try{let e=globalThis.crypto?.randomUUID?.();if(e)return e}catch{}return`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Hn(e){return e.trim().toLowerCase().endsWith(`.pub`)}function Un(e){let t=e.trim().replace(/[\\/]+$/,``);return t.split(/[\\/]/).filter(Boolean).at(-1)??t}function Wn(e){let t=e.trim().replace(/[\\/]+$/,``);return/^[a-zA-Z]:[\\/]/.test(t)||t.startsWith(`\\\\`)||t.startsWith(`//`)?t.replace(/\//g,`\\`).toLowerCase():t}function Gn(e,t,n){let r=new Set(n.map(e=>e.id)),i=new Map(t.filter(e=>!r.has(e.id)).map(e=>[e.id,e.path]));if(i.size===0)return null;let a=!1,o=e.map(e=>!e.keyId||!i.has(e.keyId)?e:(a=!0,{...e,keyId:null,keyPath:i.get(e.keyId)??e.keyPath}));return a?o:null}var Kn=k(),qn=[{value:`password`,label:`authentication_password`},{value:`key`,label:`authentication_private_key`}],Jn=[{value:`builtin`,label:`ssh_client_builtin`},{value:`system`,label:`ssh_client_system`}];function Yn({connection:e,keys:t,onSaveKeys:n,onCancel:r,onSave:i}){let a=g(),o=(0,z.useRef)(null),s=(0,z.useRef)(e?.id??Vn(`ssh`)),c=`__legacy__`,[l,u]=(0,z.useState)(e?.name??``),[d,f]=(0,z.useState)(e?.host??``),[p,m]=(0,z.useState)(String(e?.port??22)),[h,_]=(0,z.useState)(e?.username??``),[v,y]=(0,z.useState)(e?.client===`system`?`system`:`builtin`),[b,x]=(0,z.useState)(e?.auth===`key`?`key`:`password`),[S,C]=(0,z.useState)(()=>e?.keyId??(e?.keyPath?c:``)),[w,T]=(0,z.useState)(()=>[...t]),[E,ee]=(0,z.useState)(e?.defaultPath??``),[D,te]=(0,z.useState)(!1),[O,ne]=(0,z.useState)(!1),re=t.map(e=>`${e.id} ${e.name} ${e.path}`).join(``);(0,z.useEffect)(()=>{T([...t])},[re]),Le({onCancel:()=>{D||r()},initialFocus:o,stopOtherKeys:!1});let k=d.trim(),A=h.trim(),j=p.trim(),M=/^\d+$/.test(j)?Number(j):NaN,ie=Number.isInteger(M)&&M>=1&&M<=65535,N=v===`system`,ae=w.find(e=>e.id===S),oe=!N&&b===`key`&&S.length>0&&S!==c&&!ae,se=S===c&&!!e?.keyPath,ce=ae?.path??(se?e?.keyPath??``:``),le=!N&&b===`key`&&Hn(ce),ue=k.length>0&&(N||A.length>0)&&ie&&!le&&!oe&&!O&&!D,de=async()=>{if(!ue)return;let t=E.trim(),n={id:s.current,name:l.trim()||(A?`${A}@${k}`:k),host:k,port:M,username:A,auth:b,keyPath:b===`key`&&se&&e?.keyPath?.trim()||null,keyId:b===`key`&&ae?ae.id:null,defaultPath:t||null,client:v};te(!0);try{await i(n)}catch{}finally{te(!1)}},fe=e=>{e.key===`Enter`&&(e.preventDefault(),de())},pe=async()=>{let r=await he();if(!r)return;if(Hn(r)){await P(a(`ssh_public_key_selected`));return}let i=r.trim(),o=Wn(i),s=w.find(e=>Wn(e.path)===o);if(s){C(s.id);return}let l={id:Vn(`key`),name:Un(i),path:i},u=[...w,l];T(u),C(l.id),ne(!0);try{await n(u)}catch{T([...t]),C(e?.keyId??(e?.keyPath?c:``))}finally{ne(!1)}},me=[{value:``,label:a(`ssh_key_automatic`)},...e?.keyPath&&!e.keyId?[{value:c,label:Un(e.keyPath),title:e.keyPath}]:[],...oe?[{value:S,label:a(`ssh_key_missing`)}]:[],...w.map(e=>({value:e.id,label:e.name||Un(e.path),title:e.path}))];return(0,Kn.createPortal)((0,B.jsx)(Pe,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!D&&r()},children:(0,B.jsxs)(Xn,{"aria-modal":`true`,role:`dialog`,children:[(0,B.jsx)(Zn,{children:a(e?`edit_connection`:`add_connection`)}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:a(`name`)}),(0,B.jsx)(Qn,{onChange:e=>u(e.target.value),onKeyDown:fe,value:l})]}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:a(`ssh_client`)}),(0,B.jsx)(Oe,{onChange:e=>y(e===`system`?`system`:`builtin`),options:Jn.map(e=>({value:e.value,label:a(e.label)})),value:v,width:236,zIndex:3700})]}),N&&(0,B.jsx)(nr,{children:a(`ssh_system_help`)}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:a(`host`)}),(0,B.jsx)(Qn,{onChange:e=>f(e.target.value),onKeyDown:fe,ref:o,spellCheck:!1,value:d})]}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:a(`port`)}),(0,B.jsx)($n,{inputMode:`numeric`,onChange:e=>m(e.target.value),onKeyDown:fe,value:p})]}),!ie&&(0,B.jsx)(tr,{children:a(`port_invalid`)}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:a(`username`)}),(0,B.jsx)(Qn,{onChange:e=>_(e.target.value),onKeyDown:fe,spellCheck:!1,value:h})]}),!N&&(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:a(`authentication`)}),(0,B.jsx)(Oe,{onChange:e=>x(e===`key`?`key`:`password`),options:qn.map(e=>({value:e.value,label:a(e.label)})),value:b,width:236,zIndex:3700})]}),!N&&b===`key`&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:a(`private_key_path`)}),(0,B.jsxs)(er,{children:[(0,B.jsx)(Oe,{onChange:e=>C(e),options:me,value:S,width:236,zIndex:3700}),(0,B.jsx)(ar,{disabled:O,onClick:()=>void pe(),type:`button`,children:a(`add_key`)})]})]}),le?(0,B.jsx)(tr,{children:a(`ssh_public_key_selected`)}):oe?(0,B.jsx)(tr,{children:a(`ssh_key_missing`)}):ae?(0,B.jsx)(nr,{children:ae.path}):se?(0,B.jsx)(nr,{children:a(`ssh_existing_key_path`,{path:e?.keyPath??``})}):(0,B.jsx)(nr,{children:a(`private_key_help`)})]}),(0,B.jsxs)(X,{children:[(0,B.jsx)(Z,{children:a(`default_remote_folder`)}),(0,B.jsx)(Qn,{onChange:e=>ee(e.target.value),onKeyDown:fe,placeholder:a(`default_remote_folder_hint`),spellCheck:!1,value:E})]}),(0,B.jsxs)(rr,{children:[(0,B.jsx)(ir,{disabled:D,onClick:r,type:`button`,children:a(`cancel`)}),(0,B.jsx)(or,{disabled:!ue,onClick:()=>void de(),type:`button`,children:a(`save`)})]})]})}),document.body)}var Xn=f(Ne)`
    width: min(510px, 100%);
    padding: 18px;
`,Zn=f(Me)`
    margin: 0 0 18px;
`,X=f.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
`,Z=f.span`
    width: 112px;
    flex-shrink: 0;
    color: var(--text-secondary);
    font-size: 11px;
`,Qn=f(Ie)`
    min-width: 0;
    flex: 1;
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
`,$n=f(Qn)`
    flex: 0 0 110px;
`,er=f.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
`,tr=f.div`
    margin: -8px 0 12px 124px;
    color: #fca5a5;
    font-size: 10px;
    line-height: 1.45;
`,nr=f.div`
    margin: -8px 0 12px 124px;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.45;
`,rr=f(Fe)`
    margin-top: 20px;
`,ir=f(je)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`,ar=f(ir)`
    flex-shrink: 0;
`,or=f(Ae)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;

    &:disabled {
        opacity: 0.5;
    }
`;function sr({panel:e}){let t=g(),{settings:i,save:a,editing:o,onOpen:s}=H(),c=i?.sshConnections??[],[l,u]=(0,z.useState)([]),[d,f]=(0,z.useState)(null),[p,h]=(0,z.useState)(null),[_,y]=(0,z.useState)(null),[b,x]=(0,z.useState)(null),C=(0,z.useCallback)(()=>{v.available&&Se().then(u,()=>void 0)},[]);(0,z.useEffect)(()=>{if(v.available)return C(),v.on(e=>{e.type===`ssh.changed`&&C()})},[C]);let w=new Map(l.map(e=>[e.id,e])),T=async(e,n)=>{if(!(o||d!==null)){f(e.id);try{let r=await bt(e,t);r&&(C(),s(r,n))}finally{f(null)}}},E=async e=>{try{u(await Ee(e.id))}catch{C()}},ee=async e=>{try{u(await Te(e.id))}catch{C()}},D=async e=>{let t=i?.sshConnections??[],n=t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e];await a({sshConnections:n}),y(null)},te=async e=>{let t=Gn(i?.sshConnections??[],i?.sshKeys??[],e);await a(t?{sshKeys:e,sshConnections:t}:{sshKeys:e})},O=async()=>{let e=b;if(!e)return;x(null);let t=(i?.sshConnections??[]).filter(t=>t.id!==e.id);try{await a({sshConnections:t})}catch{return}w.get(e.id)?.connected&&Ee(e.id).then(u,()=>C())},ne=(e,t)=>{o||(e.preventDefault(),e.stopPropagation(),h({x:e.clientX,y:e.clientY,connection:t}))},re=e=>(0,B.jsxs)(dr,{children:[(0,B.jsx)(fr,{onClick:t=>{t.stopPropagation(),y({connection:e})},title:t(`edit`),type:`button`,children:(0,B.jsx)(m,{size:11})}),(0,B.jsx)(fr,{$danger:!0,onClick:t=>{t.stopPropagation(),x(e)},title:t(`delete`),type:`button`,children:(0,B.jsx)(n,{size:11})})]}),k=e=>{let n=d===e.id?`busy`:w.get(e.id)?.connected?`connected`:`disconnected`;return(0,B.jsx)(pr,{$state:n,filled:!0,padding:`1px 7px`,size:9.5,children:t(n===`busy`?`connecting`:n===`connected`?`connected`:`disconnected`)})},A=(0,B.jsxs)(lr,{$row:e.view===`list`,onClick:()=>y({connection:null}),title:t(`add_connection`),type:`button`,children:[e.view===`list`?(0,B.jsx)(S,{size:15}):(0,B.jsx)(U,{children:(0,B.jsx)(S,{size:15})}),e.view===`list`?(0,B.jsx)(J,{children:(0,B.jsx)(`strong`,{children:t(`add_connection`)})}):(0,B.jsx)(W,{children:(0,B.jsx)(`strong`,{children:t(`add_connection`)})})]}),j=[];if(p){let e=p.connection,n=w.get(e.id)?.connected??!1;j.push({label:t(`connect`),onSelect:()=>void T(e,!1),disabled:d!==null}),n&&j.push({label:t(`disconnect`),onSelect:()=>void E(e)}),j.push({label:t(`edit`),onSelect:()=>y({connection:e}),separatorBefore:!0},{label:t(`forget_host_key`),onSelect:()=>void ee(e)},{label:t(`delete`),onSelect:()=>x(e),danger:!0,separatorBefore:!0})}let M=(0,B.jsxs)(B.Fragment,{children:[_&&(0,B.jsx)(Yn,{connection:_.connection,keys:i?.sshKeys??[],onSaveKeys:te,onCancel:()=>y(null),onSave:D},_.connection?.id??`new`),(0,B.jsx)(Re,{confirmLabel:t(`delete`),danger:!0,message:b?t(`delete_connection_question`,{name:ht(b)}):``,onCancel:()=>x(null),onConfirm:()=>void O(),open:b!==null,title:t(`delete_connection`)}),p&&(0,B.jsx)(ue,{items:j,onClose:()=>h(null),x:p.x,y:p.y})]});return c.length===0?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Y,{children:t(`no_ssh_connections_yet`)}),(0,B.jsx)(ur,{children:A}),M]}):e.view===`grid`?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(an,{children:[c.map(e=>{let t=ht(e),n=mt(e);return(0,B.jsx)(on,{$plain:o,onClick:t=>{o||T(e,F(t))},onContextMenu:t=>{o||ne(t,e)},title:n,children:(0,B.jsxs)(un,{children:[(0,B.jsx)(U,{children:(0,B.jsx)(r,{size:18})}),(0,B.jsxs)(cr,{children:[(0,B.jsx)(`strong`,{children:t}),(0,B.jsx)(fn,{children:n})]}),o?re(e):k(e)]})},e.id)}),o&&A]}),M]}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(K,{children:[c.map(e=>{let t=ht(e),n=mt(e);return(0,B.jsxs)(q,{onClick:t=>{o||T(e,F(t))},onContextMenu:t=>{o||ne(t,e)},title:n,type:`button`,children:[(0,B.jsx)(r,{size:15}),(0,B.jsxs)(J,{children:[(0,B.jsx)(`strong`,{children:t}),(0,B.jsx)(G,{children:n})]}),o?re(e):k(e)]},e.id)}),o&&A]}),M]})}var cr=f(W)`
    flex: 1;
    overflow: hidden;

    strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`,lr=f(sn)`
    width: 100%;
`,ur=f.div`
    margin-top: 8px;
`,dr=f.span`
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
`,fr=f.button`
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
`,pr=f(ke)`
    margin-left: auto;
    font-family: inherit;
    background: ${({$state:e})=>e===`connected`?`rgba(var(--accent-rgb), 0.14)`:e===`busy`?`rgba(251, 191, 36, 0.14)`:`rgba(148, 163, 184, 0.12)`};
    color: ${({$state:e})=>e===`connected`?`var(--accent-primary)`:e===`busy`?`#fcd34d`:`var(--text-muted)`};
`;function mr({keys:e,onCancel:t,onSave:r}){let i=g(),a=(0,z.useRef)(null),[o,s]=(0,z.useState)(()=>e.map(e=>({...e}))),[c,l]=(0,z.useState)(!1);Le({onCancel:()=>{c||t()},initialFocus:a,stopOtherKeys:!1});let u=async()=>{let e=await he();if(!e)return;if(Hn(e)){await P(i(`ssh_public_key_selected`));return}let t=e.trim(),n=Wn(t);o.some(e=>Wn(e.path)===n)||s(e=>[...e,{id:Vn(`key`),name:Un(t),path:t}])},d=(e,t)=>{s(n=>n.map(n=>n.id===e?{...n,name:t}:n))},f=e=>{s(t=>t.filter(t=>t.id!==e))},p=async()=>{if(!c){l(!0);try{await r(o.map(e=>({...e,name:e.name.trim()||Un(e.path)})))}catch{}finally{l(!1)}}};return(0,Kn.createPortal)((0,B.jsx)(Pe,{$zIndex:3600,onPointerDown:e=>{e.target===e.currentTarget&&!c&&t()},children:(0,B.jsxs)(hr,{"aria-modal":`true`,role:`dialog`,children:[(0,B.jsx)(gr,{children:i(`manage_ssh_keys`)}),(0,B.jsx)(_r,{children:i(`ssh_keys_note`)}),o.length===0?(0,B.jsx)(vr,{children:i(`no_ssh_keys_yet`)}):(0,B.jsx)(yr,{children:o.map(e=>(0,B.jsxs)(br,{children:[(0,B.jsx)(xr,{"aria-label":i(`name`),onChange:t=>d(e.id,t.target.value),spellCheck:!1,value:e.name}),(0,B.jsx)(Sr,{title:e.path,children:e.path}),(0,B.jsx)(Cr,{onClick:()=>f(e.id),title:i(`remove`),type:`button`,children:(0,B.jsx)(n,{size:10})})]},e.id))}),(0,B.jsx)(wr,{children:(0,B.jsxs)(je,{onClick:()=>void u(),type:`button`,children:[(0,B.jsx)(S,{size:12}),i(`add_key`)]})}),(0,B.jsxs)(Tr,{children:[(0,B.jsx)(Er,{disabled:c,onClick:t,type:`button`,children:i(`cancel`)}),(0,B.jsx)(Dr,{disabled:c,onClick:()=>void p(),ref:a,type:`button`,children:i(`save`)})]})]})}),document.body)}var hr=f(Ne)`
    width: min(580px, 100%);
    padding: 18px;
`,gr=f(Me)`
    margin: 0 0 8px;
`,_r=f.p`
    margin: 0 0 14px;
    color: var(--text-muted);
    font-size: 11px;
    line-height: 1.5;
`,vr=f.p`
    margin: 0 0 6px;
    padding: 14px 12px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    color: var(--text-secondary);
    font-size: 11px;
    line-height: 1.5;
`,yr=f.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 260px;
    overflow-y: auto;
`,br=f.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
`,xr=f(Ie)`
    flex: 0 0 150px;
    height: 28px;
    padding: 0 7px;
    font-size: 11px;
`,Sr=f.span`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cr=f.button`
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
`,wr=f.div`
    margin-top: 10px;
`,Tr=f(Fe)`
    margin-top: 16px;
`,Er=f(je)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`,Dr=f(Ae)`
    min-width: auto;
    min-height: 32px;
    padding: 0 11px;
    font-size: 11px;
`;function Or(){let e=g(),{onRecentCleared:t}=H();return(0,B.jsx)(qt,{onClick:()=>void ie().then(t),title:e(`clear`),type:`button`,children:e(`clear`)})}function kr(){let e=g(),{onHistoryChanged:t}=H();return(0,B.jsx)(qt,{onClick:()=>void ae().then(()=>t?.()),title:e(`clear_the_frequent_list`),type:`button`,children:e(`clear`)})}function Ar({panel:e}){let t=g(),{homePath:n,onOpen:r}=H();return(0,B.jsx)(qt,{onClick:()=>r(e.path??n),title:t(`open_folder`),type:`button`,children:t(`open`)})}function jr(){let e=g(),{settings:t,save:n}=H(),[r,i]=(0,z.useState)(!1),[a,o]=(0,z.useState)(!1),s=async e=>{t&&(await n({sshConnections:[...t.sshConnections??[],e]}),i(!1))},c=async e=>{if(!t)return;let r=Gn(t.sshConnections??[],t.sshKeys??[],e);await n(r?{sshKeys:e,sshConnections:r}:{sshKeys:e})};return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(qt,{onClick:()=>o(!0),title:e(`manage_ssh_keys`),type:`button`,children:e(`manage_ssh_keys`)}),(0,B.jsx)(qt,{onClick:()=>i(!0),title:e(`add_connection`),type:`button`,children:e(`add_connection`)}),r&&(0,B.jsx)(Yn,{connection:null,keys:t?.sshKeys??[],onSaveKeys:c,onCancel:()=>i(!1),onSave:s}),a&&(0,B.jsx)(mr,{keys:t?.sshKeys??[],onCancel:()=>o(!1),onSave:async e=>{await c(e),o(!1)}})]})}var Mr=(0,z.createContext)(null);function Q(){let e=(0,z.useContext)(Mr);if(!e)throw Error(`Sidebar panel components must be rendered inside Sidebar.`);return e}var Nr=e=>e.key===`ContextMenu`||e.shiftKey&&e.key===`F10`;function Pr(e){return{onContextMenu:t=>e(t),onKeyDown:t=>{Nr(t)&&e(t)}}}function Fr(e){if(e.preventDefault(),e.stopPropagation(),`clientX`in e)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+8,y:t.bottom}}var Ir=f.aside`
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

    &:hover ${()=>$},
    &:focus-within ${()=>$} {
        opacity: 1;
    }
`,Lr=f.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
`,Rr=f(Lr)`
    margin-top: auto;
`,zr=f.div`
    display: flex;
    flex-direction: column;
`,Br=f.div`
    display: grid;
    grid-template-rows: 0fr;
    overflow: hidden;
    transition: grid-template-rows 150ms ease;

    ${Ir}:hover ${zr}:hover > &,
    ${Ir}:focus-within ${zr}:focus-within > & {
        grid-template-rows: 1fr;
    }
`,Vr=f.div`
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
`,Hr=f.button`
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
`,Ur=f.span`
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
`,$=f.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    opacity: 0;
    transition: opacity 130ms ease;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Wr=f.span`
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
`,Gr=f.span`
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
`,Kr=f.span`
    display: block;
    height: 100%;
    opacity: 0.14;
    transition: width 130ms ease, background 130ms ease;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
    mask-image: linear-gradient(90deg, #000 0%, #000 70%, transparent 100%);
`,qr=f.span`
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
`,Jr=f($)`
    flex: 1;
`,Yr=f.span`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
`,Xr=f.span`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Zr=f.span`
    flex-shrink: 0;
    margin-left: auto;
    color: ${({$ink:e})=>e};
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    opacity: 0.85;
    transition: color 130ms ease;
`,Qr=f(Wr)`
    color: inherit;
    opacity: 0.78;
`;function $r({children:e}){return(0,B.jsx)(Hr,{as:`div`,$active:!1,children:(0,B.jsx)($,{children:e})})}function ei({path:e,name:t,isDirectory:n=!1,active:r=!1,trackActive:i=!1,label:a,icon:o,title:s,onActivate:c,onPathMenu:l}){let u=we(),d=L(u,e),f=o??(d&&u.useIcons?(0,B.jsx)(I,{place:d}):(0,B.jsx)(R,{isDirectory:n,name:t,path:e,size:18}));return(0,B.jsxs)(Hr,{$active:r,"data-sidebar-active":i&&r?`true`:void 0,onClick:c,...Pr(l),title:s??e,type:`button`,children:[f,(0,B.jsx)($,{children:a??(d?.name||t)})]})}function ti({drive:e,active:t,trackActive:n=!1,showUsage:r=!1,onActivate:i,onPathMenu:a}){let o=zt(e),s=o&&e.totalSize>0?1-e.freeSpace/e.totalSize:0,c=Math.round(Math.min(Math.max(s,0),1)*100),l=re(s),u=r&&o;return(0,B.jsxs)(Hr,{$active:t,"data-sidebar-active":n&&t?`true`:void 0,onClick:i,...Pr(a),title:e.name,type:`button`,children:[u&&(0,B.jsx)(Gr,{"aria-hidden":`true`,children:(0,B.jsx)(Kr,{style:{width:`${c}%`,background:l}})}),(0,B.jsxs)(qr,{children:[(0,B.jsx)(Vt,{drive:e}),(0,B.jsxs)(Jr,{children:[(0,B.jsxs)(Yr,{children:[(0,B.jsx)(Xr,{children:A(e)}),u&&(0,B.jsxs)(Zr,{$ink:E(s),children:[c,`%`]})]}),(0,B.jsx)(Qr,{children:u?`${ee(e.freeSpace)} free`:Bt(e)})]})]})]})}function ni(){let{drives:e,currentPath:t,showFiles:n,onNavigate:r,openPathMenu:i}=Q();return(0,B.jsx)(B.Fragment,{children:e.map(e=>(0,B.jsx)(ti,{drive:e,active:n&&T(t,e.name),showUsage:!0,onActivate:t=>r(e.name,F(t)),onPathMenu:t=>i(t,e.name,!0,{favorite:!1,onOpen:()=>r(e.name,!1),onOpenInNewTab:()=>r(e.name,!0)})},e.name))})}function ri(){let e=g(),{settings:t,onNavigate:n,openPathMenu:r}=Q(),i=t?.favorites??[];return i.length===0?(0,B.jsx)($r,{children:e(`no_favorites_yet`)}):(0,B.jsx)(B.Fragment,{children:i.map(e=>(0,B.jsx)(ei,{path:e.path,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.path,F(t)):void N(e.path),onPathMenu:t=>r(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?n(e.path,!1):void N(e.path),onOpenInNewTab:e.isDirectory?()=>n(e.path,!0):void 0})},e.path))})}var ii=10,ai=40;function oi({panel:e}){let{homePath:t,onNavigate:n,openPathMenu:r}=Q(),i=e.path||t,[a,o]=(0,z.useState)(null);(0,z.useEffect)(()=>{i&&(o(null),oe(i,!1).then(o,()=>o(null)))},[i]),(0,z.useEffect)(()=>{if(i&&v.available)return ne(`fs.changed`,e=>{typeof e?.path==`string`&&T(e.path,i)&&oe(i,!1,!1,0,void 0,void 0,!0).then(o,()=>void 0)})},[i]);let s=a?.entries??[],c=s.filter(e=>e.isDirectory).slice(0,ii),l=s.filter(e=>!e.isDirectory).slice(0,ai),u=e=>{let t=()=>e.isDirectory?n(e.fullPath,!1):void N(e.fullPath);return(0,B.jsx)(ei,{path:e.fullPath,name:e.name,isDirectory:e.isDirectory,onActivate:t=>e.isDirectory?n(e.fullPath,F(t)):void N(e.fullPath),onPathMenu:i=>r(i,e.fullPath,e.isDirectory,{onOpen:t,onOpenInNewTab:e.isDirectory?()=>n(e.fullPath,!0):void 0})},e.fullPath)};return(0,B.jsxs)(B.Fragment,{children:[c.map(u),l.map(u)]})}function si(){let e=g(),{historyVersion:t,onNavigate:n,openPathMenu:r}=Q(),[i,a]=(0,z.useState)(null);return(0,z.useEffect)(()=>{se().then(a,()=>a([]))},[t]),(0,B.jsx)(B.Fragment,{children:(i??[]).slice(0,15).map(t=>(0,B.jsx)(ei,{path:t.path,name:t.name,isDirectory:t.isDirectory,title:te(e,t.count,`k_1_visit_path`,`count_visits_path`,{path:t.path}),onActivate:e=>t.isDirectory?n(t.path,F(e)):void N(t.path),onPathMenu:e=>r(e,t.path,t.isDirectory,{onOpen:()=>t.isDirectory?n(t.path,!1):void N(t.path),onOpenInNewTab:t.isDirectory?()=>n(t.path,!0):void 0})},t.path))})}function ci({panel:e}){let{places:t,settings:n,currentPath:r,showFiles:i,onNavigate:a,openPathMenu:o,removeQuickPlace:s,onSettingsChanged:c}=Q();return(0,B.jsx)(B.Fragment,{children:st(e,t,n).map(t=>{let n=i&&T(r,t.path);return(0,B.jsx)(ei,{path:t.path,name:t.name,label:t.name,icon:(0,B.jsx)(I,{place:t}),isDirectory:!0,active:n,trackActive:!0,onActivate:e=>a(t.path,F(e)),onPathMenu:n=>o(n,t.path,!0,{onOpen:()=>a(t.path,!1),onOpenInNewTab:()=>a(t.path,!0),remove:c?{label:`remove_from_quick_access`,onSelect:()=>s(e,t.path)}:void 0})},t.path)})})}function li(){let{recent:e,recentLimit:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Q();return(0,B.jsx)(B.Fragment,{children:e.slice(0,t).map(e=>{let t=r&&T(n,e.path);return(0,B.jsx)(ei,{path:e.path,name:e.name,isDirectory:e.isDirectory,active:t,onActivate:t=>e.isDirectory?i(e.path,F(t)):void N(e.path),onPathMenu:t=>a(t,e.path,e.isDirectory,{onOpen:()=>e.isDirectory?i(e.path,!1):void N(e.path),onOpenInNewTab:e.isDirectory?()=>i(e.path,!0):void 0})},e.path)})})}function ui(){let e=g(),{onNavigate:t,openPathMenu:n}=Q(),[r,i]=(0,z.useState)(null);(0,z.useEffect)(()=>{be().then(i,()=>i([]))},[]),(0,z.useEffect)(()=>v.on(e=>{e.type===`share.peers`&&be().then(i,()=>void 0)}),[]);let a=(r??[]).flatMap(e=>e.paired?e.shares.map(t=>({peer:e,share:t})):[]);return a.length===0?(0,B.jsx)($r,{children:e(`nothing_is_shared_yet`)}):(0,B.jsx)(B.Fragment,{children:a.map(({peer:e,share:r})=>(0,B.jsxs)(Hr,{$active:!1,onClick:n=>t(O(e.id,r.id),F(n)),...Pr(i=>n(i,O(e.id,r.id),!0,{local:!1,favorite:!1,onOpen:()=>t(O(e.id,r.id),!1),onOpenInNewTab:()=>t(O(e.id,r.id),!0)})),title:`${e.name} · ${r.name}`,type:`button`,children:[(0,B.jsx)(s,{size:16}),(0,B.jsxs)($,{children:[r.name,(0,B.jsx)(Wr,{children:e.name})]})]},`${e.id}:${r.id}`))})}function di({panel:e}){let{drives:t,currentPath:n,showFiles:r,onNavigate:i,openPathMenu:a}=Q();return(0,B.jsx)(B.Fragment,{children:t.filter(t=>t.kind===e.kind).map(e=>(0,B.jsx)(ti,{drive:e,active:r&&T(n,e.name),trackActive:!0,onActivate:t=>i(e.name,F(t)),onPathMenu:t=>a(t,e.name,!0,{favorite:!1,onOpen:()=>i(e.name,!1),onOpenInNewTab:()=>i(e.name,!0)})},e.name))})}function fi(){let e=g(),{settings:t,onNavigate:n}=Q(),[i,a]=(0,z.useState)(null),o=t?.sshConnections??[];if(o.length===0)return(0,B.jsx)($r,{children:e(`no_ssh_connections_yet`)});let s=async(t,r)=>{if(i===null){a(t.id);try{let i=await bt(t,e);i&&n(i,r)}finally{a(null)}}};return(0,B.jsx)(B.Fragment,{children:o.map(t=>{let n=ht(t),a=mt(t);return(0,B.jsxs)(Hr,{$active:!1,onClick:e=>void s(t,F(e)),title:`${n} · ${a}`,type:`button`,children:[(0,B.jsx)(r,{size:16}),(0,B.jsxs)($,{children:[n,(0,B.jsx)(Wr,{children:i===t.id?e(`connecting`):a})]})]},t.id)})})}var pi={quick:{icon:d,overviewBody:kn,sidebarBody:ci},recent:{icon:e,overviewBody:An,overviewActions:Or,sidebarBody:li},frequent:{icon:a,overviewBody:On,overviewActions:kr,sidebarBody:si},drives:{icon:u,overviewBody:vn,sidebarBody:ni},folder:{icon:d,overviewBody:Cn,overviewActions:Ar,sidebarBody:oi},share:{icon:s,overviewBody:jn,sidebarBody:ui},favorites:{icon:_,overviewBody:Sn,sidebarBody:ri},network:{icon:h,overviewBody:Bn,sidebarBody:di},cloud:{icon:i,overviewBody:Bn,sidebarBody:di},wsl:{icon:r,overviewBody:Bn,sidebarBody:di},ssh:{icon:r,overviewBody:sr,overviewActions:jr,sidebarBody:fi}},mi=Object.fromEntries(Ct.map(e=>[e,{kind:e,...V[e],...pi[e]}]));function hi(e){return mi[e]??mi.folder}Et.map(e=>mi[e]);function gi(e){return jt(e).map(e=>mi[e])}function _i({panel:e,size:t=16}){let n=e.icon?.startsWith(`file:`)?e.icon.slice(5):null,r=j(n);if(r)return(0,B.jsx)(`img`,{alt:``,src:r,style:{width:t,height:t,objectFit:`contain`}});let i=e.icon?_e[e.icon]:void 0;if(i)return(0,B.jsx)(B.Fragment,{children:i(t)});let a=hi(e.kind).icon;return(0,B.jsx)(a,{size:t})}export{Qt as A,dt as B,mn as C,Xt as D,Yt as E,zt as F,It as I,kt as L,rn as M,Gt as N,Zt as O,H as P,Ot as R,en as S,hn as T,ut as V,bn as _,Rr as a,$t as b,Hr as c,zr as d,Br as f,xn as g,Mr as h,Ir as i,nn as j,pn as k,$ as l,Pr as m,gi as n,Ur as o,Fr as p,hi as r,Vr as s,_i as t,Lr as u,Jt as v,Kt as w,tn as x,qt as y,Dt as z};