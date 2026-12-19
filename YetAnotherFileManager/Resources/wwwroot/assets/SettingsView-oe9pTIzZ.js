const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-BdSlyOA3.js","assets/buttons-BdGfPVuI.js","assets/dialog-Btuf-pZ0.js"])))=>i.map(i=>d[i]);
import{At as e,Cn as t,Dt as n,Et as r,F as i,Ft as a,H as o,I as s,J as c,Jt as l,Kt as ee,M as te,Mt as u,Nt as d,On as f,P as ne,Q as re,St as p,T as ie,Tn as ae,Vt as oe,W as se,Wt as ce,Xt as le,_t as m,a as ue,an as de,bt as h,c as fe,cn as pe,dt as me,et as he,gn as ge,gt as _e,hn as ve,ht as ye,in as be,it as xe,kt as Se,ln as Ce,m as we,mn as Te,mt as Ee,nn as De,nt as g,o as _,on as Oe,pt as ke,rn as Ae,sn as je,tn as Me,tt as Ne,u as Pe,un as Fe,wn as Ie,xt as Le,yn as v}from"./buttons-BdGfPVuI.js";import{F as Re,G as ze,L as Be,O as y,S as Ve,T as He,U as Ue,_ as We,c as Ge,d as Ke,i as qe,j as Je,q as Ye,r as Xe,rt as Ze,s as Qe,u as $e}from"./scrollbars-CzGyfq-P.js";import{Dt as et,Et as tt,J as nt,K as b,V as rt,X as it,Y as at,Z as ot,bt as st,c as ct,it as lt,q as ut,rt as dt,st as ft,t as pt,tt as mt,y as ht}from"./ConfirmDialog-CUK2PkD1.js";import{A as gt,C as _t,D as vt,E as yt,O as bt,S as xt,T as St,i as Ct,k as wt,o as Tt,t as Et,w as Dt,x as Ot,y as kt}from"./main-BNCThmYz.js";import{A as At,B as jt,D as Mt,E as Nt,G as Pt,H as Ft,I as It,K as Lt,L as Rt,M as zt,O as Bt,W as Vt,a as Ht,b as Ut,c as Wt,g as Gt,h as Kt,i as qt,j as Jt,l as Yt,n as Xt,v as Zt,x as Qt}from"./share-cmbAXEFh.js";import{c as $t,r as en,s as tn,t as nn,u as rn}from"./SelectMenu-CF9l4Igi.js";import{t as an}from"./textSearch-DvkZeKnF.js";import{a as on,i as x,n as sn,o as cn}from"./inputs-G4k1WIq_.js";import{t as ln}from"./IconPicker-F4IjCzda.js";import{a as un,i as dn,o as fn,t as pn}from"./TagPicker-DL7CS03P.js";import{n as mn,o as hn,t as gn}from"./concepts-CWJ2Eqdw.js";import{t as S}from"./GlobalTag-R4ONwLa4.js";var C=f(ae(),1),_n=Ze();async function vn(){return v.available?(await v.request(`app.tags`)).tags:[]}async function yn(e){return!v.available||!e?!1:(await v.request(`app.tags.delete`,{name:e})).ok}async function bn(e,t){return!v.available||!e?[]:(await v.request(`app.tags.create`,{name:e,color:t})).tags}async function xn(e,t){return!v.available||!e?!1:(await v.request(`app.tags.color`,{name:e,color:t})).ok}async function Sn(e,t){return!v.available||!e||!t?!1:(await v.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var w=ge(),T=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],Cn=5256e3,E=1;function wn({minutes:e,disabled:t,onChange:n}){let r=ve(),[i,a]=(0,C.useState)(()=>Tn(e)),[o,s]=(0,C.useState)(()=>En(e,Tn(e))),[c,l]=(0,C.useState)(!1);(0,C.useEffect)(()=>{if(c)return;let t=Tn(e);a(t),s(En(e,t))},[e,c]);let ee=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(Cn,Math.max(E,r*e.minutes)))};return(0,w.jsxs)(Dn,{children:[(0,w.jsx)(On,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(Cn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),ee(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,w.jsx)(nn,{disabled:t,onChange:e=>{let t=T.find(t=>t.id===e)??T[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),ee(t,r)},options:T.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function Tn(e){for(let t=T.length-1;t>=0;t--)if(e%T[t].minutes===0)return T[t];return T[0]}function En(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var Dn=t.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,On=t(x)`
    width: 72px;
    font-size: 12px;
`;function kn({value:e,fonts:t,defaultLabel:n,sample:r,disabled:i,onChange:a}){let o=ve(),[s,c]=(0,C.useState)(null),[l,ee]=(0,C.useState)(``),te=(0,C.useRef)(null),u=(0,C.useRef)(null),f=(0,C.useMemo)(()=>{let e=l.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,l]);rn(te,()=>c(null),{enabled:s!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,C.useEffect)(()=>{s&&u.current?.focus()},[s]);let re=()=>{if(s){c(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;ee(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;c({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},p=e=>{a(e),c(null)};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(An,{"aria-expanded":s!==null,"aria-haspopup":`listbox`,disabled:i,onClick:re,ref:te,type:`button`,children:[(0,w.jsx)(jn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),(0,w.jsx)(Mn,{children:`▾`})]}),s&&(0,_n.createPortal)((0,w.jsxs)(Nn,{"data-font-menu":`true`,role:`listbox`,style:{left:s.left,maxHeight:s.maxHeight,top:s.top,width:s.width},children:[(0,w.jsxs)(Pn,{children:[(0,w.jsx)(d,{size:12}),(0,w.jsx)(D,{onChange:e=>ee(e.target.value),placeholder:o(`filter_fonts`),ref:u,value:l})]}),(0,w.jsxs)(Fn,{children:[(0,w.jsxs)(In,{$active:!e,"aria-selected":!e,onClick:()=>p(null),role:`option`,type:`button`,children:[(0,w.jsxs)(Rn,{children:[n,` `,(0,w.jsx)(Bn,{children:o(`default_2`)})]}),!e&&(0,w.jsx)(ne,{size:11})]}),f.map(t=>(0,w.jsxs)(In,{$active:e===t,"aria-selected":e===t,onClick:()=>p(t),role:`option`,type:`button`,children:[(0,w.jsxs)(Ln,{children:[(0,w.jsx)(Rn,{children:t}),(0,w.jsx)(zn,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&(0,w.jsx)(ne,{size:11})]},t)),f.length===0&&(0,w.jsx)(Vn,{children:o(`no_matching_font`)})]})]}),document.body)]})}var An=t.button`
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-width: 180px;
    max-width: 320px;
    height: 32px;
    padding: 0 9px 0 10px;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }

    &:disabled {
        opacity: 0.55;
        cursor: default;
    }
`,jn=t.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mn=t.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,Nn=t.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${we}
`,Pn=t.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,D=t.input`
    flex: 1;
    min-width: 0;
    border: 0;
    background: transparent;
    color: var(--text-primary);
    font: inherit;
    font-size: 11.5px;
    outline: none;

    &::placeholder {
        color: var(--text-muted);
    }
`,Fn=t.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,In=t.button`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 9px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
        background: rgba(var(--accent-rgb), 0.12);
        color: var(--text-primary);
    }
`,Ln=t.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Rn=t.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zn=t.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Bn=t.span`
    color: var(--text-muted);
    font-size: 10px;
`,Vn=t.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Hn=(0,C.lazy)(()=>fn(()=>import(`./AttributionDialog-BdSlyOA3.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2]))),Un=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),Wn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Gn=`globalHotkey`,Kn=[...Wn,{id:Gn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],qn=`en`,Jn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Yn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Xn=new Date(2026,10,5,16,8).getTime(),Zn=`system`,Qn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},O=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],$n=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),er={application:(0,w.jsx)(xe,{size:13}),share_access:(0,w.jsx)(a,{size:13}),startup:(0,w.jsx)(Se,{size:13}),fonts:(0,w.jsx)(g,{size:13}),time_format:(0,w.jsx)(s,{size:13}),updates:(0,w.jsx)(u,{size:13}),colors:(0,w.jsx)(p,{size:13}),background:(0,w.jsx)(n,{size:13}),safety:(0,w.jsx)(_e,{size:13}),tags:(0,w.jsx)(oe,{size:13}),files_view:(0,w.jsx)(ye,{size:13}),context_menu:(0,w.jsx)(m,{size:13}),shortcuts:(0,w.jsx)(ke,{size:13}),memory:(0,w.jsx)(se,{size:13}),overview:(0,w.jsx)(h,{size:13}),gallery:(0,w.jsx)(te,{size:13}),icons:(0,w.jsx)(me,{size:13}),icons_by_extension:(0,w.jsx)(he,{size:13}),folder_index:(0,w.jsx)(Le,{size:13}),files:(0,w.jsx)(re,{size:13})},tr={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function nr({appInfo:t,focusSection:n,onSettingsChanged:a,find:s,onSearchMatches:te}){let d=ve(),[f,re]=(0,C.useState)([]),[p,ae]=(0,C.useState)(null),[oe,se]=(0,C.useState)(!1),[m,h]=(0,C.useState)(null),fe=le(Ke(m?.themeMode)),[me,he]=(0,C.useState)(``),[ge,_e]=(0,C.useState)(`file`),[ye,we]=(0,C.useState)(!1),[g,ke]=(0,C.useState)(null),[Pe,Ie]=(0,C.useState)(!1),[v,Be]=(0,C.useState)(kt),[Ze,et]=(0,C.useState)(!1),[tt,zt]=(0,C.useState)(null),[Kt,Yt]=(0,C.useState)(null),[Xt,Zt]=(0,C.useState)(null),[$t,rn]=(0,C.useState)(!1),[on,x]=(0,C.useState)(null),[sn,fn]=(0,C.useState)(!1),[T,Cn]=(0,C.useState)(null),[E,Tn]=(0,C.useState)(null),[En,Dn]=(0,C.useState)(``),[On,An]=(0,C.useState)(!1),[jn,Mn]=(0,C.useState)([]),[Nn,Pn]=(0,C.useState)(null),[D,Fn]=(0,C.useState)(!1),[In,Ln]=(0,C.useState)(null),[Rn,zn]=(0,C.useState)(``),[Bn,Vn]=(0,C.useState)(pn),[Wn,Qn]=(0,C.useState)(null),[nr,ur]=(0,C.useState)(null),[pr,mr]=(0,C.useState)(``),[ei,ti]=(0,C.useState)(``),[ni,ri]=(0,C.useState)(null),[ii,ai]=(0,C.useState)({}),[M,oi]=(0,C.useState)(null),[N,hi]=(0,C.useState)(null),[gi,_i]=(0,C.useState)(!1),[vi,Oi]=(0,C.useState)(null),[W,Qi]=(0,C.useState)(null),[oa,K]=(0,C.useState)(null),sa=(0,C.useRef)(!1),[ca,la]=(0,C.useState)(O[0].id),[ua,da]=(0,C.useState)([]),[fa,pa]=(0,C.useState)(null),[ma,ha]=(0,C.useState)(``),[ga,_a]=(0,C.useState)(!1),[va,ya]=(0,C.useState)(null),[ba,xa]=(0,C.useState)(null),[Sa,Ca]=(0,C.useState)(``),[wa,Ta]=(0,C.useState)(null),[Ea,Da]=(0,C.useState)(null),[Oa,ka]=(0,C.useState)(null),[Aa,ja]=(0,C.useState)(!1),[Ma,Na]=(0,C.useState)(!1),[Pa,Fa]=(0,C.useState)(``),Ia=(0,C.useRef)(null),La=(0,C.useRef)({}),Ra=(0,C.useRef)(null),q=m!==null,J=(0,C.useRef)(null),Y=(0,C.useRef)(0),za=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=m?.defaultView??ct(),Ba=m?.themePresets??[],Z=t?.platform===`windows`,Va=new Set(m?.contextMenuHidden??[]),Ha=Mt(Z),Ua=Ha.filter(e=>e.scope!==`folder`&&!Va.has(e.id)),Wa=Z?Kt?Kt.registered&&Kt.pathMatches:!1:m?.archiveHandler??b().archiveHandler,Ga=Kt?.registered??m?.archiveHandler??b().archiveHandler,Ka=Z?Xt?Xt.registered&&Xt.pathMatches:!1:m?.defaultFileManager??b().defaultFileManager,qa=Z?v.registered&&v.pathMatches:m?.linksEnabled??b().linksEnabled;an(Ia,s??null,`section`,te??(()=>void 0),[m]),(0,C.useEffect)(()=>{if(!q)return;let e=Ia.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=O[0].id,a=i;for(let{id:e}of O){let t=La.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?la(a):la(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of O){let t=La.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[q]);let Q=e=>t=>{La.current[e]=t},Ja=()=>{if(Y.current!==0)return;let e=()=>{let t=Ia.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?O[n.index]?.id:void 0,i=r?La.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let ee=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*ee,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},Ya=e=>{let t=Ia.current,n=La.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(za(),qe(t),la(e)):(qe(t),J.current={index:O.findIndex(t=>t.id===e),top:r},la(e),Ja())};(0,C.useEffect)(()=>{if(!q)return;let e=Ra.current,t=e?.querySelector(`[data-section="${ca}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[ca,q]),(0,C.useEffect)(()=>{if(!q)return;let e=Ia.current;if(!e)return;let t=()=>{za(),qe(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&Ra.current?.contains(t)||za()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||Ra.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||Ra.current?.contains(r))||$n.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),za(),qe(e)}},[q]);let Xa=(0,C.useRef)(0),Za=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Xa.current)return;Xa.current=r+220;let i=J.current?.index??O.findIndex(e=>e.id===ca),a=Math.min(Math.max((i<0?0:i)+t,0),O.length-1);a!==(i<0?0:i)&&Ya(O[a].id)};(0,C.useEffect)(()=>{q&&n&&Ya(n)},[n,q]),(0,C.useEffect)(()=>{let e=Et();e?re(e):Te().then(e=>re(e.available),()=>re([]))},[]),(0,C.useEffect)(()=>{Tt().then(da,()=>da([]))},[]),(0,C.useEffect)(()=>{_t().then(Da,()=>Da(null))},[]),(0,C.useEffect)(()=>{let e=e=>Na(e.available);return Dt().then(e,()=>Na(!1)),St(e)},[]),(0,C.useEffect)(()=>{Ae().then(hi,()=>void 0)},[]),(0,C.useEffect)(()=>{ht().then(ae,()=>ae(null)),ot().then(h,()=>h(null)),xt().then(Be,()=>Be(kt)),ut().then(Yt,()=>Yt(null)),nt().then(Zt,()=>Zt(null)),vn().then(Mn,()=>Mn([]))},[]),(0,C.useEffect)(()=>{let e=()=>{document.hidden||Ot().then(ke,()=>ke(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e},n=Object.keys(e);n.every(e=>t[e]===m[e])||(h(t),n.some(e=>Un.has(e)&&t[e]!==m[e])&&st(),h(await dt(t)),a())},Qa=async e=>{if(!m)return;if(e===`startup`){await rs(`none`),await $({startHidden:!1});return}let t=tr[e];if(!t?.length)return;let n=await it(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},$a=e=>e?m?.backgroundLooks[e]??null:null,eo=e=>{let t=$a(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},to=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},no=e=>{m&&$({backgroundSource:e,backgroundLooks:to(m),...eo(e)})},ro=e=>{m&&$({...e,backgroundLooks:to({...m,...e})})},io=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},ao=async e=>{let t=await At(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:to(m),...eo(r)})},oo=async()=>{let e=Pa.trim();if(!m||!Re(e))return;let t=m.backgroundCustom,n=`url:${e}`;Fa(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:to(m),...eo(n)})},so=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:to(m),...eo(null)}:{}})},co=async()=>{if(!m)return;let e=await Jt();if(!e)return;let n=t?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${n}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},lo=()=>{let e=pr.trim();m&&e&&!m.protectedPaths.includes(e)&&(mr(``),$({protectedPaths:[...m.protectedPaths,e]}))},uo=()=>{if(!m||!Wn)return;let e=Wn.value.trim(),t=Wn.from;Qn(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},fo=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},po=async()=>{let e=await at();e.length>0&&await $({protectedPaths:e})},mo=()=>{if(!m||!nr)return;let e=nr.value.trim(),t=nr.from;ur(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},ho=()=>{let e=ei.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(ti(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},go=async()=>{if(!m)return;let e=await Jt();if(!e)return;let n=t?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${n}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},_o=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},vo=async()=>{let e=await it();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},yo=()=>{if(!m||ni===null)return;let e=ni.trim()||b().timeFormatPattern;ri(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},bo=$e(m?.accentColor,Qe),xo=$e(m?.secondaryColor,Ge),So=(e,t)=>{m&&(un(e),un(t),$({accentColor:e,secondaryColor:t}))},Co=async()=>{_i(!0),Oi(null);try{hi(await De())}catch{Oi(d(`could_not_check_for_updates`))}finally{_i(!1)}},wo=async()=>{if(Z){sa.current=!1,Oi(null),Qi({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await Fe();e.ok||To(e.error??``)}catch(e){To(He(e))}}},To=e=>Qi(t=>t&&{...t,phase:`error`,error:e}),Eo=()=>{Qi(null),Me().catch(e=>Oi(He(e)))},Do=async()=>{Qi(e=>e&&{...e,phase:`installing`});try{let e=await be();e.ok||To(e.error??d(`the_update_failed`))}catch(e){To(He(e))}};(0,C.useEffect)(()=>Oe(e=>Qi(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,C.useEffect)(()=>de(e=>Qi(t=>t&&{...t,changelog:e.text})),[]),(0,C.useEffect)(()=>{W?.phase!==`ready`||sa.current||(sa.current=!0,Do())},[W?.phase]);let Oo=async()=>{if(!m||!M)return;let e=M.name.trim()||`${M.accent.toUpperCase()} / ${M.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:M.accent,secondary:M.secondary}];oi(null),await $({themePresets:t})},ko=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},Ao=async()=>{let e=Rn.trim();if(e&&!D){Fn(!0),Ln(null);try{Mn(await bn(e,Bn)),zn(``)}catch{Ln(d(`could_not_add_the_tag`))}finally{Fn(!1)}}},jo=async(e,t)=>{Mn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await xn(e,t)||Ln(d(`could_not_change_the_tag_s_color`))},Mo=async e=>{if(D)return;Fn(!0),Ln(null);let t=await yn(e);Mn(await vn()),t||Ln(`"${e}" is still used by a folder whose index could not be updated.`),Fn(!1)},No=async()=>{let e=Nn;if(!e||D)return;let t=e.value.trim();t.length===0||t===e.name?Pn(null):(Fn(!0),Ln(null),await Sn(e.name,t)?(Mn(await vn()),Pn(null)):Ln(`Could not rename "${e.name}".`),Fn(!1))},Po=async e=>{let t=new Set(X.columns??ct().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Xe.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},Fo=async e=>{if(!m)return;let t=m.contextMenuHidden.includes(e)?m.contextMenuHidden.filter(t=>t!==e):[...m.contextMenuHidden,e];await $({contextMenuHidden:t})},Io=async()=>{if(Ze)return;let e=!qa;et(!0),zt(null);try{let t=await bt(e),n=t.registered&&t.pathMatches;Be(t),h(e=>e&&{...e,linksEnabled:n}),a(),n!==e&&zt(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{zt(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{et(!1)}},Lo=async e=>{if(!oe){se(!0);try{ae(await rt(e)),a()}finally{se(!1)}}},Ro=async()=>{if(sn||!m)return;let e=!Ka;fn(!0),Cn(null);try{let t=await lt(e);Zt(t);let n=Z?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:n}),a(),Z&&n!==e&&Cn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Cn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{fn(!1)}},zo=async()=>{if(!$t){rn(!0),x(null);try{let e=await mt();Yt(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),a(),t||x(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{x(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{rn(!1)}}},Bo=async()=>{if(!$t){rn(!0),x(null);try{let e=await ft();Yt(e),h(e=>e&&{...e,archiveHandler:!1}),a(),e.registered&&x(`The registration is still there. Try turning it off again.`)}catch{x(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{rn(!1)}}},Vo=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,C.useEffect)(()=>{qt().then(ya,()=>void 0)},[]);let Ho=Ft(m?.shortcuts),Uo=e=>e===Gn?Vt(m?.globalHotkey):Ho[e],Wo=(0,C.useMemo)(()=>{let e=new Map;for(let{id:t}of Kn)for(let n of t===Gn?Vt(m?.globalHotkey):Ho[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[Ho,m?.globalHotkey]),Go=e=>{let t=new Set;for(let n of Uo(e))for(let r of Wo.get(n)??[]){if(r===e)continue;let n=Kn.find(e=>e.id===r);n&&t.add(d(n.label))}return[...t]},Ko=(e,t)=>{$(e===Gn?{globalHotkey:t.length>0?Pt(t):null}:{shortcuts:{...m?.shortcuts,[e]:Pt(t)}})},qo=(e,t)=>{let n=[...Uo(e)];n.splice(t,1),Ko(e,n)};(0,C.useEffect)(()=>{if(!E)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Uo(E.action)];E.index>=0?t[E.index]=e:t.includes(e)||t.push(e),Tn(null),Dn(``),Ko(E.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){Tn(null),Dn(``);return}if(e(n.key)){E.action===`openInNewTab`?t(It(n)):Dn(It(n));return}let r=It(n);r&&t(r)},r=t=>{e(t.key)&&Dn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[E,m]);let Jo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},Yo=(e,t)=>{let n=t??ii[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};ai(t=>({...t,[e]:void 0})),$(i)},Xo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;pa(null),await $({sharePortMode:`custom`,sharePort:n}),await Qt(n,`custom`)},Zo=async e=>{let t=e===`custom`,n=t?m?.sharePort??b().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await Qt(n,t?`custom`:`random`)};(0,C.useEffect)(()=>{Ht().then(_a,()=>void 0)},[]);let Qo=async()=>{ma.length!==0&&(_a(await Ut(ma)),ha(``))},$o=async()=>{_a(await Ut(null))},es=async()=>{let e=await At([`.pfx`,`.p12`]);e&&(xa(e),Ca(``),Ta(null))},ts=async()=>{if(ba)try{ya(await Wt(ba,Sa.length>0?Sa:null)),xa(null),Ca(``),Ta(null)}catch(e){Ta(He(e))}},ns=async()=>{try{ya(await Gt()),Ta(null)}catch(e){Ta(He(e))}},rs=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;ja(!0),ka(null);try{let e=await wt(t);Da(e),ka(e.error),e.error||await $({startupMode:t})}finally{ja(!1)}},is=async e=>{await $({galleryRoots:e.length>0?e:null})},as=async()=>{let e=await Jt(),t=m?.galleryRoots??[];e&&!t.some(t=>ze(t,e))&&await is([...t,e])},os=async()=>{let e=me.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await Vo(e,ge),he(``))},ss=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return m?(0,w.jsxs)(dr,{children:[(0,w.jsxs)(fr,{ref:Ia,children:[(0,w.jsxs)(A,{ref:Q(`application`),children:[(0,w.jsx)(k,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>K({id:`application`,label:`application`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`version`)}),(0,w.jsx)(V,{children:t?`v${t.version}`:`—`})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`platform`)}),(0,w.jsx)(V,{children:t?.platform??`—`})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`language`)}),(0,w.jsx)(z,{children:d(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(lr,{disabled:!m,onChange:e=>void $({language:e}),options:[Zn,...f.length>0?f:[qn]],value:m?.language??qn})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`picker_window_size`)}),(0,w.jsx)(z,{children:d(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(mi,{inputMode:`numeric`,onBlur:e=>Yo(`width`,e.currentTarget.value),onChange:e=>ai(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ii.width??String(m?.pickerWindowWidth??b().pickerWindowWidth)}),(0,w.jsx)(V,{children:`×`}),(0,w.jsx)(mi,{inputMode:`numeric`,onBlur:e=>Yo(`height`,e.currentTarget.value),onChange:e=>ai(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ii.height??String(m?.pickerWindowHeight??b().pickerWindowHeight)})]})]}),Z&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`windows_properties`)}),(0,w.jsx)(z,{children:d(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(H,{$on:m?.systemPropertiesSheet??b().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:(0,w.jsx)(U,{})})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`web_server_port`)}),(0,w.jsx)(z,{children:d(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(nn,{disabled:!m,onChange:e=>void Zo(e),options:[{value:`random`,label:d(`random`)},{value:`custom`,label:d(`custom_port`)}],value:m?.sharePortMode??b().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`custom_port`)}),(0,w.jsx)(z,{children:d(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(mi,{inputMode:`numeric`,onBlur:e=>void Xo(e.currentTarget.value),onChange:e=>pa(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:fa??(m?.sharePort?String(m.sharePort):``)})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`link_paths`)}),(0,w.jsx)(z,{children:d(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(nn,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:d(`relative`)},{value:`absolute`,label:d(`absolute`)}],value:m?.linkPathMode??b().linkPathMode,width:160})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`open_yafm_links`)}),(0,w.jsx)(z,{children:d(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),v.registered&&!v.pathMatches&&(0,w.jsx)(B,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:v.registeredPath??`?`})}),tt&&(0,w.jsx)(B,{children:tt})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(pi,{$on:qa,children:d(qa?`active`:`off`)}),(0,w.jsx)(H,{$on:qa,disabled:Ze,onClick:()=>void Io(),title:d(qa?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,w.jsx)(U,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`use_as_the_default_file_manager`)}),(0,w.jsx)(z,{children:d(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Xt?.registered&&!Xt.pathMatches&&(0,w.jsx)(B,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Xt.registeredPath??`?`})}),T&&(0,w.jsx)(B,{children:T})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(pi,{$on:Ka,children:d(Ka?`active`:`off`)}),(0,w.jsx)(H,{$on:Ka,disabled:!m||sn,onClick:()=>void Ro(),title:d(Ka?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,w.jsx)(U,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`open_archives_with_this_app`)}),(0,w.jsx)(z,{children:d(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,w.jsx)(z,{children:d(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),Kt?.registered&&!Kt.pathMatches&&(0,w.jsx)(B,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Kt.registeredPath??`?`})}),on&&(0,w.jsx)(B,{children:on})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(pi,{$on:Wa,children:d(Wa?`active`:`off`)}),(0,w.jsxs)(G,{disabled:!m||$t||Wa,onClick:()=>void zo(),type:`button`,children:[(0,w.jsx)(ie,{size:13}),d(`register`)]}),t?.platform===`windows`&&(0,w.jsxs)(G,{onClick:()=>void Ce(`ms-settings:defaultapps`),type:`button`,children:[(0,w.jsx)(xe,{size:13}),d(`default_apps`)]}),(0,w.jsxs)(di,{disabled:!m||$t||!Ga,onClick:()=>void Bo(),type:`button`,children:[(0,w.jsx)(o,{size:13}),d(`unregister`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reopen_the_tabs_that_were_open`)}),(0,w.jsx)(z,{children:d(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,w.jsx)(H,{$on:m?.restoreTabs??b().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:(0,w.jsx)(U,{})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`share-access`),children:[(0,w.jsx)(k,{note:`share_access_note`,title:`share_access`,onReset:()=>K({id:`share-access`,label:`share_access`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`share_access_require_approval`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`share_access_note`)})]}),(0,w.jsx)(H,{$on:m?.shareAccessEnabled??b().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??b().shareAccessEnabled)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(F,{children:(0,w.jsx)(L,{children:d(`share_access_approval_minutes`)})}),(0,w.jsx)(I,{children:(0,w.jsx)(si,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??b().shareApprovalMinutes})})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(F,{children:(0,w.jsx)(L,{children:d(`share_access_denial_seconds`)})}),(0,w.jsx)(I,{children:(0,w.jsx)(si,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??b().shareDenialSeconds})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:(0,w.jsx)(L,{children:d(`password`)})}),(0,w.jsx)(z,{children:d(`share_access_password_note`)}),ga&&(0,w.jsx)(z,{children:d(`share_access_password_is_set`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(ci,{autoComplete:`new-password`,onChange:e=>ha(e.target.value),placeholder:d(`password`),type:`password`,value:ma}),(0,w.jsxs)(G,{disabled:ma.length===0,onClick:()=>void Qo(),type:`button`,children:[(0,w.jsx)(ne,{size:13}),d(`save`)]}),ga&&(0,w.jsxs)(di,{onClick:()=>void $o(),type:`button`,children:[(0,w.jsx)(o,{size:13}),d(`clear`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`share_access_https`)}),(0,w.jsx)(z,{children:d(`share_access_https_note`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(pi,{$on:m?.shareHttps??b().shareHttps,children:m?.shareHttps?d(`active`):d(`off`)}),(0,w.jsx)(H,{$on:m?.shareHttps??b().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??b().shareHttps)}),title:m?.shareHttps?d(`share_access_https_off`):d(`share_access_https_on`),type:`button`,children:(0,w.jsx)(U,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`share_access_certificate`)}),(0,w.jsx)(z,{children:va?`${va.subject} · ${d(`share_access_expires`)}: ${new Date(va.expiresAt).toLocaleString()}`:d(`share_access_certificate_self_signed`)}),va&&(0,w.jsx)(z,{children:va.selfSigned?d(`share_access_certificate_self_signed`):d(`share_access_certificate_imported`)}),wa&&(0,w.jsx)(B,{children:wa})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(_,{onClick:()=>void es(),type:`button`,children:d(`share_access_import_certificate`)}),(0,w.jsx)(_,{onClick:()=>void ns(),type:`button`,children:d(`share_access_reset_certificate`)})]})]}),ba&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`password`)}),(0,w.jsx)(z,{children:ba})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(ci,{autoComplete:`off`,onChange:e=>Ca(e.target.value),placeholder:d(`password`),type:`password`,value:Sa}),(0,w.jsx)(_,{onClick:()=>void ts(),type:`button`,children:d(`ok`)}),(0,w.jsx)(_,{onClick:()=>xa(null),type:`button`,children:d(`cancel`)})]})]}),(0,w.jsx)(P,{children:(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:(0,w.jsx)(L,{children:d(`devices`)})}),(0,w.jsx)(z,{children:d(`share_access_devices_note`)})]})}),(0,w.jsx)(rr,{approvalMinutes:m?.shareApprovalMinutes??b().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??b().shareDenialSeconds})]})]}),(0,w.jsxs)(A,{ref:Q(`startup`),children:[(0,w.jsx)(k,{note:Ma?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>K({id:`startup`,label:`startup`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`start_with_the_computer`)}),(0,w.jsx)(z,{children:d(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),Oa&&(0,w.jsx)(B,{children:Oa}),Ea&&!Ea.supported&&(0,w.jsx)(B,{children:d(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(nn,{disabled:!m||Aa||Ea!==null&&!Ea.supported,onChange:e=>void rs(e),options:[{value:`none`,label:d(`none`)},{value:`shortcut`,label:d(`shortcut`)},{value:`task`,label:d(`scheduled_task`)}],value:Ea?.mode??m?.startupMode??b().startupMode,width:170})})]}),Ma&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`start_hidden_in_the_tray`)}),(0,w.jsx)(z,{children:d(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(H,{$on:m?.startHidden??b().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:(0,w.jsx)(U,{})})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`fonts`),children:[(0,w.jsx)(k,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>K({id:`fonts`,label:`fonts`})}),(0,w.jsxs)(j,{children:[Ct.map(e=>(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(e.label)}),(0,w.jsx)(z,{children:d(`falls_back_to_font_until_another_family_is_chosen`,{font:d(e.fallback)})})]}),(0,w.jsx)(I,{children:(0,w.jsx)(kn,{defaultLabel:d(e.fallback),disabled:!m,fonts:ua,onChange:t=>void ss(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reset`)}),(0,w.jsx)(z,{children:d(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(G,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,w.jsx)(u,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`time`),children:[(0,w.jsx)(k,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>K({id:`time`,label:`time_format`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsxs)(_r,{children:[(0,w.jsx)(L,{children:d(`format`)}),(0,w.jsx)(z,{children:d(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,w.jsx)(Ri,{children:Yn.map(e=>(0,w.jsx)(zi,{$active:(m?.timeFormat??b().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:d(e.label)},e.id))}),(m?.timeFormat??b().timeFormat)===`custom`&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Bi,{"aria-label":d(`pattern`),onBlur:yo,onChange:e=>ri(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),yo()):e.key===`Escape`&&ri(null)},spellCheck:!1,value:ni??m?.timeFormatPattern??b().timeFormatPattern}),(0,w.jsx)(z,{children:d(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,w.jsxs)(Vi,{children:[(0,w.jsx)(`span`,{children:d(`preview`)}),(0,w.jsx)(`code`,{children:Je(Xn,m?.timeFormat,ni??m?.timeFormatPattern)})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`relative_times`)}),(0,w.jsx)(z,{children:d(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(pi,{$on:m?.relativeTime??b().relativeTime,children:m?.relativeTime??b().relativeTime?d(`active`):d(`off`)}),(0,w.jsx)(H,{$on:m?.relativeTime??b().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??b().relativeTime)}),title:d(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,w.jsx)(U,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`switch_to_the_full_time_after`)}),(0,w.jsx)(z,{children:d(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(wn,{disabled:!(m?.relativeTime??b().relativeTime),minutes:m?.relativeTimeWindowMinutes??b().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`updates`),children:[(0,w.jsx)(k,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`current_version`)}),(0,w.jsx)(V,{children:t?`v${t.version}`:`—`})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`latest_version`)}),(0,w.jsx)(V,{children:N?`v${N.latest}`:`—`})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:N?N.available?d(`version_version_is_available`,{version:N.latest}):d(`you_are_on_the_latest_version`):d(`not_checked_yet`)}),(0,w.jsx)(z,{children:N?.available?d(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):d(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,w.jsxs)(I,{children:[N?.available&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(G,{onClick:()=>void pe(),type:`button`,children:[(0,w.jsx)(Ee,{size:13}),d(`open_release_page`)]}),Z&&(0,w.jsxs)(G,{disabled:W!==null,onClick:()=>void wo(),type:`button`,children:[(0,w.jsx)(c,{size:13}),d(`download_and_install`)]})]}),(0,w.jsxs)(G,{disabled:gi||W!==null,onClick:()=>void Co(),type:`button`,children:[(0,w.jsx)(u,{size:13}),d(gi?`checking`:`check_for_updates`)]}),(0,w.jsxs)(G,{onClick:()=>void je(),type:`button`,children:[(0,w.jsx)(Ne,{size:13}),d(`open_log_folder`)]}),(0,w.jsxs)(G,{onClick:()=>void yt(),type:`button`,children:[(0,w.jsx)(Ne,{size:13}),d(`open_crash_dumps`)]})]})]}),vi&&(0,w.jsx)(P,{children:(0,w.jsx)(B,{children:vi})})]})]}),(0,w.jsxs)(A,{ref:Q(`colors`),children:[(0,w.jsx)(k,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>K({id:`colors`,label:`colors`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsxs)(_r,{children:[(0,w.jsx)(L,{children:d(`theme`)}),(0,w.jsx)(z,{children:d(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,w.jsx)(Ri,{children:Jn.map(e=>(0,w.jsx)(zi,{$active:(m?.themeMode??b().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:d(e.label)},e.id))})]}),(0,w.jsxs)(gr,{children:[(0,w.jsxs)(_r,{children:[(0,w.jsx)(L,{children:d(`presets`)}),(0,w.jsx)(z,{children:d(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,w.jsxs)(vr,{children:[hn.map(e=>(0,w.jsxs)(yr,{$on:bo.toLowerCase()===e.accent&&xo.toLowerCase()===e.secondary,onClick:()=>So(e.accent,e.secondary),title:`${d(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(br,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(xr,{}),(0,w.jsx)(Sr,{}),(0,w.jsx)(Cr,{style:{background:e.accent}}),(0,w.jsx)(wr,{style:{background:e.secondary}}),(0,w.jsx)(Tr,{})]}),(0,w.jsx)(Er,{children:d(e.name)})]},e.name)),Ba.map((e,t)=>(0,w.jsxs)(Dr,{children:[(0,w.jsxs)(yr,{$on:bo.toLowerCase()===e.accent.toLowerCase()&&xo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>So(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(br,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(xr,{}),(0,w.jsx)(Sr,{}),(0,w.jsx)(Cr,{style:{background:e.accent}}),(0,w.jsx)(wr,{style:{background:e.secondary}}),(0,w.jsx)(Tr,{})]}),(0,w.jsx)(Er,{children:e.name})]}),(0,w.jsx)(Or,{onClick:()=>void ko(t),title:d(`remove_preset`),type:`button`,children:(0,w.jsx)(o,{size:9})})]},`${e.name}-${t}`)),M?(0,w.jsxs)(Ar,{children:[(0,w.jsxs)(br,{$accent:M.accent,$secondary:M.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,w.jsx)(xr,{}),(0,w.jsx)(Sr,{}),(0,w.jsx)(Cr,{style:{background:M.accent}}),(0,w.jsx)(wr,{style:{background:M.secondary}}),(0,w.jsx)(Tr,{})]}),(0,w.jsx)(jr,{autoFocus:!0,maxLength:24,onChange:e=>oi({...M,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Oo()):e.key===`Escape`&&(e.preventDefault(),oi(null))},placeholder:d(`preset_name`),spellCheck:!1,value:M.name}),(0,w.jsxs)(_,{onClick:()=>void Oo(),type:`button`,children:[(0,w.jsx)(ne,{size:13}),d(`save`)]}),(0,w.jsxs)(_,{onClick:()=>oi(null),type:`button`,children:[(0,w.jsx)(o,{size:13}),d(`cancel`)]})]}):(0,w.jsxs)(kr,{disabled:!m,onClick:()=>oi({name:``,accent:bo,secondary:xo}),title:d(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,w.jsx)(e,{size:12}),d(`add_preset`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`accent_color`)}),(0,w.jsx)(z,{children:d(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(dn,{ariaLabel:d(`accent_color`),disabled:!m,variant:`well`,value:bo,onChange:e=>void $({accentColor:e})}),(0,w.jsx)(fi,{children:bo.toUpperCase()})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`secondary_color`)}),(0,w.jsx)(z,{children:d(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(dn,{ariaLabel:d(`secondary_color`),disabled:!m,variant:`well`,value:xo,onChange:e=>void $({secondaryColor:e})}),(0,w.jsx)(fi,{children:xo.toUpperCase()})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reset_colors`)}),(0,w.jsx)(z,{children:d(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(_,{disabled:!m,onClick:()=>{un(bo),un(xo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,w.jsx)(u,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`background`),children:[(0,w.jsx)(k,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>K({id:`background`,label:`background`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsxs)(_r,{children:[(0,w.jsx)(L,{children:d(`wallpaper`)}),(0,w.jsx)(z,{children:d(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,w.jsx)(Ei,{children:(0,w.jsx)(Di,{$active:!m?.backgroundSource,onClick:()=>no(null),title:d(`none`),type:`button`,children:(0,w.jsx)(ji,{children:d(`none`)})})}),(0,w.jsxs)(Ci,{children:[gn.map(e=>(0,w.jsxs)(wi,{children:[(0,w.jsx)(Ti,{children:d(e.name)}),(0,w.jsx)(Ei,{children:e.variants.map(t=>(0,w.jsx)(Di,{$active:m?.backgroundSource===t.id,onClick:()=>no(t.id),title:`${d(e.name)} · ${d(t.preset)}`,type:`button`,children:(0,w.jsx)(`img`,{alt:``,src:fe===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,w.jsxs)(wi,{children:[(0,w.jsx)(Ti,{children:d(`motion`)}),(0,w.jsx)(Ei,{children:mn.map(e=>(0,w.jsxs)(Di,{$active:m?.backgroundSource===e.id,onClick:()=>no(e.id),title:d(e.name),type:`button`,children:[(0,w.jsx)(`img`,{alt:``,src:e.poster}),(0,w.jsx)(ki,{children:(0,w.jsx)(ee,{size:11})})]},e.id))})]}),(0,w.jsxs)(wi,{children:[(0,w.jsx)(Ti,{children:d(`custom`)}),(0,w.jsxs)(Ei,{children:[(m?.backgroundCustom??[]).map(e=>(0,w.jsx)(cr,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>so(e),onSelect:()=>no(Re(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,w.jsxs)(Ai,{onClick:()=>void ao(We),type:`button`,children:[(0,w.jsx)(e,{size:12}),d(`image_2`)]}),(0,w.jsxs)(Ai,{onClick:()=>void ao([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,w.jsx)(e,{size:12}),d(`video`)]})]})]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`image_or_video_url`)}),(0,w.jsx)(z,{children:d(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(mi,{onChange:e=>Fa(e.target.value),onKeyDown:e=>{e.key===`Enter`&&oo()},placeholder:`https://…`,value:Pa}),(0,w.jsxs)(_,{disabled:!Re(Pa),onClick:()=>void oo(),type:`button`,children:[(0,w.jsx)(e,{size:13}),d(`add`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`blur`)}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Si,{$fill:cn(m?.backgroundBlur??b().backgroundBlur,0,40),max:40,min:0,onChange:e=>ro({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??b().backgroundBlur}),(0,w.jsxs)(V,{children:[m?.backgroundBlur??b().backgroundBlur,`px`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`saturation`)}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Si,{$fill:cn(m?.backgroundSaturation??b().backgroundSaturation,0,200),max:200,min:0,onChange:e=>ro({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??b().backgroundSaturation}),(0,w.jsxs)(V,{children:[m?.backgroundSaturation??b().backgroundSaturation,`%`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`brightness`)}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Si,{$fill:cn(m?.backgroundBrightness??b().backgroundBrightness,40,150),max:150,min:40,onChange:e=>ro({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??b().backgroundBrightness}),(0,w.jsxs)(V,{children:[m?.backgroundBrightness??b().backgroundBrightness,`%`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reset_the_look`)}),(0,w.jsx)(z,{children:d(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(_,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!$a(m.backgroundSource),onClick:io,type:`button`,children:[(0,w.jsx)(u,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`safety`),children:[(0,w.jsx)(k,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>K({id:`safety`,label:`safety`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsxs)(_r,{children:[(0,w.jsx)(L,{children:d(`protected_folders`)}),(0,w.jsx)(z,{children:d(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,w.jsx)(Mi,{children:(m?.protectedPaths??[]).map(e=>(0,w.jsxs)(Ni,{children:[(0,w.jsx)(Pi,{"aria-label":d(`protected_path`),onBlur:uo,onChange:t=>Qn({from:e,value:t.target.value}),onFocus:()=>Qn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),uo()):e.key===`Escape`&&Qn(null)},spellCheck:!1,value:(Wn?.from===e?Wn.value:e)??``}),(0,w.jsx)(ue,{onClick:()=>fo(e),title:d(`remove`),type:`button`,children:(0,w.jsx)(o,{size:10})})]},e))}),(0,w.jsxs)(Ii,{children:[(0,w.jsx)(Li,{"aria-label":d(`new_protected_rule`),onChange:e=>mr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),lo())},placeholder:`*.log`,spellCheck:!1,value:pr}),(0,w.jsxs)(_,{onClick:lo,type:`button`,children:[(0,w.jsx)(e,{size:13}),d(`add_the_rule`)]})]}),(0,w.jsxs)(Fi,{children:[(0,w.jsxs)(_,{onClick:()=>void po(),type:`button`,children:[(0,w.jsx)(u,{size:13}),d(`restore_defaults`)]}),(0,w.jsxs)(_,{onClick:()=>void co(),type:`button`,children:[(0,w.jsx)(Ne,{size:13}),d(`add_folder_2`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`confirmation_delay`)}),(0,w.jsx)(z,{children:d(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Si,{$fill:cn(m?.deleteDelaySeconds??b().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??b().deleteDelaySeconds}),(0,w.jsxs)(V,{children:[m?.deleteDelaySeconds??b().deleteDelaySeconds,`s`]})]})]})]})]}),(0,w.jsxs)(A,{ref:Q(`tags`),children:[(0,w.jsx)(k,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(dn,{ariaLabel:d(`color_of_the_new_tag`),value:Bn,onChange:Vn}),(0,w.jsx)(mi,{onChange:e=>zn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Ao())},placeholder:d(`new_tag`),spellCheck:!1,value:Rn})]}),(0,w.jsx)(z,{children:d(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(_,{disabled:D||Rn.trim().length===0,onClick:()=>void Ao(),type:`button`,children:[(0,w.jsx)(e,{size:13}),d(`add`)]})})]}),In&&(0,w.jsx)(P,{children:(0,w.jsx)(B,{children:In})}),jn.length===0&&(0,w.jsx)(P,{children:(0,w.jsx)(z,{children:d(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),jn.map(e=>(0,w.jsx)(P,{children:Nn?.name===e.name?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(dn,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:D,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void jo(e.name,t)}),(0,w.jsx)(ui,{autoFocus:!0,disabled:D,onChange:t=>Pn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),No()):e.key===`Escape`&&(e.preventDefault(),Pn(null))},value:Nn.value})]}),(0,w.jsx)(z,{children:d(`press_enter_to_save_escape_to_cancel`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsxs)(_,{disabled:D,onClick:()=>void No(),type:`button`,children:[(0,w.jsx)(ne,{size:13}),d(`save`)]}),(0,w.jsxs)(_,{disabled:D,onClick:()=>Pn(null),type:`button`,children:[(0,w.jsx)(o,{size:13}),d(`cancel`)]})]})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(dn,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:D,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void jo(e.name,t)}),(0,w.jsx)(L,{children:e.name})]}),(0,w.jsx)(z,{children:Ue(d,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsxs)(_,{disabled:D,onClick:()=>Pn({name:e.name,value:e.name}),type:`button`,children:[(0,w.jsx)(r,{size:13}),d(`edit`)]}),(0,w.jsxs)(di,{disabled:D,onClick:()=>void Mo(e.name),type:`button`,children:[(0,w.jsx)(ce,{size:13}),d(`remove`)]})]})]})},e.name))]})]}),(0,w.jsxs)(A,{ref:Q(`files-view`),children:[(0,w.jsx)(k,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>K({id:`files-view`,label:`files_view`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`default_view`)}),(0,w.jsx)(z,{children:d(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(bi,{children:[(0,w.jsx)(xi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:d(`list`)}),(0,w.jsx)(xi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:d(`grid`)})]})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`list_icon_size`)}),(0,w.jsx)(z,{children:d(`the_icon_in_the_list_rows`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Si,{$fill:cn(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,w.jsxs)(V,{children:[X.iconSize,`px`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`grid_size`)}),(0,w.jsx)(z,{children:d(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Si,{$fill:cn(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,w.jsxs)(V,{children:[X.gridSize,`px`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`selection_checkboxes`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,w.jsx)(H,{$on:m?.showCheckboxes??b().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??b().showCheckboxes)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`open_with_a_single_click`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,w.jsx)(H,{$on:m?.openOnSingleClick??b().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??b().openOnSingleClick)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`open_the_file_tray_while_dragging`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,w.jsx)(H,{$on:m?.trayAutoShow??b().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??b().trayAutoShow)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`confirm_before_deleting`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,w.jsx)(H,{$on:m?.confirmDelete??b().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??b().confirmDelete)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`automatic_rename_suffix`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(nn,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??b().conflictNameStyle,width:160})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`default_conflict_handling`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(nn,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:d(`no_action_selected`)},{value:`overwrite`,label:d(`overwrite`)},{value:`rename`,label:d(`rename`)},{value:`skip`,label:d(`skip`)}],value:m?.conflictDefaultAction??b().conflictDefaultAction,width:160})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`remember_the_last_conflict_choice`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(H,{$on:m?.conflictRememberChoice??b().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??b().conflictRememberChoice)}),type:`button`,children:(0,w.jsx)(U,{})})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`play_audio_in_video_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,w.jsx)(H,{$on:m?.previewVideoAudio??b().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??b().previewVideoAudio)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`autoplay_video_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(H,{$on:m?.previewVideoAutoplay??b().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??b().previewVideoAutoplay)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`autoplay_audio_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(H,{$on:m?.previewAudioAutoplay??b().previewAudioAutoplay,disabled:!m,onClick:()=>void $({previewAudioAutoplay:!(m?.previewAudioAutoplay??b().previewAudioAutoplay)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`preview_panel_under_the_list`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,w.jsx)(H,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsx)(P,{children:(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`columns`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,w.jsx)(P,{children:(0,w.jsxs)(Hi,{children:[Xe.map(e=>(0,w.jsxs)(Ui,{children:[(0,w.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Po(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:d(e.label)})]},e.id)),(0,w.jsxs)(Ui,{children:[(0,w.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Po(`linkTarget`),type:`checkbox`}),(0,w.jsx)(`span`,{children:d(`link_target_after_the_name`)})]})]})}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`extract_nested_archives`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,w.jsx)(H,{$on:m?.extractNestedArchives??b().extractNestedArchives,disabled:!m,onClick:()=>void $({extractNestedArchives:!(m?.extractNestedArchives??b().extractNestedArchives)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`delete_nested_archives`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,w.jsx)(H,{$on:m?.deleteNestedArchives??b().deleteNestedArchives,disabled:!m||!(m?.extractNestedArchives??b().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(m?.deleteNestedArchives??b().deleteNestedArchives)}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`free_the_archive_s_space_while_extracting`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(z,{children:d(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,w.jsx)(H,{$on:m?.extractInPlace??b().extractInPlace,disabled:!m,onClick:()=>void $({extractInPlace:!(m?.extractInPlace??b().extractInPlace)}),type:`button`,children:(0,w.jsx)(U,{})})]})]}),(0,w.jsxs)($i,{children:[d(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,w.jsx)(S,{}),` `,d(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,w.jsxs)(A,{ref:Q(`context-menu`),children:[(0,w.jsx)(k,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>K({id:`context-menu`,label:`context_menu`})}),(0,w.jsxs)(j,{children:[Nt.map(e=>{let t=Ha.filter(t=>t.scope===e.id);return t.length===0?null:(0,w.jsx)(P,{children:(0,w.jsxs)(ea,{children:[(0,w.jsx)(ta,{children:d(e.label)}),(0,w.jsx)(Hi,{children:t.map(e=>(0,w.jsxs)(Ui,{children:[(0,w.jsx)(`input`,{checked:!Va.has(e.id),disabled:!m,onChange:()=>void Fo(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:d(Bt(e,Z))})]},e.id))})]})},e.id)}),(0,w.jsx)(P,{children:(0,w.jsxs)(ea,{children:[(0,w.jsx)(ta,{children:d(`preview`)}),(0,w.jsx)(na,{children:Ua.map(e=>(0,w.jsxs)(ra,{children:[(0,w.jsx)(ia,{children:e.icon}),(0,w.jsx)(aa,{children:d(Bt(e,Z))}),e.submenu&&(0,w.jsx)(i,{size:12})]},e.id))})]})})]})]}),(0,w.jsxs)(A,{ref:Q(`shortcuts`),children:[(0,w.jsx)(k,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>K({id:`shortcuts`,label:`shortcuts`})}),(0,w.jsxs)(j,{children:[Kn.map(({id:t,label:n,note:r})=>{let i=Uo(t),a=E?.action===t,s=Go(t);return(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(n)}),(0,w.jsx)(z,{children:d(r)}),s.length>0&&(0,w.jsx)(Xi,{children:d(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:s.join(`, `)})})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(Wi,{children:[i.map((e,n)=>(0,w.jsxs)(Gi,{$conflict:(Wo.get(e)?.length??0)>1,$listening:a&&E.index===n,children:[(0,w.jsx)(Ki,{onClick:()=>Tn({action:t,index:n}),title:d(`click_to_record_this_shortcut_again`),type:`button`,children:a&&E.index===n?En.length>0?`${jt(En)} + …`:d(`press_a_key`):jt(e)}),(0,w.jsx)(qi,{onClick:()=>qo(t,n),title:d(`remove`),type:`button`,children:(0,w.jsx)(o,{size:9})})]},e+`-`+n)),i.length===0&&(0,w.jsx)(Ji,{children:d(`none`)}),(0,w.jsx)(Yi,{$listening:a&&E.index<0,onClick:()=>Tn({action:t,index:-1}),title:d(`add`),type:`button`,children:a&&E.index<0?En.length>0?`${jt(En)} + …`:d(`press_a_key`):(0,w.jsx)(e,{size:11})})]})})]},t)}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reset`)}),(0,w.jsx)(z,{children:d(`back_to_the_default_combination_for_every_action`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(G,{onClick:()=>void $({shortcuts:Lt(Rt()),globalHotkey:null}),type:`button`,children:[(0,w.jsx)(u,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`memory`),children:[(0,w.jsx)(k,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(Qr,{children:[(0,w.jsxs)($r,{children:[(0,w.jsx)(L,{children:d(`process_memory`)}),(0,w.jsx)(V,{children:g?`${y(g.private)} · ${Rr(g.private,g.available)}`:`—`})]}),(0,w.jsx)(tn,{duration:220,floor:2,height:6,radius:3,ratio:g?g.private/Math.max(g.available,1):0,tone:Ye(g?g.private/Math.max(g.available,1):0)}),(0,w.jsx)(z,{children:g?d(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:y(g.available),resident:y(g.workingSet)}):d(`reading_the_current_usage`)})]}),(0,w.jsxs)(Qr,{children:[(0,w.jsxs)($r,{children:[(0,w.jsx)(L,{children:d(`managed_heap`)}),(0,w.jsx)(V,{children:g?`${y(g.managed)} · ${Rr(g.managed,g.private)}`:`—`})]}),(0,w.jsx)(tn,{duration:220,floor:2,height:6,radius:3,ratio:g?g.managed/Math.max(g.private,1):0,tone:`var(--accent-secondary)`}),(0,w.jsx)(z,{children:d(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,w.jsxs)(Qr,{children:[(0,w.jsxs)($r,{children:[(0,w.jsx)(L,{children:d(`native_and_runtime`)}),(0,w.jsx)(V,{children:g?`${y(Math.max(0,g.private-g.managed))} · ${Rr(Math.max(0,g.private-g.managed),g.private)}`:`—`})]}),(0,w.jsx)(tn,{duration:220,floor:2,height:6,radius:3,ratio:g?Math.max(0,g.private-g.managed)/Math.max(g.private,1):0,tone:`var(--accent-primary)`}),(0,w.jsx)(z,{children:d(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`free_memory`)}),(0,w.jsx)(z,{children:d(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(G,{onClick:()=>void gt().then(ke),type:`button`,children:[(0,w.jsx)(Le,{size:13}),d(`trim_now`)]})})]}),Z&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`release_webview_memory`)}),(0,w.jsx)(z,{children:d(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(G,{disabled:Pe,onClick:()=>{Ie(!0),vt().finally(()=>Ie(!1))},type:`button`,children:[(0,w.jsx)(Le,{size:13}),d(`release_now`)]})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reduce_usage_in_background`)}),(0,w.jsx)(z,{children:d(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(H,{$on:m?.reduceUsageInBackground??b().reduceUsageInBackground,disabled:!m,onClick:()=>void $({reduceUsageInBackground:!(m?.reduceUsageInBackground??b().reduceUsageInBackground)}),type:`button`,children:(0,w.jsx)(U,{})})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`automatic_trim`)}),(0,w.jsx)(z,{children:d(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(H,{$on:m?.memoryAutoTrim??b().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??b().memoryAutoTrim)}),type:`button`,children:(0,w.jsx)(U,{})})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`heap_threshold_mb`)}),(0,w.jsx)(z,{children:d(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(si,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??b().memoryTrimThresholdMb})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`check_every_seconds`)}),(0,w.jsx)(z,{children:d(`seconds_between_background_memory_checks`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(si,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??b().memoryTrimIntervalSeconds})})]}),Ma&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`trim_when_hidden_to_the_tray`)}),(0,w.jsx)(z,{children:d(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(H,{$on:m?.memoryTrimOnTray??b().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??b().memoryTrimOnTray)}),type:`button`,children:(0,w.jsx)(U,{})})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`overview`),children:[(0,w.jsx)(k,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>K({id:`overview`,label:`overview`})}),(0,w.jsx)(j,{children:(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`recent_items`)}),(0,w.jsx)(z,{children:d(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(mi,{max:50,min:0,onChange:e=>void Jo(Number(e.target.value)),type:`number`,value:m?.recentLimit??b().recentLimit})})]})})]}),(0,w.jsxs)(A,{ref:Q(`gallery`),children:[(0,w.jsx)(k,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>K({id:`gallery`,label:`gallery`})}),(0,w.jsxs)(j,{children:[(m?.galleryRoots??[]).map(e=>(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:Ve(e)}),(0,w.jsx)(z,{children:e})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Zi,{onClick:()=>void is((m?.galleryRoots??[]).filter(t=>t!==e)),title:d(`stop_scanning_this_folder`),type:`button`,children:(0,w.jsx)(o,{size:12})})})]},e)),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`scan_folders`)}),(0,w.jsx)(z,{children:(m?.galleryRoots??[]).length===0?d(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):d(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(G,{onClick:()=>void as(),type:`button`,children:[(0,w.jsx)(Ne,{size:13}),d(`choose_folder`)]})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`icons`),children:[(0,w.jsx)(k,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>K({id:`icons`,label:`icons`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`use_system_file_icons`)}),(0,w.jsx)(z,{children:d(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,w.jsx)(H,{$on:m?.systemIcons??b().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:(0,w.jsx)(U,{})})]}),Z&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`use_custom_folder_icons`)}),(0,w.jsx)(z,{children:d(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,w.jsx)(H,{$on:m?.customFolderIcons??b().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:(0,w.jsx)(U,{})})]})]})]}),(0,w.jsxs)(A,{ref:Q(`extension-icons`),children:[(0,w.jsx)(k,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>K({id:`extension-icons`,label:`icons_by_extension`})}),(0,w.jsxs)(j,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:e}),(0,w.jsx)(z,{children:or(d,t)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(sr,{source:t}),(0,w.jsx)(Zi,{onClick:()=>void Vo(e,null),title:d(`remove_this_rule`),type:`button`,children:(0,w.jsx)(o,{size:12})})]})]},e)),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`add_a_rule`)}),(0,w.jsx)(z,{children:d(`extension_and_the_icon_to_draw_for_it`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(mi,{onChange:e=>he(e.target.value),placeholder:`.psd`,spellCheck:!1,value:me}),(0,w.jsxs)(yi,{children:[(0,w.jsx)(Zi,{onClick:()=>we(e=>!e),title:d(`choose_the_icon`),type:`button`,children:(0,w.jsx)(sr,{source:ge})}),ye&&(0,w.jsx)(ln,{allowDefault:!1,onClose:()=>we(!1),onPick:e=>{_e(e??`file`),we(!1)},value:ge})]}),(0,w.jsx)(Zi,{onClick:()=>void os(),title:d(`add_the_rule`),type:`button`,children:(0,w.jsx)(e,{size:13})})]})]})]})]}),(0,w.jsxs)(A,{ref:Q(`folder-index`),children:[(0,w.jsx)(k,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>K({id:`folder-index`,label:`folder_index`})}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,w.jsx)(z,{children:d(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,w.jsx)(H,{$on:m?.writeDirectoryIndex??b().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:(0,w.jsx)(U,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`folder_size_lifetime`)}),(0,w.jsx)(z,{children:d(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(mi,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??b().directoryIndexSizeDays})})]}),(0,w.jsxs)(gr,{children:[(0,w.jsxs)(_r,{children:[(0,w.jsx)(L,{children:d(`directory_index_blacklist`)}),(0,w.jsx)(z,{children:d(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,w.jsx)(Mi,{children:(m?.directoryIndexBlacklist??[]).map(e=>(0,w.jsxs)(Ni,{children:[(0,w.jsx)(Pi,{"aria-label":d(`directory_index_blacklist_rule`),onBlur:mo,onChange:t=>ur({from:e,value:t.target.value}),onFocus:()=>ur({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),mo()):e.key===`Escape`&&ur(null)},spellCheck:!1,value:(nr?.from===e?nr.value:e)??``}),(0,w.jsx)(ue,{onClick:()=>_o(e),title:d(`remove`),type:`button`,children:(0,w.jsx)(o,{size:10})})]},e))}),(0,w.jsxs)(Ii,{children:[(0,w.jsx)(Li,{"aria-label":d(`directory_index_blacklist_rule`),onChange:e=>ti(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ho())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:ei}),(0,w.jsxs)(_,{onClick:ho,type:`button`,children:[(0,w.jsx)(e,{size:13}),d(`add_the_rule`)]})]}),(0,w.jsxs)(Fi,{children:[(0,w.jsxs)(_,{onClick:vo,type:`button`,children:[(0,w.jsx)(u,{size:13}),d(`restore_defaults`)]}),(0,w.jsxs)(_,{onClick:()=>void go(),type:`button`,children:[(0,w.jsx)(Ne,{size:13}),d(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??b().writeDirectoryIndex)&&(0,w.jsx)(en,{lineHeight:1.6,padding:`9px 11px`,size:11,children:ar(d,t?.platform)})]}),(0,w.jsxs)(A,{ref:Q(`files`),children:[(0,w.jsx)(k,{note:`what_the_listings_include`,title:`files`}),(0,w.jsxs)(j,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`show_hidden_files`)}),(0,w.jsxs)(z,{children:[d(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),p?.overridden&&(0,w.jsx)(li,{disabled:oe,onClick:()=>void Lo(null),type:`button`,children:d(`follow_system`)})]})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(pi,{$on:p?.showHidden??!1,children:p?.overridden?ir(d,p.showHidden):d(`follow_system`)}),(0,w.jsx)(H,{$on:p?.showHidden??!1,disabled:!p||oe,onClick:()=>void Lo(!(p?.showHidden??!1)),title:d(`show_hidden_files`),type:`button`,children:(0,w.jsx)(U,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`treat_dotfiles_as_hidden`)}),(0,w.jsx)(z,{children:d(`hide_files_and_folders_whose_names_start_with_a_dot`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(H,{$on:m?.hideDotfiles??b().hideDotfiles,disabled:!m,onClick:()=>void $({hideDotfiles:!(m?.hideDotfiles??b().hideDotfiles)}),title:d(`treat_dotfiles_as_hidden`),type:`button`,children:(0,w.jsx)(U,{})})})]}),Z&&(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`protected_operating_system_files`)}),(0,w.jsx)(V,{children:ir(d,p?.showSystem)})]})]}),Z&&(0,w.jsx)($i,{children:d(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,w.jsxs)(Mr,{onClick:()=>An(!0),type:`button`,children:[(0,w.jsx)(Ee,{size:13}),d(`open_source_attribution`)]})]}),(0,w.jsxs)(Nr,{"aria-label":d(`settings_sections`),onWheel:Za,ref:Ra,children:[(0,w.jsx)(Pr,{children:d(`sections`)}),(0,w.jsx)(Fr,{children:O.map(({id:e,label:t})=>(0,w.jsxs)(Ir,{$active:ca===e,"data-section":e,onClick:()=>Ya(e),type:`button`,children:[(0,w.jsx)(hr,{children:er[t]}),(0,w.jsx)(`span`,{children:d(t)})]},e))}),(0,w.jsx)(Lr,{children:d(`changes_are_saved_as_you_make_them`)})]}),On&&(0,w.jsx)(C.Suspense,{fallback:null,children:(0,w.jsx)(Hn,{onClose:()=>An(!1)})}),oa&&(0,w.jsx)(pt,{confirmLabel:d(`restore_defaults`),message:d(`restore_section_to_its_defaults`,{section:d(oa.label)}),onCancel:()=>K(null),onConfirm:()=>{let e=oa;K(null),Qa(e.id)},open:!0,title:d(`restore_defaults`)}),W&&(0,_n.createPortal)((0,w.jsx)(Vr,{children:(0,w.jsxs)(Hr,{"aria-modal":`true`,role:`dialog`,children:[(0,w.jsxs)(Ur,{children:[(0,w.jsx)(`h2`,{children:d(`software_update`)}),(0,w.jsx)(`p`,{children:N?.latest?d(`version_version`,{version:N.latest}):d(`preparing_the_update`)})]}),(0,w.jsx)(Wr,{children:d(`changelog`)}),W.changelog?(0,w.jsx)(Gr,{onClick:qr,children:(0,w.jsx)(l,{source:W.changelog})}):(0,w.jsx)(Kr,{children:W.phase===`changelog`?d(`loading_the_changelog`):d(`the_changelog_could_not_be_loaded`)}),(0,w.jsxs)(Jr,{children:[(0,w.jsx)(`span`,{children:zr(W,d)}),(0,w.jsx)(`span`,{children:Br(W)})]}),(0,w.jsx)(Yr,{children:(0,w.jsx)(Xr,{$percent:Math.max(0,Math.min(100,W.percent))})}),W.error&&(0,w.jsx)(B,{children:W.error}),(0,w.jsxs)(Zr,{children:[(W.phase===`changelog`||W.phase===`downloading`)&&(0,w.jsxs)(G,{onClick:()=>void Eo(),type:`button`,children:[(0,w.jsx)(o,{size:13}),d(`cancel`)]}),W.phase===`ready`&&(0,w.jsxs)(G,{onClick:()=>void Do(),type:`button`,children:[(0,w.jsx)(Se,{size:13}),d(`install_update`)]}),W.phase===`installing`&&(0,w.jsxs)(G,{disabled:!0,type:`button`,children:[(0,w.jsx)(u,{size:13}),d(`installing`)]}),(W.phase===`ready`||W.phase===`error`||W.phase===`cancelled`||W.phase===`installing`)&&(0,w.jsxs)(G,{onClick:()=>Qi(null),type:`button`,children:[(0,w.jsx)(o,{size:13}),d(`close`)]})]})]})}),document.body)]}):null}function rr({approvalMinutes:e,denialSeconds:t}){let n=ve(),[r,i]=(0,C.useState)([]),[a,o]=(0,C.useState)(!1),[s,c]=(0,C.useState)(()=>Date.now());(0,C.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||c(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,C.useEffect)(()=>{let e=()=>void Yt().then(i,()=>i([]));if(e(),v.available)return v.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,C.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&Yt().then(i,()=>void 0)},[s,r]);let l=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},ee=async(e,t,n)=>{o(!0);try{i(await Zt(e,t,n))}finally{o(!1)}},te=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await Xt())}finally{o(!1)}}},u=async e=>{o(!0);try{i(await Kt(e))}finally{o(!1)}},d=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),f=r.filter(e=>e.state===`allowed`||e.state===`denied`),ne=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,w.jsxs)(ei,{children:[f.length>0&&(0,w.jsxs)(ni,{children:[(0,w.jsxs)(N,{children:[n(`devices`),` · `,f.length]}),(0,w.jsx)(ai,{disabled:a,onClick:()=>void te(),title:n(`share_access_clear_devices`),type:`button`,children:(0,w.jsx)(ce,{size:13})})]}),f.length===0&&(0,w.jsx)(ti,{children:n(`share_access_no_devices`)}),f.map(r=>(0,w.jsxs)(ri,{children:[(0,w.jsxs)(M,{children:[(0,w.jsx)(oi,{children:r.name||r.address||r.id}),(0,w.jsxs)(N,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,w.jsxs)(N,{title:ne(r),children:[d(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:l(r.expiresAt)})]})]}),(0,w.jsxs)(ii,{children:[(0,w.jsx)(nn,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);ee(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,w.jsx)(ai,{disabled:a,onClick:()=>void u(r.id),title:n(`remove`),type:`button`,children:(0,w.jsx)(ce,{size:13})})]})]},r.id))]})}function ir(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function ar(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function or(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function sr({source:e}){let t=tt(e.startsWith(`file:`)?e.slice(5):null);return(0,w.jsx)(Qi,{children:t?(0,w.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,w.jsx)(zt,{name:e,size:16})})}function cr({path:e,active:t,onSelect:n,onRemove:r}){let i=ve(),a=Re(e),s=et(a?null:e),c=a?e:s,l=Be(e.split(/[?#]/)[0]);return(0,w.jsxs)(Oi,{children:[(0,w.jsxs)(Di,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,w.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,w.jsx)(`img`,{alt:``,src:c})),l&&(0,w.jsx)(ki,{children:(0,w.jsx)(ee,{size:11})})]}),(0,w.jsx)(W,{onClick:r,title:i(`remove`),type:`button`,children:(0,w.jsx)(o,{size:9})})]})}function lr({value:e,options:t,onChange:n,disabled:r}){let a=ve(),[o,s]=(0,C.useState)(null),c=(0,C.useRef)(null);return(0,C.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(hi,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,w.jsx)(`span`,{children:ur(a,e)}),(0,w.jsx)(gi,{children:(0,w.jsx)(i,{size:11})})]}),o&&(0,_n.createPortal)((0,w.jsx)(_i,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,w.jsxs)(vi,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),s(null)},role:`option`,type:`button`,children:[(0,w.jsx)(`span`,{children:ur(a,t)}),t===e&&(0,w.jsx)(ne,{size:11})]},t))}),document.body)]})}function ur(e,t){return t===Zn?e(`system_default`):Qn[t]??t}function k({title:e,note:t,global:n=!1,onReset:r}){let i=ve();return(0,w.jsxs)(pr,{children:[(0,w.jsxs)(`h2`,{children:[(0,w.jsx)(hr,{children:er[e]}),i(e),n&&(0,w.jsx)(S,{})]}),t&&(0,w.jsx)(`p`,{children:i(t)}),r&&(0,w.jsx)(mr,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,w.jsx)(u,{size:12})})]})}var dr=t.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,fr=t.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,A=t.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,pr=t.header`
    display: flex;
    flex-direction: column;
    gap: 2px;
    position: relative;
    padding-right: 36px;

    h2 {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        font-weight: 600;
        color: var(--text-primary);
    }

    h2::before {
        content: "";
        width: 3px;
        height: 13px;
        flex-shrink: 0;
        border-radius: 2px;
        background: var(--accent-gradient);
    }

    p {
        padding-left: 32px;
        font-size: 10.5px;
        color: var(--text-muted);
    }
`,mr=t.button`
    position: absolute;
    top: 0;
    right: 0;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    opacity: 0.7;

    &:hover {
        background: rgba(var(--accent-rgb), 0.12);
        color: var(--text-primary);
        opacity: 1;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,hr=t.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,j=t.div`
    display: flex;
    flex-direction: column;
    ${fe}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,gr=t.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,_r=t.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,vr=t.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,yr=t.button`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    padding: 6px;
    border: 1px solid ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-md);
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.12)`:`var(--bg-input)`};
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    text-align: left;
    cursor: pointer;
    transition: border-color 130ms ease, background 130ms ease, color 130ms ease, transform 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
        transform: translateY(-1px);
    }

    &:active {
        transform: translateY(0);
    }
`,br=t.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,xr=t.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,Sr=t.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,Cr=t.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,wr=t.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,Tr=t.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,Er=t.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dr=t.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,Or=t(ue)`
    width: 24px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: var(--bg-input);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,kr=t.button`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text-muted);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }

    &:disabled {
        opacity: 0.55;
        cursor: default;
    }
`,Ar=t.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,jr=t(x)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,Mr=t.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    align-self: flex-start;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text-muted);
    font: inherit;
    font-size: 11px;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 3px;

    &:hover {
        color: var(--text-secondary);
    }
`,Nr=t.nav`
    display: flex;
    flex-direction: column;
    align-self: stretch;
    flex-shrink: 0;
    width: 172px;
    min-height: 0;
    max-height: 100%;
    overflow: hidden;
    padding: 6px 0 12px;
    scrollbar-width: none;
`,Pr=t.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${$t}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Fr=t.div`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2px;

    &::before {
        content: "";
        position: absolute;
        top: 12px;
        bottom: 12px;
        left: 5px;
        width: 1px;
        background: var(--border-color);
    }
`,Ir=t.button`
    position: relative;
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 6px 6px 17px;
    border: 0;
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.10)`:`transparent`};
    color: ${({$active:e})=>e?`var(--accent-primary)`:`var(--text-muted)`};
    font: inherit;
    font-size: 10.5px;
    text-align: left;
    white-space: nowrap;
    cursor: pointer;
    transition: color 120ms ease, background 120ms ease;

    &::before {
        content: "";
        position: absolute;
        left: 2px;
        top: 50%;
        width: 7px;
        height: 7px;
        border: 1px solid var(--border-color-hover);
        border-radius: 50%;
        background: var(--bg-secondary);
        transform: translateY(-50%);
        transition: background 120ms ease, border-color 120ms ease, box-shadow 120ms ease;
    }

    ${({$active:e})=>e&&Ie`
        &::before {
            border-color: var(--accent-primary);
            background: var(--accent-primary);
            box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.16);
        }
    `}
    &:hover {
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,Lr=t.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Rr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function zr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function Br(e){return e.total>0?`${y(e.downloaded)} / ${y(e.total)}`:e.downloaded>0?y(e.downloaded):``}var Vr=t.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Hr=t.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: min(560px, 100%);
    max-height: min(620px, 100%);
    padding: 18px 20px 16px;
    overflow: auto;
    border: 1px solid var(--border-color);
    border-radius: 14px;
    background: var(--bg-secondary);
    box-shadow: var(--shadow-dialog);
`,Ur=t.div`
    display: flex;
    flex-direction: column;
    gap: 2px;

    h2 {
        margin: 0;
        font-size: 15px;
        font-weight: 600;
        color: var(--text-primary);
    }

    p {
        margin: 0;
        font-family: var(--font-mono);
        font-size: 11px;
        color: var(--text-muted);
    }
`,Wr=t.span`
    margin-top: 4px;
    ${$t}
`,Gr=t.div`
    max-height: 260px;
    overflow: auto;
    font-size: 12px;
    line-height: 1.55;
    color: var(--text-secondary);

    > :first-child {
        margin-top: 0;
    }

    h1,
    h2,
    h3 {
        margin: 10px 0 4px;
        font-family: var(--font-title), var(--font-cjk);
        font-size: 12px;
        color: var(--text-primary);
    }

    p {
        margin: 4px 0;
    }

    ul,
    ol {
        margin: 4px 0;
        padding-left: 18px;
    }

    li {
        margin: 2px 0;
    }

    a {
        color: var(--accent-primary);
        text-decoration: none;

        &:hover {
            text-decoration: underline;
        }
    }

    code {
        padding: 1px 4px;
        border-radius: 4px;
        background: rgba(var(--accent-rgb), 0.14);
        font-family: var(--font-mono);
        font-size: 11px;
    }

    pre {
        margin: 6px 0;
        padding: 8px 10px;
        border-radius: var(--radius-sm);
        background: var(--bg-input);
        overflow: auto;

        code {
            padding: 0;
            background: none;
        }
    }

    blockquote {
        margin: 6px 0;
        padding-left: 10px;
        border-left: 2px solid var(--border-color-hover);
        color: var(--text-muted);
    }

    hr {
        margin: 8px 0;
        border: 0;
        border-top: 1px solid var(--border-color);
    }
`,Kr=t.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function qr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),Ce(t.href))}var Jr=t.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Yr=t.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Xr=t.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Zr=t.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Qr=t.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,$r=t.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,ei=t.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,ti=t.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,ni=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,ri=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ii=t.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,ai=t(ue)`
    width: 30px;
    height: 30px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,M=t.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,oi=t.span`
    color: var(--text-primary);
    font-size: 12px;
`,N=t.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,si=t(x)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,ci=t(x)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,P=t.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,F=t.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,I=t.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,L=t.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,R=t.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,z=t.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,B=t.span`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 2px 0;
    font-size: 11px;
    color: var(--danger);

    &::before {
        content: "";
        width: 5px;
        height: 5px;
        flex-shrink: 0;
        border-radius: 50%;
        background: currentColor;
    }
`,V=t.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,li=t.button`
    margin-left: 6px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--accent-primary);
    font: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
    cursor: pointer;

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,ui=t(x)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,di=t(_)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,fi=t.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,pi=t.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,H=t.button`
    position: relative;
    width: 38px;
    height: 21px;
    flex-shrink: 0;
    border: 1px solid ${({$on:e})=>e?`transparent`:`var(--border-color)`};
    border-radius: 999px;
    background: ${({$on:e})=>e?`var(--accent-gradient)`:`rgba(148, 163, 184, 0.22)`};
    cursor: pointer;
    transition: background 140ms ease, border-color 140ms ease;

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 2px;
    }

    span {
        transform: translateX(${({$on:e})=>e?`17px`:`0`});
    }
`,U=t.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,mi=t(x)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,hi=t.button`
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-width: 150px;
    padding: 6px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }

    &:disabled {
        opacity: 0.55;
        cursor: default;
    }
`,gi=t.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,_i=t.div`
    position: fixed;
    z-index: 2600;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 4px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
`,vi=t.button`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 6px 9px;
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
        outline-offset: -1px;
    }
`,yi=t.span`
    position: relative;
    display: inline-flex;
`,bi=t.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,xi=t.button`
    padding: 5px 14px;
    border: 1px solid ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.55)`:`transparent`};
    border-radius: var(--radius-sm);
    background: ${({$on:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: ${({$on:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    font-weight: ${({$on:e})=>e?600:500};
    cursor: pointer;
    transition: background 130ms ease, border-color 130ms ease, color 130ms ease;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Si=t(on)`
    width: 150px;
`,Ci=t.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,wi=t.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Ti=t.span`
    ${$t}
    letter-spacing: 0.1em;
`,Ei=t.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Di=t.button`
    position: relative;
    width: 102px;
    height: 58px;
    padding: 0;
    overflow: hidden;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: var(--bg-primary);
    box-shadow: ${({$active:e})=>e?`0 0 0 2px rgba(var(--accent-rgb), 0.28)`:`none`};
    cursor: pointer;

    img,
    video {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    &:hover {
        border-color: var(--border-color-hover);
    }
`,Oi=t.div`
    position: relative;
    width: 102px;
    height: 58px;
`,W=t.button`
    position: absolute;
    top: 3px;
    right: 3px;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 17px;
    height: 17px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.24);
    border-radius: 50%;
    background: rgba(6, 8, 16, 0.78);
    color: #fff;
    cursor: pointer;

    &:hover {
        background: #e81123;
        border-color: #e81123;
    }
`,ki=t.span`
    position: absolute;
    right: 5px;
    bottom: 4px;
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(6, 8, 16, 0.66);
    color: #fff;
`,Ai=t.button`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    width: 102px;
    height: 58px;
    padding: 0;
    border: 1px dashed var(--border-color-hover);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-secondary);
    font: inherit;
    font-size: 10.5px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-focus);
        color: var(--text-primary);
    }
`,ji=t.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,Mi=t.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Ni=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Pi=t.input`
    flex: 1;
    min-width: 0;
    padding: 4px 6px;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
    outline: 0;

    &:hover {
        border-color: var(--border-color);
    }

    &:focus {
        border-color: var(--border-color-focus);
        background: var(--bg-input);
    }
`,Fi=t.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Ii=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Li=t(sn)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Ri=t.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,zi=t.button`
    padding: 6px 12px;
    border: 1px solid ${({$active:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$active:e})=>e?`rgba(var(--accent-rgb), 0.14)`:`transparent`};
    color: ${({$active:e})=>e?`var(--text-primary)`:`var(--text-secondary)`};
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        color: var(--text-primary);
    }
`,Bi=t(x)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Vi=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    color: var(--text-muted);
    font-size: 11px;

    code {
        padding: 2px 7px;
        border-radius: var(--radius-sm);
        background: rgba(var(--bg-rgb), 0.45);
        color: var(--text-primary);
        font-family: var(--font-mono);
        font-size: 11px;
    }
`,Hi=t.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Ui=t.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Wi=t.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Gi=t.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Ki=t.button`
    min-width: 88px;
    padding: 4px 9px;
    border: 0;
    background: transparent;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 11px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
    }
`,qi=t.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 24px;
    border: 0;
    border-left: 1px solid var(--border-color);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        color: #fca5a5;
        background: rgba(248, 113, 113, 0.12);
    }
`,Ji=t.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Yi=t.button`
    display: grid;
    place-items: center;
    min-width: 24px;
    height: 24px;
    padding: 0 6px;
    border: 1px dashed ${({$listening:e})=>e?`var(--border-color-focus)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`transparent`};
    color: var(--text-muted);
    font: inherit;
    font-size: 10px;
    cursor: pointer;

    &:hover {
        color: var(--text-primary);
        border-color: var(--border-color-hover);
    }
`,Xi=t.span`
    font-size: 10px;
    color: #fbbf24;
`,G=t(_)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Zi=t.button`
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }
`,Qi=t.span`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;

    svg {
        color: var(--text-muted);
    }

    img {
        display: block;
    }
`,$i=t.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,ea=t.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,ta=t.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,na=t.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${Pe}
`,ra=t.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,ia=t.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,aa=t.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{nr as SettingsView};