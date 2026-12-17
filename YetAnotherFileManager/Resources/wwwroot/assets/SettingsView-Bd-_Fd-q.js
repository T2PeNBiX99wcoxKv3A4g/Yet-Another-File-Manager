const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-aIooOyWG.js","assets/panel-DKdNYOhl.js","assets/buttons-Ja-JSGXP.js","assets/dialog-BCIjyc9t.js"])))=>i.map(i=>d[i]);
import{Ct as e,D as t,Et as n,F as r,G as i,Gt as a,Ht as o,J as s,Jt as c,Kt as l,L as u,Lt as ee,O as te,Ot as ne,Pt as re,Qt as ie,Sn as d,St as ae,T as oe,Tt as f,Ut as se,V as ce,Vt as le,Wt as ue,Xt as de,Y as fe,Yt as pe,Z as me,Zt as he,_n as p,bt as ge,ct as _e,dn as ve,en as ye,ht as m,it as h,k as be,ln as xe,lt as Se,mn as g,mt as Ce,ot as we,pt as Te,q as Ee,qt as De,r as Oe,s as _,st as ke,t as Ae,un as je,ut as Me,v as Ne,vn as Pe,yn as Fe,yt as Ie,zt as Le}from"./panel-DKdNYOhl.js";import{H as Re,L as ze,O as Be,P as Ve,a as He,d as Ue,g as We,i as Ge,k as Ke,n as qe,t as Je,w as Ye,x as v,y as Xe}from"./theme-DRXox56a.js";import{G as Ze,H as y,K as Qe,L as $e,Q as et,U as tt,W as nt,Y as rt,Z as it,ft as at,h as ot,o as st,ot as ct,pt as lt,q as ut,tt as dt}from"./files-GKXI21Z6.js";import{a as ft,c as pt,d as mt,f as ht,g as gt,h as _t,l as vt,m as yt,o as bt,p as xt,r as St,u as Ct}from"./main-8lC1Wv1z.js";import{A as wt,B as Tt,F as Et,I as Dt,J as Ot,K as kt,M as At,P as jt,V as Mt,W as Nt,X as Pt,Y as Ft,a as It,b as Lt,c as Rt,g as zt,h as Bt,i as Vt,j as Ht,l as Ut,n as Wt,v as Gt,x as Kt}from"./share-C_L4cByK.js";import{n as qt,r as Jt,s as Yt}from"./viewColumns-BwEnKLKo.js";import{t as Xt}from"./ConfirmDialog-D84yFre8.js";import{t as Zt}from"./textSearch-D1M6dbC6.js";import{a as Qt,i as b,n as $t,o as en}from"./inputs-C8bjj323.js";import{a as tn,o as x}from"./buttons-Ja-JSGXP.js";import{l as nn,n as rn,o as an,s as on}from"./atoms-DIrKyl8p.js";import{t as sn}from"./IconPicker-C4EjZqAr.js";import{a as cn,i as ln,o as un,t as dn}from"./TagPicker-C9Uaqqdf.js";import{n as fn,o as pn,t as mn}from"./concepts-CWJ2Eqdw.js";import{t as S}from"./GlobalTag-ijX_m_7W.js";var C=d(Fe(),1),hn=Re();async function gn(){return g.available?(await g.request(`app.tags`)).tags:[]}async function _n(e){return!g.available||!e?!1:(await g.request(`app.tags.delete`,{name:e})).ok}async function vn(e,t){return!g.available||!e?[]:(await g.request(`app.tags.create`,{name:e,color:t})).tags}async function yn(e,t){return!g.available||!e?!1:(await g.request(`app.tags.color`,{name:e,color:t})).ok}async function bn(e,t){return!g.available||!e||!t?!1:(await g.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var w=ve(),T=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],xn=5256e3,E=1;function Sn({minutes:e,disabled:t,onChange:n}){let r=je(),[i,a]=(0,C.useState)(()=>Cn(e)),[o,s]=(0,C.useState)(()=>wn(e,Cn(e))),[c,l]=(0,C.useState)(!1);(0,C.useEffect)(()=>{if(c)return;let t=Cn(e);a(t),s(wn(e,t))},[e,c]);let u=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(xn,Math.max(E,r*e.minutes)))};return(0,w.jsxs)(Tn,{children:[(0,w.jsx)(En,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(xn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),u(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,w.jsx)(Yt,{disabled:t,onChange:e=>{let t=T.find(t=>t.id===e)??T[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),u(t,r)},options:T.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function Cn(e){for(let t=T.length-1;t>=0;t--)if(e%T[t].minutes===0)return T[t];return T[0]}function wn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var Tn=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,En=p(b)`
    width: 72px;
    font-size: 12px;
`;function Dn({value:e,fonts:r,defaultLabel:i,sample:a,disabled:o,onChange:s}){let c=je(),[l,u]=(0,C.useState)(null),[ee,te]=(0,C.useState)(``),ne=(0,C.useRef)(null),re=(0,C.useRef)(null),ie=(0,C.useMemo)(()=>{let e=ee.trim().toLowerCase();return e.length===0?r:r.filter(t=>t.toLowerCase().includes(e))},[r,ee]);nn(ne,()=>u(null),{enabled:l!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,C.useEffect)(()=>{l&&re.current?.focus()},[l]);let d=()=>{if(l){u(null);return}let e=ne.current?.getBoundingClientRect();if(!e)return;te(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;u({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ae=e=>{s(e),u(null)};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(On,{"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:o,onClick:d,ref:ne,type:`button`,children:[(0,w.jsx)(kn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??i}),(0,w.jsx)(An,{children:`▾`})]}),l&&(0,hn.createPortal)((0,w.jsxs)(jn,{"data-font-menu":`true`,role:`listbox`,style:{left:l.left,maxHeight:l.maxHeight,top:l.top,width:l.width},children:[(0,w.jsxs)(Mn,{children:[(0,w.jsx)(n,{size:12}),(0,w.jsx)(D,{onChange:e=>te(e.target.value),placeholder:c(`filter_fonts`),ref:re,value:ee})]}),(0,w.jsxs)(Nn,{children:[(0,w.jsxs)(Pn,{$active:!e,"aria-selected":!e,onClick:()=>ae(null),role:`option`,type:`button`,children:[(0,w.jsxs)(Fn,{children:[i,` `,(0,w.jsx)(Ln,{children:c(`default_2`)})]}),!e&&(0,w.jsx)(t,{size:11})]}),ie.map(n=>(0,w.jsxs)(Pn,{$active:e===n,"aria-selected":e===n,onClick:()=>ae(n),role:`option`,type:`button`,children:[(0,w.jsxs)(O,{children:[(0,w.jsx)(Fn,{children:n}),(0,w.jsx)(In,{style:{fontFamily:`"${n}"`},children:a})]}),e===n&&(0,w.jsx)(t,{size:11})]},n)),ie.length===0&&(0,w.jsx)(Rn,{children:c(`no_matching_font`)})]})]}),document.body)]})}var On=p.button`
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
`,kn=p.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,An=p.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,jn=p.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${_}
`,Mn=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,D=p.input`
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
`,Nn=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,Pn=p.button`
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
`,O=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Fn=p.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,In=p.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ln=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,Rn=p.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,zn=(0,C.lazy)(()=>un(()=>import(`./AttributionDialog-aIooOyWG.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3]))),Bn=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),Vn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Hn=`globalHotkey`,Un=[...Vn,{id:Hn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Wn=`en`,Gn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Kn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],qn=new Date(2026,10,5,16,8).getTime(),Jn=`system`,Yn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Xn=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),Zn={application:(0,w.jsx)(me,{size:13}),share_access:(0,w.jsx)(ne,{size:13}),startup:(0,w.jsx)(ae,{size:13}),fonts:(0,w.jsx)(fe,{size:13}),time_format:(0,w.jsx)(be,{size:13}),updates:(0,w.jsx)(f,{size:13}),colors:(0,w.jsx)(m,{size:13}),background:(0,w.jsx)(ge,{size:13}),safety:(0,w.jsx)(Se,{size:13}),tags:(0,w.jsx)(re,{size:13}),files_view:(0,w.jsx)(_e,{size:13}),context_menu:(0,w.jsx)(Me,{size:13}),shortcuts:(0,w.jsx)(we,{size:13}),memory:(0,w.jsx)(u,{size:13}),overview:(0,w.jsx)(Te,{size:13}),gallery:(0,w.jsx)(oe,{size:13}),icons:(0,w.jsx)(h,{size:13}),icons_by_extension:(0,w.jsx)(Ee,{size:13}),folder_index:(0,w.jsx)(Ce,{size:13}),files:(0,w.jsx)(i,{size:13})},Qn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function $n({appInfo:n,focusSection:i,onSettingsChanged:u,find:ne,onSearchMatches:re}){let d=je(),[oe,fe]=(0,C.useState)([]),[p,ge]=(0,C.useState)(null),[_e,ve]=(0,C.useState)(!1),[m,h]=(0,C.useState)(null),be=ye(He(m?.themeMode)),[Se,g]=(0,C.useState)(``),[we,Te]=(0,C.useState)(`file`),[Ee,Oe]=(0,C.useState)(!1),[_,Ae]=(0,C.useState)(null),[Me,Pe]=(0,C.useState)(!1),[Fe,Re]=(0,C.useState)(bt),[Ke,at]=(0,C.useState)(!1),[lt,Dt]=(0,C.useState)(null),[Bt,Ut]=(0,C.useState)(null),[Wt,Gt]=(0,C.useState)(null),[Qt,b]=(0,C.useState)(!1),[$t,nn]=(0,C.useState)(null),[on,un]=(0,C.useState)(!1),[T,xn]=(0,C.useState)(null),[E,Cn]=(0,C.useState)(null),[wn,Tn]=(0,C.useState)(``),[En,On]=(0,C.useState)(!1),[kn,An]=(0,C.useState)([]),[jn,Mn]=(0,C.useState)(null),[D,Nn]=(0,C.useState)(!1),[Pn,O]=(0,C.useState)(null),[Fn,In]=(0,C.useState)(``),[Ln,Rn]=(0,C.useState)(dn),[Vn,Yn]=(0,C.useState)(null),[$n,sr]=(0,C.useState)(null),[ur,dr]=(0,C.useState)(``),[Zr,Qr]=(0,C.useState)(``),[$r,ei]=(0,C.useState)(null),[ti,ni]=(0,C.useState)({}),[N,ri]=(0,C.useState)(null),[P,fi]=(0,C.useState)(null),[pi,mi]=(0,C.useState)(!1),[hi,Ti]=(0,C.useState)(null),[G,Yi]=(0,C.useState)(null),[ra,q]=(0,C.useState)(null),ia=(0,C.useRef)(!1),[aa,oa]=(0,C.useState)(k[0].id),[sa,ca]=(0,C.useState)([]),[la,ua]=(0,C.useState)(null),[da,fa]=(0,C.useState)(``),[pa,ma]=(0,C.useState)(!1),[ha,ga]=(0,C.useState)(null),[_a,va]=(0,C.useState)(null),[ya,ba]=(0,C.useState)(``),[xa,Sa]=(0,C.useState)(null),[Ca,wa]=(0,C.useState)(null),[Ta,Ea]=(0,C.useState)(null),[Da,Oa]=(0,C.useState)(!1),[ka,Aa]=(0,C.useState)(!1),[ja,Ma]=(0,C.useState)(``),Na=(0,C.useRef)(null),Pa=(0,C.useRef)({}),Fa=(0,C.useRef)(null),Ia=m!==null,J=(0,C.useRef)(null),Y=(0,C.useRef)(0),La=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=m?.defaultView??st(),Ra=m?.themePresets??[],Z=n?.platform===`windows`,za=new Set(m?.contextMenuHidden??[]),Ba=Ht(Z),Va=Ba.filter(e=>e.scope!==`folder`&&!za.has(e.id)),Ha=Z?Bt?Bt.registered&&Bt.pathMatches:!1:m?.archiveHandler??y().archiveHandler,Ua=Bt?.registered??m?.archiveHandler??y().archiveHandler,Wa=Z?Wt?Wt.registered&&Wt.pathMatches:!1:m?.defaultFileManager??y().defaultFileManager,Ga=Z?Fe.registered&&Fe.pathMatches:m?.linksEnabled??y().linksEnabled;Zt(Na,ne??null,`section`,re??(()=>void 0),[m]),(0,C.useEffect)(()=>{if(!Ia)return;let e=Na.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=k[0].id,a=i;for(let{id:e}of k){let t=Pa.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?oa(a):oa(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of k){let t=Pa.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[Ia]);let Q=e=>t=>{Pa.current[e]=t},Ka=()=>{if(Y.current!==0)return;let e=()=>{let t=Na.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?k[n.index]?.id:void 0,i=r?Pa.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let u=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*u,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},qa=e=>{let t=Na.current,n=Pa.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(La(),Jt(t),oa(e)):(Jt(t),J.current={index:k.findIndex(t=>t.id===e),top:r},oa(e),Ka())};(0,C.useEffect)(()=>{if(!Ia)return;let e=Fa.current,t=e?.querySelector(`[data-section="${aa}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[aa,Ia]),(0,C.useEffect)(()=>{if(!Ia)return;let e=Na.current;if(!e)return;let t=()=>{La(),Jt(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&Fa.current?.contains(t)||La()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||Fa.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||Fa.current?.contains(r))||Xn.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),La(),Jt(e)}},[Ia]);let Ja=(0,C.useRef)(0),Ya=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Ja.current)return;Ja.current=r+220;let i=J.current?.index??k.findIndex(e=>e.id===aa),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&qa(k[a].id)};(0,C.useEffect)(()=>{Ia&&i&&qa(i)},[i,Ia]),(0,C.useEffect)(()=>{xe().then(e=>fe(e.available),()=>fe([]))},[]),(0,C.useEffect)(()=>{ft().then(ca,()=>ca([]))},[]),(0,C.useEffect)(()=>{Ct().then(wa,()=>wa(null))},[]),(0,C.useEffect)(()=>{let e=e=>Aa(e.available);return se().then(e,()=>Aa(!1)),mt(e)},[]),(0,C.useEffect)(()=>{ue().then(fi,()=>void 0)},[]),(0,C.useEffect)(()=>{ot().then(ge,()=>ge(null)),ut().then(h,()=>h(null)),vt().then(Re,()=>Re(bt)),tt().then(Ut,()=>Ut(null)),nt().then(Gt,()=>Gt(null)),gn().then(An,()=>An([]))},[]),(0,C.useEffect)(()=>{let e=()=>{document.hidden||pt().then(Ae,()=>Ae(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e},n=Object.keys(e);n.every(e=>t[e]===m[e])||(h(t),n.some(e=>Bn.has(e)&&t[e]!==m[e])&&ct(),h(await it(t)),u())},Xa=async e=>{if(!m)return;if(e===`startup`){await ts(`none`),await $({startHidden:!1});return}let t=Qn[e];if(!t?.length)return;let n=await Qe(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Za=e=>e?m?.backgroundLooks[e]??null:null,Qa=e=>{let t=Za(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},$a=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},eo=e=>{m&&$({backgroundSource:e,backgroundLooks:$a(m),...Qa(e)})},to=e=>{m&&$({...e,backgroundLooks:$a({...m,...e})})},no=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},ro=async e=>{let t=await jt(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:$a(m),...Qa(r)})},io=async()=>{let e=ja.trim();if(!m||!Be(e))return;let t=m.backgroundCustom,n=`url:${e}`;Ma(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:$a(m),...Qa(n)})},ao=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:$a(m),...Qa(null)}:{}})},oo=async()=>{if(!m)return;let e=await Et();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},so=()=>{let e=ur.trim();m&&e&&!m.protectedPaths.includes(e)&&(dr(``),$({protectedPaths:[...m.protectedPaths,e]}))},co=()=>{if(!m||!Vn)return;let e=Vn.value.trim(),t=Vn.from;Yn(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},lo=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},uo=async()=>{let e=await Ze();e.length>0&&await $({protectedPaths:e})},fo=()=>{if(!m||!$n)return;let e=$n.value.trim(),t=$n.from;sr(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},po=()=>{let e=Zr.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(Qr(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},mo=async()=>{if(!m)return;let e=await Et();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},ho=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},go=async()=>{let e=await Qe();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},_o=()=>{if(!m||$r===null)return;let e=$r.trim()||y().timeFormatPattern;ei(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},vo=Ge(m?.accentColor,Je),yo=Ge(m?.secondaryColor,qe),bo=(e,t)=>{m&&(cn(e),cn(t),$({accentColor:e,secondaryColor:t}))},xo=async()=>{mi(!0),Ti(null);try{fi(await o())}catch{Ti(d(`could_not_check_for_updates`))}finally{mi(!1)}},So=async()=>{if(Z){ia.current=!1,Ti(null),Yi({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await he();e.ok||Co(e.error??``)}catch(e){Co(Xe(e))}}},Co=e=>Yi(t=>t&&{...t,phase:`error`,error:e}),wo=()=>{Yi(null),le().catch(e=>Ti(Xe(e)))},To=async()=>{Yi(e=>e&&{...e,phase:`installing`});try{let e=await a();e.ok||Co(e.error??d(`the_update_failed`))}catch(e){Co(Xe(e))}};(0,C.useEffect)(()=>De(e=>Yi(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,C.useEffect)(()=>l(e=>Yi(t=>t&&{...t,changelog:e.text})),[]),(0,C.useEffect)(()=>{G?.phase!==`ready`||ia.current||(ia.current=!0,To())},[G?.phase]);let Eo=async()=>{if(!m||!N)return;let e=N.name.trim()||`${N.accent.toUpperCase()} / ${N.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:N.accent,secondary:N.secondary}];ri(null),await $({themePresets:t})},Do=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},Oo=async()=>{let e=Fn.trim();if(e&&!D){Nn(!0),O(null);try{An(await vn(e,Ln)),In(``)}catch{O(d(`could_not_add_the_tag`))}finally{Nn(!1)}}},ko=async(e,t)=>{An(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await yn(e,t)||O(d(`could_not_change_the_tag_s_color`))},Ao=async e=>{if(D)return;Nn(!0),O(null);let t=await _n(e);An(await gn()),t||O(`"${e}" is still used by a folder whose index could not be updated.`),Nn(!1)},jo=async()=>{let e=jn;if(!e||D)return;let t=e.value.trim();t.length===0||t===e.name?Mn(null):(Nn(!0),O(null),await bn(e.name,t)?(An(await gn()),Mn(null)):O(`Could not rename "${e.name}".`),Nn(!1))},Mo=async e=>{let t=new Set(X.columns??st().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=qt.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},No=async e=>{if(!m)return;let t=m.contextMenuHidden.includes(e)?m.contextMenuHidden.filter(t=>t!==e):[...m.contextMenuHidden,e];await $({contextMenuHidden:t})},Po=async()=>{if(Ke)return;let e=!Ga;at(!0),Dt(null);try{let t=await yt(e),n=t.registered&&t.pathMatches;Re(t),h(e=>e&&{...e,linksEnabled:n}),u(),n!==e&&Dt(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Dt(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{at(!1)}},Fo=async e=>{if(!_e){ve(!0);try{ge(await $e(e)),u()}finally{ve(!1)}}},Io=async()=>{if(on||!m)return;let e=!Wa;un(!0),xn(null);try{let t=await et(e);Gt(t);let n=Z?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:n}),u(),Z&&n!==e&&xn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{xn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{un(!1)}},Lo=async()=>{if(!Qt){b(!0),nn(null);try{let e=await rt();Ut(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),u(),t||nn(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{nn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{b(!1)}}},Ro=async()=>{if(!Qt){b(!0),nn(null);try{let e=await dt();Ut(e),h(e=>e&&{...e,archiveHandler:!1}),u(),e.registered&&nn(`The registration is still there. Try turning it off again.`)}catch{nn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{b(!1)}}},zo=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,C.useEffect)(()=>{Vt().then(ga,()=>void 0)},[]);let Bo=kt(m?.shortcuts),Vo=e=>e===Hn?Ot(m?.globalHotkey):Bo[e],Ho=(0,C.useMemo)(()=>{let e=new Map;for(let{id:t}of Un)for(let n of t===Hn?Ot(m?.globalHotkey):Bo[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[Bo,m?.globalHotkey]),Uo=e=>{let t=new Set;for(let n of Vo(e))for(let r of Ho.get(n)??[]){if(r===e)continue;let n=Un.find(e=>e.id===r);n&&t.add(d(n.label))}return[...t]},Wo=(e,t)=>{$(e===Hn?{globalHotkey:t.length>0?Ft(t):null}:{shortcuts:{...m?.shortcuts,[e]:Ft(t)}})},Go=(e,t)=>{let n=[...Vo(e)];n.splice(t,1),Wo(e,n)};(0,C.useEffect)(()=>{if(!E)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Vo(E.action)];E.index>=0?t[E.index]=e:t.includes(e)||t.push(e),Cn(null),Tn(``),Wo(E.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){Cn(null),Tn(``);return}if(e(n.key)){E.action===`openInNewTab`?t(Tt(n)):Tn(Tt(n));return}let r=Tt(n);r&&t(r)},r=t=>{e(t.key)&&Tn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[E,m]);let Ko=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},qo=(e,t)=>{let n=t??ti[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};ni(t=>({...t,[e]:void 0})),$(i)},Jo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;ua(null),await $({sharePortMode:`custom`,sharePort:n}),await Kt(n,`custom`)},Yo=async e=>{let t=e===`custom`,n=t?m?.sharePort??y().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await Kt(n,t?`custom`:`random`)};(0,C.useEffect)(()=>{It().then(ma,()=>void 0)},[]);let Xo=async()=>{da.length!==0&&(ma(await Lt(da)),fa(``))},Zo=async()=>{ma(await Lt(null))},Qo=async()=>{let e=await jt([`.pfx`,`.p12`]);e&&(va(e),ba(``),Sa(null))},$o=async()=>{if(_a)try{ga(await Rt(_a,ya.length>0?ya:null)),va(null),ba(``),Sa(null)}catch(e){Sa(Xe(e))}},es=async()=>{try{ga(await zt()),Sa(null)}catch(e){Sa(Xe(e))}},ts=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;Oa(!0),Ea(null);try{let e=await _t(t);wa(e),Ea(e.error),e.error||await $({startupMode:t})}finally{Oa(!1)}},ns=async e=>{await $({galleryRoots:e.length>0?e:null})},rs=async()=>{let e=await Et(),t=m?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await ns([...t,e])},is=async()=>{let e=Se.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await zo(e,we),g(``))},as=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return m?(0,w.jsxs)(cr,{children:[(0,w.jsxs)(lr,{ref:Na,children:[(0,w.jsxs)(j,{ref:Q(`application`),children:[(0,w.jsx)(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>q({id:`application`,label:`application`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:d(`version`)}),(0,w.jsx)(H,{children:n?`v${n.version}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:d(`platform`)}),(0,w.jsx)(H,{children:n?.platform??`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`language`)}),(0,w.jsx)(B,{children:d(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(or,{disabled:!m,onChange:e=>void $({language:e}),options:[Jn,...oe.length>0?oe:[Wn]],value:m?.language??Wn})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`picker_window_size`)}),(0,w.jsx)(B,{children:d(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(di,{inputMode:`numeric`,onBlur:e=>qo(`width`,e.currentTarget.value),onChange:e=>ni(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ti.width??String(m?.pickerWindowWidth??y().pickerWindowWidth)}),(0,w.jsx)(H,{children:`×`}),(0,w.jsx)(di,{inputMode:`numeric`,onBlur:e=>qo(`height`,e.currentTarget.value),onChange:e=>ni(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ti.height??String(m?.pickerWindowHeight??y().pickerWindowHeight)})]})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`windows_properties`)}),(0,w.jsx)(B,{children:d(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.systemPropertiesSheet??y().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`web_server_port`)}),(0,w.jsx)(B,{children:d(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Yt,{disabled:!m,onChange:e=>void Yo(e),options:[{value:`random`,label:d(`random`)},{value:`custom`,label:d(`custom_port`)}],value:m?.sharePortMode??y().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`custom_port`)}),(0,w.jsx)(B,{children:d(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(di,{inputMode:`numeric`,onBlur:e=>void Jo(e.currentTarget.value),onChange:e=>ua(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:la??(m?.sharePort?String(m.sharePort):``)})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`link_paths`)}),(0,w.jsx)(B,{children:d(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Yt,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:d(`relative`)},{value:`absolute`,label:d(`absolute`)}],value:m?.linkPathMode??y().linkPathMode,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`open_yafm_links`)}),(0,w.jsx)(B,{children:d(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Fe.registered&&!Fe.pathMatches&&(0,w.jsx)(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Fe.registeredPath??`?`})}),lt&&(0,w.jsx)(V,{children:lt})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ui,{$on:Ga,children:d(Ga?`active`:`off`)}),(0,w.jsx)(U,{$on:Ga,disabled:Ke,onClick:()=>void Po(),title:d(Ga?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`use_as_the_default_file_manager`)}),(0,w.jsx)(B,{children:d(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Wt?.registered&&!Wt.pathMatches&&(0,w.jsx)(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Wt.registeredPath??`?`})}),T&&(0,w.jsx)(V,{children:T})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ui,{$on:Wa,children:d(Wa?`active`:`off`)}),(0,w.jsx)(U,{$on:Wa,disabled:!m||on,onClick:()=>void Io(),title:d(Wa?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`open_archives_with_this_app`)}),(0,w.jsx)(B,{children:d(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,w.jsx)(B,{children:d(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),Bt?.registered&&!Bt.pathMatches&&(0,w.jsx)(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Bt.registeredPath??`?`})}),$t&&(0,w.jsx)(V,{children:$t})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ui,{$on:Ha,children:d(Ha?`active`:`off`)}),(0,w.jsxs)(K,{disabled:!m||Qt||Ha,onClick:()=>void Lo(),type:`button`,children:[(0,w.jsx)(Ne,{size:13}),d(`register`)]}),n?.platform===`windows`&&(0,w.jsxs)(K,{onClick:()=>void de(`ms-settings:defaultapps`),type:`button`,children:[(0,w.jsx)(me,{size:13}),d(`default_apps`)]}),(0,w.jsxs)(ci,{disabled:!m||Qt||!Ua,onClick:()=>void Ro(),type:`button`,children:[(0,w.jsx)(r,{size:13}),d(`unregister`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`reopen_the_tabs_that_were_open`)}),(0,w.jsx)(B,{children:d(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,w.jsx)(U,{$on:m?.restoreTabs??y().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:(0,w.jsx)(W,{})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`share-access`),children:[(0,w.jsx)(A,{note:`share_access_note`,title:`share_access`,onReset:()=>q({id:`share-access`,label:`share_access`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`share_access_require_approval`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`share_access_note`)})]}),(0,w.jsx)(U,{$on:m?.shareAccessEnabled??y().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??y().shareAccessEnabled)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(I,{children:(0,w.jsx)(R,{children:d(`share_access_approval_minutes`)})}),(0,w.jsx)(L,{children:(0,w.jsx)(ii,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??y().shareApprovalMinutes})})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(I,{children:(0,w.jsx)(R,{children:d(`share_access_denial_seconds`)})}),(0,w.jsx)(L,{children:(0,w.jsx)(ii,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??y().shareDenialSeconds})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(z,{children:(0,w.jsx)(R,{children:d(`password`)})}),(0,w.jsx)(B,{children:d(`share_access_password_note`)}),pa&&(0,w.jsx)(B,{children:d(`share_access_password_is_set`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ai,{autoComplete:`new-password`,onChange:e=>fa(e.target.value),placeholder:d(`password`),type:`password`,value:da}),(0,w.jsxs)(K,{disabled:da.length===0,onClick:()=>void Xo(),type:`button`,children:[(0,w.jsx)(t,{size:13}),d(`save`)]}),pa&&(0,w.jsxs)(ci,{onClick:()=>void Zo(),type:`button`,children:[(0,w.jsx)(r,{size:13}),d(`clear`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`share_access_https`)}),(0,w.jsx)(B,{children:d(`share_access_https_note`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ui,{$on:m?.shareHttps??y().shareHttps,children:m?.shareHttps?d(`active`):d(`off`)}),(0,w.jsx)(U,{$on:m?.shareHttps??y().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??y().shareHttps)}),title:m?.shareHttps?d(`share_access_https_off`):d(`share_access_https_on`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`share_access_certificate`)}),(0,w.jsx)(B,{children:ha?`${ha.subject} · ${d(`share_access_expires`)}: ${new Date(ha.expiresAt).toLocaleString()}`:d(`share_access_certificate_self_signed`)}),ha&&(0,w.jsx)(B,{children:ha.selfSigned?d(`share_access_certificate_self_signed`):d(`share_access_certificate_imported`)}),xa&&(0,w.jsx)(V,{children:xa})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(x,{onClick:()=>void Qo(),type:`button`,children:d(`share_access_import_certificate`)}),(0,w.jsx)(x,{onClick:()=>void es(),type:`button`,children:d(`share_access_reset_certificate`)})]})]}),_a&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`password`)}),(0,w.jsx)(B,{children:_a})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ai,{autoComplete:`off`,onChange:e=>ba(e.target.value),placeholder:d(`password`),type:`password`,value:ya}),(0,w.jsx)(x,{onClick:()=>void $o(),type:`button`,children:d(`ok`)}),(0,w.jsx)(x,{onClick:()=>va(null),type:`button`,children:d(`cancel`)})]})]}),(0,w.jsx)(F,{children:(0,w.jsxs)(I,{children:[(0,w.jsx)(z,{children:(0,w.jsx)(R,{children:d(`devices`)})}),(0,w.jsx)(B,{children:d(`share_access_devices_note`)})]})}),(0,w.jsx)(er,{approvalMinutes:m?.shareApprovalMinutes??y().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??y().shareDenialSeconds})]})]}),(0,w.jsxs)(j,{ref:Q(`startup`),children:[(0,w.jsx)(A,{note:ka?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>q({id:`startup`,label:`startup`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`start_with_the_computer`)}),(0,w.jsx)(B,{children:d(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),Ta&&(0,w.jsx)(V,{children:Ta}),Ca&&!Ca.supported&&(0,w.jsx)(V,{children:d(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Yt,{disabled:!m||Da||Ca!==null&&!Ca.supported,onChange:e=>void ts(e),options:[{value:`none`,label:d(`none`)},{value:`shortcut`,label:d(`shortcut`)},{value:`task`,label:d(`scheduled_task`)}],value:Ca?.mode??m?.startupMode??y().startupMode,width:170})})]}),ka&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`start_hidden_in_the_tray`)}),(0,w.jsx)(B,{children:d(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.startHidden??y().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:(0,w.jsx)(W,{})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`fonts`),children:[(0,w.jsx)(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>q({id:`fonts`,label:`fonts`})}),(0,w.jsxs)(M,{children:[St.map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(e.label)}),(0,w.jsx)(B,{children:d(`falls_back_to_font_until_another_family_is_chosen`,{font:d(e.fallback)})})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Dn,{defaultLabel:d(e.fallback),disabled:!m,fonts:sa,onChange:t=>void as(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`reset`)}),(0,w.jsx)(B,{children:d(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,w.jsx)(f,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`time`),children:[(0,w.jsx)(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>q({id:`time`,label:`time_format`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(pr,{children:[(0,w.jsxs)(mr,{children:[(0,w.jsx)(R,{children:d(`format`)}),(0,w.jsx)(B,{children:d(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,w.jsx)(Fi,{children:Kn.map(e=>(0,w.jsx)(Ii,{$active:(m?.timeFormat??y().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:d(e.label)},e.id))}),(m?.timeFormat??y().timeFormat)===`custom`&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Li,{"aria-label":d(`pattern`),onBlur:_o,onChange:e=>ei(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),_o()):e.key===`Escape`&&ei(null)},spellCheck:!1,value:$r??m?.timeFormatPattern??y().timeFormatPattern}),(0,w.jsx)(B,{children:d(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,w.jsxs)(Ri,{children:[(0,w.jsx)(`span`,{children:d(`preview`)}),(0,w.jsx)(`code`,{children:Ye(qn,m?.timeFormat,$r??m?.timeFormatPattern)})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`relative_times`)}),(0,w.jsx)(B,{children:d(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ui,{$on:m?.relativeTime??y().relativeTime,children:m?.relativeTime??y().relativeTime?d(`active`):d(`off`)}),(0,w.jsx)(U,{$on:m?.relativeTime??y().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??y().relativeTime)}),title:d(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`switch_to_the_full_time_after`)}),(0,w.jsx)(B,{children:d(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Sn,{disabled:!(m?.relativeTime??y().relativeTime),minutes:m?.relativeTimeWindowMinutes??y().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`updates`),children:[(0,w.jsx)(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:d(`current_version`)}),(0,w.jsx)(H,{children:n?`v${n.version}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:d(`latest_version`)}),(0,w.jsx)(H,{children:P?`v${P.latest}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:P?P.available?d(`version_version_is_available`,{version:P.latest}):d(`you_are_on_the_latest_version`):d(`not_checked_yet`)}),(0,w.jsx)(B,{children:P?.available?d(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):d(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,w.jsxs)(L,{children:[P?.available&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(K,{onClick:()=>void pe(),type:`button`,children:[(0,w.jsx)(ke,{size:13}),d(`open_release_page`)]}),Z&&(0,w.jsxs)(K,{disabled:G!==null,onClick:()=>void So(),type:`button`,children:[(0,w.jsx)(ce,{size:13}),d(`download_and_install`)]})]}),(0,w.jsxs)(K,{disabled:pi||G!==null,onClick:()=>void xo(),type:`button`,children:[(0,w.jsx)(f,{size:13}),d(pi?`checking`:`check_for_updates`)]}),(0,w.jsxs)(K,{onClick:()=>void c(),type:`button`,children:[(0,w.jsx)(s,{size:13}),d(`open_log_folder`)]}),(0,w.jsxs)(K,{onClick:()=>void ht(),type:`button`,children:[(0,w.jsx)(s,{size:13}),d(`open_crash_dumps`)]})]})]}),hi&&(0,w.jsx)(F,{children:(0,w.jsx)(V,{children:hi})})]})]}),(0,w.jsxs)(j,{ref:Q(`colors`),children:[(0,w.jsx)(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>q({id:`colors`,label:`colors`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(pr,{children:[(0,w.jsxs)(mr,{children:[(0,w.jsx)(R,{children:d(`theme`)}),(0,w.jsx)(B,{children:d(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,w.jsx)(Fi,{children:Gn.map(e=>(0,w.jsx)(Ii,{$active:(m?.themeMode??y().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:d(e.label)},e.id))})]}),(0,w.jsxs)(pr,{children:[(0,w.jsxs)(mr,{children:[(0,w.jsx)(R,{children:d(`presets`)}),(0,w.jsx)(B,{children:d(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,w.jsxs)(hr,{children:[pn.map(e=>(0,w.jsxs)(gr,{$on:vo.toLowerCase()===e.accent&&yo.toLowerCase()===e.secondary,onClick:()=>bo(e.accent,e.secondary),title:`${d(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(_r,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(vr,{}),(0,w.jsx)(yr,{}),(0,w.jsx)(br,{style:{background:e.accent}}),(0,w.jsx)(xr,{style:{background:e.secondary}}),(0,w.jsx)(Sr,{})]}),(0,w.jsx)(Cr,{children:d(e.name)})]},e.name)),Ra.map((e,t)=>(0,w.jsxs)(wr,{children:[(0,w.jsxs)(gr,{$on:vo.toLowerCase()===e.accent.toLowerCase()&&yo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>bo(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(_r,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(vr,{}),(0,w.jsx)(yr,{}),(0,w.jsx)(br,{style:{background:e.accent}}),(0,w.jsx)(xr,{style:{background:e.secondary}}),(0,w.jsx)(Sr,{})]}),(0,w.jsx)(Cr,{children:e.name})]}),(0,w.jsx)(Tr,{onClick:()=>void Do(t),title:d(`remove_preset`),type:`button`,children:(0,w.jsx)(r,{size:9})})]},`${e.name}-${t}`)),N?(0,w.jsxs)(Dr,{children:[(0,w.jsxs)(_r,{$accent:N.accent,$secondary:N.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,w.jsx)(vr,{}),(0,w.jsx)(yr,{}),(0,w.jsx)(br,{style:{background:N.accent}}),(0,w.jsx)(xr,{style:{background:N.secondary}}),(0,w.jsx)(Sr,{})]}),(0,w.jsx)(Or,{autoFocus:!0,maxLength:24,onChange:e=>ri({...N,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Eo()):e.key===`Escape`&&(e.preventDefault(),ri(null))},placeholder:d(`preset_name`),spellCheck:!1,value:N.name}),(0,w.jsxs)(x,{onClick:()=>void Eo(),type:`button`,children:[(0,w.jsx)(t,{size:13}),d(`save`)]}),(0,w.jsxs)(x,{onClick:()=>ri(null),type:`button`,children:[(0,w.jsx)(r,{size:13}),d(`cancel`)]})]}):(0,w.jsxs)(Er,{disabled:!m,onClick:()=>ri({name:``,accent:vo,secondary:yo}),title:d(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,w.jsx)(e,{size:12}),d(`add_preset`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`accent_color`)}),(0,w.jsx)(B,{children:d(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ln,{ariaLabel:d(`accent_color`),disabled:!m,variant:`well`,value:vo,onChange:e=>void $({accentColor:e})}),(0,w.jsx)(li,{children:vo.toUpperCase()})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`secondary_color`)}),(0,w.jsx)(B,{children:d(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ln,{ariaLabel:d(`secondary_color`),disabled:!m,variant:`well`,value:yo,onChange:e=>void $({secondaryColor:e})}),(0,w.jsx)(li,{children:yo.toUpperCase()})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`reset_colors`)}),(0,w.jsx)(B,{children:d(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(x,{disabled:!m,onClick:()=>{cn(vo),cn(yo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,w.jsx)(f,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`background`),children:[(0,w.jsx)(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>q({id:`background`,label:`background`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(pr,{children:[(0,w.jsxs)(mr,{children:[(0,w.jsx)(R,{children:d(`wallpaper`)}),(0,w.jsx)(B,{children:d(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,w.jsx)(Ci,{children:(0,w.jsx)(wi,{$active:!m?.backgroundSource,onClick:()=>eo(null),title:d(`none`),type:`button`,children:(0,w.jsx)(Oi,{children:d(`none`)})})}),(0,w.jsxs)(bi,{children:[mn.map(e=>(0,w.jsxs)(xi,{children:[(0,w.jsx)(Si,{children:d(e.name)}),(0,w.jsx)(Ci,{children:e.variants.map(t=>(0,w.jsx)(wi,{$active:m?.backgroundSource===t.id,onClick:()=>eo(t.id),title:`${d(e.name)} · ${d(t.preset)}`,type:`button`,children:(0,w.jsx)(`img`,{alt:``,src:be===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,w.jsxs)(xi,{children:[(0,w.jsx)(Si,{children:d(`motion`)}),(0,w.jsx)(Ci,{children:fn.map(e=>(0,w.jsxs)(wi,{$active:m?.backgroundSource===e.id,onClick:()=>eo(e.id),title:d(e.name),type:`button`,children:[(0,w.jsx)(`img`,{alt:``,src:e.poster}),(0,w.jsx)(Ei,{children:(0,w.jsx)(Le,{size:11})})]},e.id))})]}),(0,w.jsxs)(xi,{children:[(0,w.jsx)(Si,{children:d(`custom`)}),(0,w.jsxs)(Ci,{children:[(m?.backgroundCustom??[]).map(e=>(0,w.jsx)(ar,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>ao(e),onSelect:()=>eo(Be(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,w.jsxs)(Di,{onClick:()=>void ro(Ue),type:`button`,children:[(0,w.jsx)(e,{size:12}),d(`image_2`)]}),(0,w.jsxs)(Di,{onClick:()=>void ro([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,w.jsx)(e,{size:12}),d(`video`)]})]})]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`image_or_video_url`)}),(0,w.jsx)(B,{children:d(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(di,{onChange:e=>Ma(e.target.value),onKeyDown:e=>{e.key===`Enter`&&io()},placeholder:`https://…`,value:ja}),(0,w.jsxs)(x,{disabled:!Be(ja),onClick:()=>void io(),type:`button`,children:[(0,w.jsx)(e,{size:13}),d(`add`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:d(`blur`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(yi,{$fill:en(m?.backgroundBlur??y().backgroundBlur,0,40),max:40,min:0,onChange:e=>to({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??y().backgroundBlur}),(0,w.jsxs)(H,{children:[m?.backgroundBlur??y().backgroundBlur,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:d(`saturation`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(yi,{$fill:en(m?.backgroundSaturation??y().backgroundSaturation,0,200),max:200,min:0,onChange:e=>to({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??y().backgroundSaturation}),(0,w.jsxs)(H,{children:[m?.backgroundSaturation??y().backgroundSaturation,`%`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:d(`brightness`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(yi,{$fill:en(m?.backgroundBrightness??y().backgroundBrightness,40,150),max:150,min:40,onChange:e=>to({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??y().backgroundBrightness}),(0,w.jsxs)(H,{children:[m?.backgroundBrightness??y().backgroundBrightness,`%`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`reset_the_look`)}),(0,w.jsx)(B,{children:d(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(x,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!Za(m.backgroundSource),onClick:no,type:`button`,children:[(0,w.jsx)(f,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`safety`),children:[(0,w.jsx)(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>q({id:`safety`,label:`safety`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(pr,{children:[(0,w.jsxs)(mr,{children:[(0,w.jsx)(R,{children:d(`protected_folders`)}),(0,w.jsx)(B,{children:d(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,w.jsx)(ki,{children:(m?.protectedPaths??[]).map(e=>(0,w.jsxs)(Ai,{children:[(0,w.jsx)(ji,{"aria-label":d(`protected_path`),onBlur:co,onChange:t=>Yn({from:e,value:t.target.value}),onFocus:()=>Yn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),co()):e.key===`Escape`&&Yn(null)},spellCheck:!1,value:(Vn?.from===e?Vn.value:e)??``}),(0,w.jsx)(tn,{onClick:()=>lo(e),title:d(`remove`),type:`button`,children:(0,w.jsx)(r,{size:10})})]},e))}),(0,w.jsxs)(Ni,{children:[(0,w.jsx)(Pi,{"aria-label":d(`new_protected_rule`),onChange:e=>dr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),so())},placeholder:`*.log`,spellCheck:!1,value:ur}),(0,w.jsxs)(x,{onClick:so,type:`button`,children:[(0,w.jsx)(e,{size:13}),d(`add_the_rule`)]})]}),(0,w.jsxs)(Mi,{children:[(0,w.jsxs)(x,{onClick:()=>void uo(),type:`button`,children:[(0,w.jsx)(f,{size:13}),d(`restore_defaults`)]}),(0,w.jsxs)(x,{onClick:()=>void oo(),type:`button`,children:[(0,w.jsx)(s,{size:13}),d(`add_folder_2`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`confirmation_delay`)}),(0,w.jsx)(B,{children:d(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(yi,{$fill:en(m?.deleteDelaySeconds??y().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??y().deleteDelaySeconds}),(0,w.jsxs)(H,{children:[m?.deleteDelaySeconds??y().deleteDelaySeconds,`s`]})]})]})]})]}),(0,w.jsxs)(j,{ref:Q(`tags`),children:[(0,w.jsx)(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(ln,{ariaLabel:d(`color_of_the_new_tag`),value:Ln,onChange:Rn}),(0,w.jsx)(di,{onChange:e=>In(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Oo())},placeholder:d(`new_tag`),spellCheck:!1,value:Fn})]}),(0,w.jsx)(B,{children:d(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(x,{disabled:D||Fn.trim().length===0,onClick:()=>void Oo(),type:`button`,children:[(0,w.jsx)(e,{size:13}),d(`add`)]})})]}),Pn&&(0,w.jsx)(F,{children:(0,w.jsx)(V,{children:Pn})}),kn.length===0&&(0,w.jsx)(F,{children:(0,w.jsx)(B,{children:d(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),kn.map(e=>(0,w.jsx)(F,{children:jn?.name===e.name?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(ln,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:D,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void ko(e.name,t)}),(0,w.jsx)(si,{autoFocus:!0,disabled:D,onChange:t=>Mn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),jo()):e.key===`Escape`&&(e.preventDefault(),Mn(null))},value:jn.value})]}),(0,w.jsx)(B,{children:d(`press_enter_to_save_escape_to_cancel`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsxs)(x,{disabled:D,onClick:()=>void jo(),type:`button`,children:[(0,w.jsx)(t,{size:13}),d(`save`)]}),(0,w.jsxs)(x,{disabled:D,onClick:()=>Mn(null),type:`button`,children:[(0,w.jsx)(r,{size:13}),d(`cancel`)]})]})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(ln,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:D,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void ko(e.name,t)}),(0,w.jsx)(R,{children:e.name})]}),(0,w.jsx)(B,{children:Ve(d,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsxs)(x,{disabled:D,onClick:()=>Mn({name:e.name,value:e.name}),type:`button`,children:[(0,w.jsx)(Ie,{size:13}),d(`edit`)]}),(0,w.jsxs)(ci,{disabled:D,onClick:()=>void Ao(e.name),type:`button`,children:[(0,w.jsx)(ee,{size:13}),d(`remove`)]})]})]})},e.name))]})]}),(0,w.jsxs)(j,{ref:Q(`files-view`),children:[(0,w.jsx)(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>q({id:`files-view`,label:`files_view`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`default_view`)}),(0,w.jsx)(B,{children:d(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(_i,{children:[(0,w.jsx)(vi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:d(`list`)}),(0,w.jsx)(vi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:d(`grid`)})]})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`list_icon_size`)}),(0,w.jsx)(B,{children:d(`the_icon_in_the_list_rows`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(yi,{$fill:en(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,w.jsxs)(H,{children:[X.iconSize,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`grid_size`)}),(0,w.jsx)(B,{children:d(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(yi,{$fill:en(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,w.jsxs)(H,{children:[X.gridSize,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`selection_checkboxes`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,w.jsx)(U,{$on:m?.showCheckboxes??y().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??y().showCheckboxes)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`open_with_a_single_click`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,w.jsx)(U,{$on:m?.openOnSingleClick??y().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??y().openOnSingleClick)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`open_the_file_tray_while_dragging`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,w.jsx)(U,{$on:m?.trayAutoShow??y().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??y().trayAutoShow)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`confirm_before_deleting`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,w.jsx)(U,{$on:m?.confirmDelete??y().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??y().confirmDelete)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`automatic_rename_suffix`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Yt,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??y().conflictNameStyle,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`default_conflict_handling`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Yt,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:d(`no_action_selected`)},{value:`overwrite`,label:d(`overwrite`)},{value:`rename`,label:d(`rename`)},{value:`skip`,label:d(`skip`)}],value:m?.conflictDefaultAction??y().conflictDefaultAction,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`remember_the_last_conflict_choice`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.conflictRememberChoice??y().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??y().conflictRememberChoice)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`play_audio_in_video_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,w.jsx)(U,{$on:m?.previewVideoAudio??y().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??y().previewVideoAudio)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`autoplay_video_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(U,{$on:m?.previewVideoAutoplay??y().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??y().previewVideoAutoplay)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`autoplay_audio_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(U,{$on:m?.previewAudioAutoplay??y().previewAudioAutoplay,disabled:!m,onClick:()=>void $({previewAudioAutoplay:!(m?.previewAudioAutoplay??y().previewAudioAutoplay)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`preview_panel_under_the_list`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,w.jsx)(U,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsx)(F,{children:(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`columns`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,w.jsx)(F,{children:(0,w.jsxs)(zi,{children:[qt.map(e=>(0,w.jsxs)(Bi,{children:[(0,w.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Mo(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:d(e.label)})]},e.id)),(0,w.jsxs)(Bi,{children:[(0,w.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Mo(`linkTarget`),type:`checkbox`}),(0,w.jsx)(`span`,{children:d(`link_target_after_the_name`)})]})]})}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`extract_nested_archives`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,w.jsx)(U,{$on:m?.extractNestedArchives??y().extractNestedArchives,disabled:!m,onClick:()=>void $({extractNestedArchives:!(m?.extractNestedArchives??y().extractNestedArchives)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`delete_nested_archives`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,w.jsx)(U,{$on:m?.deleteNestedArchives??y().deleteNestedArchives,disabled:!m||!(m?.extractNestedArchives??y().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(m?.deleteNestedArchives??y().deleteNestedArchives)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:d(`free_the_archive_s_space_while_extracting`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:d(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,w.jsx)(U,{$on:m?.extractInPlace??y().extractInPlace,disabled:!m,onClick:()=>void $({extractInPlace:!(m?.extractInPlace??y().extractInPlace)}),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(Xi,{children:[d(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,w.jsx)(S,{}),` `,d(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,w.jsxs)(j,{ref:Q(`context-menu`),children:[(0,w.jsx)(A,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>q({id:`context-menu`,label:`context_menu`})}),(0,w.jsxs)(M,{children:[wt.map(e=>{let t=Ba.filter(t=>t.scope===e.id);return t.length===0?null:(0,w.jsx)(F,{children:(0,w.jsxs)(Zi,{children:[(0,w.jsx)(Qi,{children:d(e.label)}),(0,w.jsx)(zi,{children:t.map(e=>(0,w.jsxs)(Bi,{children:[(0,w.jsx)(`input`,{checked:!za.has(e.id),disabled:!m,onChange:()=>void No(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:d(At(e,Z))})]},e.id))})]})},e.id)}),(0,w.jsx)(F,{children:(0,w.jsxs)(Zi,{children:[(0,w.jsx)(Qi,{children:d(`preview`)}),(0,w.jsx)($i,{children:Va.map(e=>(0,w.jsxs)(ea,{children:[(0,w.jsx)(ta,{children:e.icon}),(0,w.jsx)(na,{children:d(At(e,Z))}),e.submenu&&(0,w.jsx)(te,{size:12})]},e.id))})]})})]})]}),(0,w.jsxs)(j,{ref:Q(`shortcuts`),children:[(0,w.jsx)(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>q({id:`shortcuts`,label:`shortcuts`})}),(0,w.jsxs)(M,{children:[Un.map(({id:t,label:n,note:i})=>{let a=Vo(t),o=E?.action===t,s=Uo(t);return(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(n)}),(0,w.jsx)(B,{children:d(i)}),s.length>0&&(0,w.jsx)(qi,{children:d(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:s.join(`, `)})})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(Vi,{children:[a.map((e,n)=>(0,w.jsxs)(Hi,{$conflict:(Ho.get(e)?.length??0)>1,$listening:o&&E.index===n,children:[(0,w.jsx)(Ui,{onClick:()=>Cn({action:t,index:n}),title:d(`click_to_record_this_shortcut_again`),type:`button`,children:o&&E.index===n?wn.length>0?`${Nt(wn)} + …`:d(`press_a_key`):Nt(e)}),(0,w.jsx)(Wi,{onClick:()=>Go(t,n),title:d(`remove`),type:`button`,children:(0,w.jsx)(r,{size:9})})]},e+`-`+n)),a.length===0&&(0,w.jsx)(Gi,{children:d(`none`)}),(0,w.jsx)(Ki,{$listening:o&&E.index<0,onClick:()=>Cn({action:t,index:-1}),title:d(`add`),type:`button`,children:o&&E.index<0?wn.length>0?`${Nt(wn)} + …`:d(`press_a_key`):(0,w.jsx)(e,{size:11})})]})})]},t)}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`reset`)}),(0,w.jsx)(B,{children:d(`back_to_the_default_combination_for_every_action`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void $({shortcuts:Pt(Mt()),globalHotkey:null}),type:`button`,children:[(0,w.jsx)(f,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`memory`),children:[(0,w.jsx)(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(Yr,{children:[(0,w.jsxs)(Xr,{children:[(0,w.jsx)(R,{children:d(`process_memory`)}),(0,w.jsx)(H,{children:_?`${v(_.private)} · ${Fr(_.private,_.available)}`:`—`})]}),(0,w.jsx)(an,{duration:220,floor:2,height:6,radius:3,ratio:_?_.private/Math.max(_.available,1):0,tone:ze(_?_.private/Math.max(_.available,1):0)}),(0,w.jsx)(B,{children:_?d(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:v(_.available),resident:v(_.workingSet)}):d(`reading_the_current_usage`)})]}),(0,w.jsxs)(Yr,{children:[(0,w.jsxs)(Xr,{children:[(0,w.jsx)(R,{children:d(`managed_heap`)}),(0,w.jsx)(H,{children:_?`${v(_.managed)} · ${Fr(_.managed,_.private)}`:`—`})]}),(0,w.jsx)(an,{duration:220,floor:2,height:6,radius:3,ratio:_?_.managed/Math.max(_.private,1):0,tone:`var(--accent-secondary)`}),(0,w.jsx)(B,{children:d(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,w.jsxs)(Yr,{children:[(0,w.jsxs)(Xr,{children:[(0,w.jsx)(R,{children:d(`native_and_runtime`)}),(0,w.jsx)(H,{children:_?`${v(Math.max(0,_.private-_.managed))} · ${Fr(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),(0,w.jsx)(an,{duration:220,floor:2,height:6,radius:3,ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,tone:`var(--accent-primary)`}),(0,w.jsx)(B,{children:d(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`free_memory`)}),(0,w.jsx)(B,{children:d(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void gt().then(Ae),type:`button`,children:[(0,w.jsx)(Ce,{size:13}),d(`trim_now`)]})})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`release_webview_memory`)}),(0,w.jsx)(B,{children:d(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{disabled:Me,onClick:()=>{Pe(!0),xt().finally(()=>Pe(!1))},type:`button`,children:[(0,w.jsx)(Ce,{size:13}),d(`release_now`)]})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`reduce_usage_in_background`)}),(0,w.jsx)(B,{children:d(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.reduceUsageInBackground??y().reduceUsageInBackground,disabled:!m,onClick:()=>void $({reduceUsageInBackground:!(m?.reduceUsageInBackground??y().reduceUsageInBackground)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`automatic_trim`)}),(0,w.jsx)(B,{children:d(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.memoryAutoTrim??y().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??y().memoryAutoTrim)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`heap_threshold_mb`)}),(0,w.jsx)(B,{children:d(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(ii,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??y().memoryTrimThresholdMb})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`check_every_seconds`)}),(0,w.jsx)(B,{children:d(`seconds_between_background_memory_checks`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(ii,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??y().memoryTrimIntervalSeconds})})]}),ka&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`trim_when_hidden_to_the_tray`)}),(0,w.jsx)(B,{children:d(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.memoryTrimOnTray??y().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??y().memoryTrimOnTray)}),type:`button`,children:(0,w.jsx)(W,{})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`overview`),children:[(0,w.jsx)(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>q({id:`overview`,label:`overview`})}),(0,w.jsx)(M,{children:(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`recent_items`)}),(0,w.jsx)(B,{children:d(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(di,{max:50,min:0,onChange:e=>void Ko(Number(e.target.value)),type:`number`,value:m?.recentLimit??y().recentLimit})})]})})]}),(0,w.jsxs)(j,{ref:Q(`gallery`),children:[(0,w.jsx)(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>q({id:`gallery`,label:`gallery`})}),(0,w.jsxs)(M,{children:[(m?.galleryRoots??[]).map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:We(e)}),(0,w.jsx)(B,{children:e})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Ji,{onClick:()=>void ns((m?.galleryRoots??[]).filter(t=>t!==e)),title:d(`stop_scanning_this_folder`),type:`button`,children:(0,w.jsx)(r,{size:12})})})]},e)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`scan_folders`)}),(0,w.jsx)(B,{children:(m?.galleryRoots??[]).length===0?d(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):d(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void rs(),type:`button`,children:[(0,w.jsx)(s,{size:13}),d(`choose_folder`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`icons`),children:[(0,w.jsx)(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>q({id:`icons`,label:`icons`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`use_system_file_icons`)}),(0,w.jsx)(B,{children:d(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,w.jsx)(U,{$on:m?.systemIcons??y().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:(0,w.jsx)(W,{})})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`use_custom_folder_icons`)}),(0,w.jsx)(B,{children:d(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,w.jsx)(U,{$on:m?.customFolderIcons??y().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:(0,w.jsx)(W,{})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`extension-icons`),children:[(0,w.jsx)(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>q({id:`extension-icons`,label:`icons_by_extension`})}),(0,w.jsxs)(M,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:e}),(0,w.jsx)(B,{children:rr(d,t)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ir,{source:t}),(0,w.jsx)(Ji,{onClick:()=>void zo(e,null),title:d(`remove_this_rule`),type:`button`,children:(0,w.jsx)(r,{size:12})})]})]},e)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`add_a_rule`)}),(0,w.jsx)(B,{children:d(`extension_and_the_icon_to_draw_for_it`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(di,{onChange:e=>g(e.target.value),placeholder:`.psd`,spellCheck:!1,value:Se}),(0,w.jsxs)(gi,{children:[(0,w.jsx)(Ji,{onClick:()=>Oe(e=>!e),title:d(`choose_the_icon`),type:`button`,children:(0,w.jsx)(ir,{source:we})}),Ee&&(0,w.jsx)(sn,{allowDefault:!1,onClose:()=>Oe(!1),onPick:e=>{Te(e??`file`),Oe(!1)},value:we})]}),(0,w.jsx)(Ji,{onClick:()=>void is(),title:d(`add_the_rule`),type:`button`,children:(0,w.jsx)(e,{size:13})})]})]})]})]}),(0,w.jsxs)(j,{ref:Q(`folder-index`),children:[(0,w.jsx)(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>q({id:`folder-index`,label:`folder_index`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,w.jsx)(B,{children:d(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,w.jsx)(U,{$on:m?.writeDirectoryIndex??y().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`folder_size_lifetime`)}),(0,w.jsx)(B,{children:d(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(di,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??y().directoryIndexSizeDays})})]}),(0,w.jsxs)(pr,{children:[(0,w.jsxs)(mr,{children:[(0,w.jsx)(R,{children:d(`directory_index_blacklist`)}),(0,w.jsx)(B,{children:d(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,w.jsx)(ki,{children:(m?.directoryIndexBlacklist??[]).map(e=>(0,w.jsxs)(Ai,{children:[(0,w.jsx)(ji,{"aria-label":d(`directory_index_blacklist_rule`),onBlur:fo,onChange:t=>sr({from:e,value:t.target.value}),onFocus:()=>sr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),fo()):e.key===`Escape`&&sr(null)},spellCheck:!1,value:($n?.from===e?$n.value:e)??``}),(0,w.jsx)(tn,{onClick:()=>ho(e),title:d(`remove`),type:`button`,children:(0,w.jsx)(r,{size:10})})]},e))}),(0,w.jsxs)(Ni,{children:[(0,w.jsx)(Pi,{"aria-label":d(`directory_index_blacklist_rule`),onChange:e=>Qr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),po())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Zr}),(0,w.jsxs)(x,{onClick:po,type:`button`,children:[(0,w.jsx)(e,{size:13}),d(`add_the_rule`)]})]}),(0,w.jsxs)(Mi,{children:[(0,w.jsxs)(x,{onClick:go,type:`button`,children:[(0,w.jsx)(f,{size:13}),d(`restore_defaults`)]}),(0,w.jsxs)(x,{onClick:()=>void mo(),type:`button`,children:[(0,w.jsx)(s,{size:13}),d(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??y().writeDirectoryIndex)&&(0,w.jsx)(rn,{lineHeight:1.6,padding:`9px 11px`,size:11,children:nr(d,n?.platform)})]}),(0,w.jsxs)(j,{ref:Q(`files`),children:[(0,w.jsx)(A,{note:`what_the_listings_include`,title:`files`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:d(`show_hidden_files`)}),(0,w.jsxs)(B,{children:[d(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),p?.overridden&&(0,w.jsx)(oi,{disabled:_e,onClick:()=>void Fo(null),type:`button`,children:d(`follow_system`)})]})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ui,{$on:p?.showHidden??!1,children:p?.overridden?tr(d,p.showHidden):d(`follow_system`)}),(0,w.jsx)(U,{$on:p?.showHidden??!1,disabled:!p||_e,onClick:()=>void Fo(!(p?.showHidden??!1)),title:d(`show_hidden_files`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:d(`protected_operating_system_files`)}),(0,w.jsx)(H,{children:tr(d,p?.showSystem)})]})]}),Z&&(0,w.jsx)(Xi,{children:d(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,w.jsxs)(kr,{onClick:()=>On(!0),type:`button`,children:[(0,w.jsx)(ke,{size:13}),d(`open_source_attribution`)]})]}),(0,w.jsxs)(Ar,{"aria-label":d(`settings_sections`),onWheel:Ya,ref:Fa,children:[(0,w.jsx)(jr,{children:d(`sections`)}),(0,w.jsx)(Mr,{children:k.map(({id:e,label:t})=>(0,w.jsxs)(Nr,{$active:aa===e,"data-section":e,onClick:()=>qa(e),type:`button`,children:[(0,w.jsx)(fr,{children:Zn[t]}),(0,w.jsx)(`span`,{children:d(t)})]},e))}),(0,w.jsx)(Pr,{children:d(`changes_are_saved_as_you_make_them`)})]}),En&&(0,w.jsx)(C.Suspense,{fallback:null,children:(0,w.jsx)(zn,{onClose:()=>On(!1)})}),ra&&(0,w.jsx)(Xt,{confirmLabel:d(`restore_defaults`),message:d(`restore_section_to_its_defaults`,{section:d(ra.label)}),onCancel:()=>q(null),onConfirm:()=>{let e=ra;q(null),Xa(e.id)},open:!0,title:d(`restore_defaults`)}),G&&(0,hn.createPortal)((0,w.jsx)(Rr,{children:(0,w.jsxs)(zr,{"aria-modal":`true`,role:`dialog`,children:[(0,w.jsxs)(Br,{children:[(0,w.jsx)(`h2`,{children:d(`software_update`)}),(0,w.jsx)(`p`,{children:P?.latest?d(`version_version`,{version:P.latest}):d(`preparing_the_update`)})]}),(0,w.jsx)(Vr,{children:d(`changelog`)}),G.changelog?(0,w.jsx)(Hr,{onClick:Wr,children:(0,w.jsx)(ie,{source:G.changelog})}):(0,w.jsx)(Ur,{children:G.phase===`changelog`?d(`loading_the_changelog`):d(`the_changelog_could_not_be_loaded`)}),(0,w.jsxs)(Gr,{children:[(0,w.jsx)(`span`,{children:Ir(G,d)}),(0,w.jsx)(`span`,{children:Lr(G)})]}),(0,w.jsx)(Kr,{children:(0,w.jsx)(qr,{$percent:Math.max(0,Math.min(100,G.percent))})}),G.error&&(0,w.jsx)(V,{children:G.error}),(0,w.jsxs)(Jr,{children:[(G.phase===`changelog`||G.phase===`downloading`)&&(0,w.jsxs)(K,{onClick:()=>void wo(),type:`button`,children:[(0,w.jsx)(r,{size:13}),d(`cancel`)]}),G.phase===`ready`&&(0,w.jsxs)(K,{onClick:()=>void To(),type:`button`,children:[(0,w.jsx)(ae,{size:13}),d(`install_update`)]}),G.phase===`installing`&&(0,w.jsxs)(K,{disabled:!0,type:`button`,children:[(0,w.jsx)(f,{size:13}),d(`installing`)]}),(G.phase===`ready`||G.phase===`error`||G.phase===`cancelled`||G.phase===`installing`)&&(0,w.jsxs)(K,{onClick:()=>Yi(null),type:`button`,children:[(0,w.jsx)(r,{size:13}),d(`close`)]})]})]})}),document.body)]}):null}function er({approvalMinutes:e,denialSeconds:t}){let n=je(),[r,i]=(0,C.useState)([]),[a,o]=(0,C.useState)(!1),[s,c]=(0,C.useState)(()=>Date.now());(0,C.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||c(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,C.useEffect)(()=>{let e=()=>void Ut().then(i,()=>i([]));if(e(),g.available)return g.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,C.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&Ut().then(i,()=>void 0)},[s,r]);let l=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await Gt(e,t,n))}finally{o(!1)}},te=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await Wt())}finally{o(!1)}}},ne=async e=>{o(!0);try{i(await Bt(e))}finally{o(!1)}},re=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ie=r.filter(e=>e.state===`allowed`||e.state===`denied`),d=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,w.jsxs)(Zr,{children:[ie.length>0&&(0,w.jsxs)($r,{children:[(0,w.jsxs)(P,{children:[n(`devices`),` · `,ie.length]}),(0,w.jsx)(ni,{disabled:a,onClick:()=>void te(),title:n(`share_access_clear_devices`),type:`button`,children:(0,w.jsx)(ee,{size:13})})]}),ie.length===0&&(0,w.jsx)(Qr,{children:n(`share_access_no_devices`)}),ie.map(r=>(0,w.jsxs)(ei,{children:[(0,w.jsxs)(N,{children:[(0,w.jsx)(ri,{children:r.name||r.address||r.id}),(0,w.jsxs)(P,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,w.jsxs)(P,{title:d(r),children:[re(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:l(r.expiresAt)})]})]}),(0,w.jsxs)(ti,{children:[(0,w.jsx)(Yt,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,w.jsx)(ni,{disabled:a,onClick:()=>void ne(r.id),title:n(`remove`),type:`button`,children:(0,w.jsx)(ee,{size:13})})]})]},r.id))]})}function tr(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function nr(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function rr(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function ir({source:e}){let t=at(e.startsWith(`file:`)?e.slice(5):null);return(0,w.jsx)(Yi,{children:t?(0,w.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,w.jsx)(Dt,{name:e,size:16})})}function ar({path:e,active:t,onSelect:n,onRemove:i}){let a=je(),o=Be(e),s=lt(o?null:e),c=o?e:s,l=Ke(e.split(/[?#]/)[0]);return(0,w.jsxs)(Ti,{children:[(0,w.jsxs)(wi,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,w.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,w.jsx)(`img`,{alt:``,src:c})),l&&(0,w.jsx)(Ei,{children:(0,w.jsx)(Le,{size:11})})]}),(0,w.jsx)(G,{onClick:i,title:a(`remove`),type:`button`,children:(0,w.jsx)(r,{size:9})})]})}function or({value:e,options:n,onChange:r,disabled:i}){let a=je(),[o,s]=(0,C.useState)(null),c=(0,C.useRef)(null);return(0,C.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(fi,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:i,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,w.jsx)(`span`,{children:sr(a,e)}),(0,w.jsx)(pi,{children:(0,w.jsx)(te,{size:11})})]}),o&&(0,hn.createPortal)((0,w.jsx)(mi,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:n.map(n=>(0,w.jsxs)(hi,{$active:n===e,"aria-selected":n===e,onClick:()=>{r(n),s(null)},role:`option`,type:`button`,children:[(0,w.jsx)(`span`,{children:sr(a,n)}),n===e&&(0,w.jsx)(t,{size:11})]},n))}),document.body)]})}function sr(e,t){return t===Jn?e(`system_default`):Yn[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let i=je();return(0,w.jsxs)(ur,{children:[(0,w.jsxs)(`h2`,{children:[(0,w.jsx)(fr,{children:Zn[e]}),i(e),n&&(0,w.jsx)(S,{})]}),t&&(0,w.jsx)(`p`,{children:i(t)}),r&&(0,w.jsx)(dr,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,w.jsx)(f,{size:12})})]})}var cr=p.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,lr=p.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,j=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,ur=p.header`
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
`,dr=p.button`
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
`,fr=p.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,M=p.div`
    display: flex;
    flex-direction: column;
    ${Ae}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,pr=p.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,mr=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,hr=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,gr=p.button`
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
`,_r=p.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,vr=p.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,yr=p.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,br=p.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,xr=p.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,Sr=p.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,Cr=p.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wr=p.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,Tr=p(tn)`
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
`,Er=p.button`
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
`,Dr=p.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Or=p(b)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,kr=p.button`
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
`,Ar=p.nav`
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
`,jr=p.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${on}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Mr=p.div`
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
`,Nr=p.button`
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

    ${({$active:e})=>e&&Pe`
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
`,Pr=p.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Fr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Ir(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function Lr(e){return e.total>0?`${v(e.downloaded)} / ${v(e.total)}`:e.downloaded>0?v(e.downloaded):``}var Rr=p.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,zr=p.div`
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
`,Br=p.div`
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
`,Vr=p.span`
    margin-top: 4px;
    ${on}
`,Hr=p.div`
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
`,Ur=p.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Wr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),de(t.href))}var Gr=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Kr=p.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,qr=p.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Jr=p.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Yr=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Xr=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Zr=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Qr=p.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,$r=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,ei=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ti=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,ni=p(tn)`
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
`,N=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ri=p.span`
    color: var(--text-primary);
    font-size: 12px;
`,P=p.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,ii=p(b)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,ai=p(b)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,F=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,I=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,L=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,R=p.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,z=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,B=p.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,V=p.span`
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
`,H=p.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,oi=p.button`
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
`,si=p(b)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ci=p(x)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,li=p.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ui=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,U=p.button`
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
`,W=p.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,di=p(b)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,fi=p.button`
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
`,pi=p.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,mi=p.div`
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
`,hi=p.button`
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
`,gi=p.span`
    position: relative;
    display: inline-flex;
`,_i=p.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,vi=p.button`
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
`,yi=p(Qt)`
    width: 150px;
`,bi=p.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,xi=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Si=p.span`
    ${on}
    letter-spacing: 0.1em;
`,Ci=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,wi=p.button`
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
`,Ti=p.div`
    position: relative;
    width: 102px;
    height: 58px;
`,G=p.button`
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
`,Ei=p.span`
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
`,Di=p.button`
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
`,Oi=p.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,ki=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Ai=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ji=p.input`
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
`,Mi=p.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Ni=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Pi=p($t)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Fi=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ii=p.button`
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
`,Li=p(b)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Ri=p.div`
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
`,zi=p.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Bi=p.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Vi=p.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Hi=p.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Ui=p.button`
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
`,Wi=p.button`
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
`,Gi=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Ki=p.button`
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
`,qi=p.span`
    font-size: 10px;
    color: #fbbf24;
`,K=p(x)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Ji=p.button`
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
`,Yi=p.span`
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
`,Xi=p.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,Zi=p.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,Qi=p.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,$i=p.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${Oe}
`,ea=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,ta=p.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,na=p.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{$n as SettingsView};