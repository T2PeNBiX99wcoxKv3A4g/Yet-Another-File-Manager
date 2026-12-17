const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-ClZcuTf4.js","assets/panel-C2XFgkgh.js","assets/buttons-CjnqyUoR.js","assets/dialog-C_FtLOEk.js"])))=>i.map(i=>d[i]);
import{$t as e,Bt as t,D as n,Dt as r,F as i,G as a,Gt as o,Ht as s,It as c,J as l,Jt as ee,Kt as te,L as u,Nt as ne,O as re,Rt as ie,St as d,T as ae,Tt as f,Ut as oe,V as se,Vt as ce,Wt as le,Xt as ue,Y as de,Yt as fe,Z as pe,Zt as me,_n as he,cn as ge,ct as p,ft as _e,gn as m,it as ve,k as h,ln as ye,lt as g,mt as be,ot as xe,pn as _,pt as Se,q as Ce,qt as we,r as Te,s as Ee,st as De,t as Oe,un as v,ut as ke,v as Ae,vn as je,vt as Me,wt as y,xn as Ne,xt as Pe,yt as Fe}from"./panel-C2XFgkgh.js";import{H as Ie,L as Le,O as Re,P as ze,a as Be,d as Ve,g as He,i as Ue,k as We,n as Ge,t as Ke,w as qe,x as Je,y as Ye}from"./theme-BeRxJJcw.js";import{G as Xe,H as b,K as Ze,L as Qe,Q as $e,U as et,W as tt,Y as nt,Z as rt,ft as it,h as at,o as ot,ot as st,pt as ct,q as lt,tt as ut}from"./files-oXH4124p.js";import{_ as dt,d as ft,f as pt,g as mt,h as ht,i as gt,l as _t,m as vt,o as yt,p as bt,s as xt,t as St,u as Ct}from"./main-BtjU8cxz.js";import{A as wt,B as Tt,F as Et,I as Dt,J as Ot,K as kt,M as At,P as jt,V as Mt,W as Nt,X as Pt,Y as Ft,a as It,b as Lt,c as Rt,g as zt,h as Bt,i as Vt,j as Ht,l as Ut,n as Wt,v as Gt,x as Kt}from"./share-0LR6iuuV.js";import{n as qt,r as Jt,s as Yt}from"./viewColumns-dKkBpe2I.js";import{t as Xt}from"./ConfirmDialog-B3zu898o.js";import{t as Zt}from"./textSearch-BjuuGntT.js";import{a as Qt,i as x,n as $t,o as en}from"./inputs-D-E-QWJJ.js";import{a as tn,o as S}from"./buttons-CjnqyUoR.js";import{l as nn,n as rn,o as an,s as on}from"./atoms-bhPFQihN.js";import{t as sn}from"./IconPicker-DWvSLvQ6.js";import{a as cn,i as ln,t as un}from"./TagPicker-vxfg08e-.js";import{n as dn,o as fn,t as pn}from"./concepts-CWJ2Eqdw.js";import{t as C}from"./GlobalTag-CkHuH53y.js";var w=Ne(je(),1),mn=Ie();async function hn(){return _.available?(await _.request(`app.tags`)).tags:[]}async function gn(e){return!_.available||!e?!1:(await _.request(`app.tags.delete`,{name:e})).ok}async function _n(e,t){return!_.available||!e?[]:(await _.request(`app.tags.create`,{name:e,color:t})).tags}async function vn(e,t){return!_.available||!e?!1:(await _.request(`app.tags.color`,{name:e,color:t})).ok}async function yn(e,t){return!_.available||!e||!t?!1:(await _.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var T=v(),E=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],bn=5256e3,D=1;function xn({minutes:e,disabled:t,onChange:n}){let r=ye(),[i,a]=(0,w.useState)(()=>Sn(e)),[o,s]=(0,w.useState)(()=>Cn(e,Sn(e))),[c,l]=(0,w.useState)(!1);(0,w.useEffect)(()=>{if(c)return;let t=Sn(e);a(t),s(Cn(e,t))},[e,c]);let ee=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(bn,Math.max(D,r*e.minutes)))};return(0,T.jsxs)(wn,{children:[(0,T.jsx)(Tn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(bn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),ee(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,T.jsx)(Yt,{disabled:t,onChange:e=>{let t=E.find(t=>t.id===e)??E[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),ee(t,r)},options:E.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function Sn(e){for(let t=E.length-1;t>=0;t--)if(e%E[t].minutes===0)return E[t];return E[0]}function Cn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var wn=m.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,Tn=m(x)`
    width: 72px;
    font-size: 12px;
`;function En({value:e,fonts:t,defaultLabel:r,sample:i,disabled:a,onChange:o}){let s=ye(),[c,l]=(0,w.useState)(null),[ee,te]=(0,w.useState)(``),u=(0,w.useRef)(null),ne=(0,w.useRef)(null),re=(0,w.useMemo)(()=>{let e=ee.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,ee]);nn(u,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,w.useEffect)(()=>{c&&ne.current?.focus()},[c]);let ie=()=>{if(c){l(null);return}let e=u.current?.getBoundingClientRect();if(!e)return;te(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},d=e=>{o(e),l(null)};return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(Dn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ie,ref:u,type:`button`,children:[(0,T.jsx)(On,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??r}),(0,T.jsx)(kn,{children:`▾`})]}),c&&(0,mn.createPortal)((0,T.jsxs)(An,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,T.jsxs)(jn,{children:[(0,T.jsx)(f,{size:12}),(0,T.jsx)(O,{onChange:e=>te(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:ee})]}),(0,T.jsxs)(Mn,{children:[(0,T.jsxs)(Nn,{$active:!e,"aria-selected":!e,onClick:()=>d(null),role:`option`,type:`button`,children:[(0,T.jsxs)(Fn,{children:[r,` `,(0,T.jsx)(Ln,{children:s(`default_2`)})]}),!e&&(0,T.jsx)(n,{size:11})]}),re.map(t=>(0,T.jsxs)(Nn,{$active:e===t,"aria-selected":e===t,onClick:()=>d(t),role:`option`,type:`button`,children:[(0,T.jsxs)(Pn,{children:[(0,T.jsx)(Fn,{children:t}),(0,T.jsx)(In,{style:{fontFamily:`"${t}"`},children:i})]}),e===t&&(0,T.jsx)(n,{size:11})]},t)),re.length===0&&(0,T.jsx)(Rn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var Dn=m.button`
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
`,On=m.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kn=m.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,An=m.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Ee}
`,jn=m.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,O=m.input`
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
`,Mn=m.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,Nn=m.button`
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
`,Pn=m.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Fn=m.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,In=m.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Ln=m.span`
    color: var(--text-muted);
    font-size: 10px;
`,Rn=m.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,zn=(0,w.lazy)(()=>St(()=>import(`./AttributionDialog-ClZcuTf4.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3]))),Bn=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),Vn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Hn=`globalHotkey`,Un=[...Vn,{id:Hn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Wn=`en`,Gn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Kn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],qn=new Date(2026,10,5,16,8).getTime(),Jn=`system`,Yn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Xn=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),Zn={application:(0,T.jsx)(pe,{size:13}),share_access:(0,T.jsx)(r,{size:13}),startup:(0,T.jsx)(Pe,{size:13}),fonts:(0,T.jsx)(de,{size:13}),time_format:(0,T.jsx)(h,{size:13}),updates:(0,T.jsx)(y,{size:13}),colors:(0,T.jsx)(be,{size:13}),background:(0,T.jsx)(Fe,{size:13}),safety:(0,T.jsx)(g,{size:13}),tags:(0,T.jsx)(ne,{size:13}),files_view:(0,T.jsx)(p,{size:13}),context_menu:(0,T.jsx)(ke,{size:13}),shortcuts:(0,T.jsx)(xe,{size:13}),memory:(0,T.jsx)(u,{size:13}),overview:(0,T.jsx)(_e,{size:13}),gallery:(0,T.jsx)(ae,{size:13}),icons:(0,T.jsx)(ve,{size:13}),icons_by_extension:(0,T.jsx)(Ce,{size:13}),folder_index:(0,T.jsx)(Se,{size:13}),files:(0,T.jsx)(a,{size:13})},Qn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function $n({appInfo:r,focusSection:a,onSettingsChanged:u,find:ne,onSearchMatches:ae}){let f=ye(),[de,he]=(0,w.useState)([]),[p,_e]=(0,w.useState)(null),[m,ve]=(0,w.useState)(!1),[h,g]=(0,w.useState)(null),be=e(Be(h?.themeMode)),[xe,_]=(0,w.useState)(``),[Ce,Te]=(0,w.useState)(`file`),[Ee,Oe]=(0,w.useState)(!1),[v,ke]=(0,w.useState)(null),[je,Ne]=(0,w.useState)(!1),[Fe,Ie]=(0,w.useState)(xt),[We,it]=(0,w.useState)(!1),[ct,St]=(0,w.useState)(null),[Dt,Bt]=(0,w.useState)(null),[Ut,Wt]=(0,w.useState)(null),[Gt,Qt]=(0,w.useState)(!1),[x,$t]=(0,w.useState)(null),[nn,on]=(0,w.useState)(!1),[E,bn]=(0,w.useState)(null),[D,Sn]=(0,w.useState)(null),[Cn,wn]=(0,w.useState)(``),[Tn,Dn]=(0,w.useState)(!1),[On,kn]=(0,w.useState)([]),[An,jn]=(0,w.useState)(null),[O,Mn]=(0,w.useState)(!1),[Nn,Pn]=(0,w.useState)(null),[Fn,In]=(0,w.useState)(``),[Ln,Rn]=(0,w.useState)(un),[Vn,Yn]=(0,w.useState)(null),[$n,sr]=(0,w.useState)(null),[ur,dr]=(0,w.useState)(``),[Zr,Qr]=(0,w.useState)(``),[$r,ei]=(0,w.useState)(null),[ti,ni]=(0,w.useState)({}),[N,ri]=(0,w.useState)(null),[P,fi]=(0,w.useState)(null),[pi,mi]=(0,w.useState)(!1),[hi,Ti]=(0,w.useState)(null),[G,Yi]=(0,w.useState)(null),[ra,q]=(0,w.useState)(null),ia=(0,w.useRef)(!1),[aa,oa]=(0,w.useState)(k[0].id),[sa,ca]=(0,w.useState)([]),[la,ua]=(0,w.useState)(null),[da,fa]=(0,w.useState)(``),[pa,ma]=(0,w.useState)(!1),[ha,ga]=(0,w.useState)(null),[_a,va]=(0,w.useState)(null),[ya,ba]=(0,w.useState)(``),[xa,Sa]=(0,w.useState)(null),[Ca,wa]=(0,w.useState)(null),[Ta,Ea]=(0,w.useState)(null),[Da,Oa]=(0,w.useState)(!1),[ka,Aa]=(0,w.useState)(!1),[ja,Ma]=(0,w.useState)(``),Na=(0,w.useRef)(null),Pa=(0,w.useRef)({}),Fa=(0,w.useRef)(null),Ia=h!==null,J=(0,w.useRef)(null),Y=(0,w.useRef)(0),La=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=h?.defaultView??ot(),Ra=h?.themePresets??[],Z=r?.platform===`windows`,za=new Set(h?.contextMenuHidden??[]),Ba=Ht(Z),Va=Ba.filter(e=>e.scope!==`folder`&&!za.has(e.id)),Ha=Z?Dt?Dt.registered&&Dt.pathMatches:!1:h?.archiveHandler??b().archiveHandler,Ua=Dt?.registered??h?.archiveHandler??b().archiveHandler,Wa=Z?Ut?Ut.registered&&Ut.pathMatches:!1:h?.defaultFileManager??b().defaultFileManager,Ga=Z?Fe.registered&&Fe.pathMatches:h?.linksEnabled??b().linksEnabled;Zt(Na,ne??null,`section`,ae??(()=>void 0),[h]),(0,w.useEffect)(()=>{if(!Ia)return;let e=Na.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=k[0].id,a=i;for(let{id:e}of k){let t=Pa.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?oa(a):oa(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of k){let t=Pa.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[Ia]);let Q=e=>t=>{Pa.current[e]=t},Ka=()=>{if(Y.current!==0)return;let e=()=>{let t=Na.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?k[n.index]?.id:void 0,i=r?Pa.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let ee=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*ee,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},qa=e=>{let t=Na.current,n=Pa.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(La(),Jt(t),oa(e)):(Jt(t),J.current={index:k.findIndex(t=>t.id===e),top:r},oa(e),Ka())};(0,w.useEffect)(()=>{if(!Ia)return;let e=Fa.current,t=e?.querySelector(`[data-section="${aa}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[aa,Ia]),(0,w.useEffect)(()=>{if(!Ia)return;let e=Na.current;if(!e)return;let t=()=>{La(),Jt(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&Fa.current?.contains(t)||La()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||Fa.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||Fa.current?.contains(r))||Xn.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),La(),Jt(e)}},[Ia]);let Ja=(0,w.useRef)(0),Ya=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Ja.current)return;Ja.current=r+220;let i=J.current?.index??k.findIndex(e=>e.id===aa),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&qa(k[a].id)};(0,w.useEffect)(()=>{Ia&&a&&qa(a)},[a,Ia]),(0,w.useEffect)(()=>{ge().then(e=>he(e.available),()=>he([]))},[]),(0,w.useEffect)(()=>{yt().then(ca,()=>ca([]))},[]),(0,w.useEffect)(()=>{ft().then(wa,()=>wa(null))},[]),(0,w.useEffect)(()=>{let e=e=>Aa(e.available);return s().then(e,()=>Aa(!1)),pt(e)},[]),(0,w.useEffect)(()=>{oe().then(fi,()=>void 0)},[]),(0,w.useEffect)(()=>{at().then(_e,()=>_e(null)),lt().then(g,()=>g(null)),Ct().then(Ie,()=>Ie(xt)),et().then(Bt,()=>Bt(null)),tt().then(Wt,()=>Wt(null)),hn().then(kn,()=>kn([]))},[]),(0,w.useEffect)(()=>{let e=()=>{document.hidden||_t().then(ke,()=>ke(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!h)return;let t={...h,...e},n=Object.keys(e);n.every(e=>t[e]===h[e])||(g(t),n.some(e=>Bn.has(e)&&t[e]!==h[e])&&st(),g(await rt(t)),u())},Xa=async e=>{if(!h)return;if(e===`startup`){await ts(`none`),await $({startHidden:!1});return}let t=Qn[e];if(!t?.length)return;let n=await Ze(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Za=e=>e?h?.backgroundLooks[e]??null:null,Qa=e=>{let t=Za(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},$a=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},eo=e=>{h&&$({backgroundSource:e,backgroundLooks:$a(h),...Qa(e)})},to=e=>{h&&$({...e,backgroundLooks:$a({...h,...e})})},no=()=>{if(!h)return;let e={...h.backgroundLooks};h.backgroundSource&&delete e[h.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},ro=async e=>{let t=await jt(e);if(!t||!h)return;let n=h.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:$a(h),...Qa(r)})},io=async()=>{let e=ja.trim();if(!h||!Re(e))return;let t=h.backgroundCustom,n=`url:${e}`;Ma(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:$a(h),...Qa(n)})},ao=e=>{if(!h)return;let t=h.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:h.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:$a(h),...Qa(null)}:{}})},oo=async()=>{if(!h)return;let e=await Et();if(!e)return;let t=r?.platform===`windows`?`\\`:`/`,n=`${e.replace(/[\\/]+$/,``)}${t}**`;h.protectedPaths.includes(n)||await $({protectedPaths:[...h.protectedPaths,n]})},so=()=>{let e=ur.trim();h&&e&&!h.protectedPaths.includes(e)&&(dr(``),$({protectedPaths:[...h.protectedPaths,e]}))},co=()=>{if(!h||!Vn)return;let e=Vn.value.trim(),t=Vn.from;Yn(null),e.length!==0&&e!==t&&$({protectedPaths:h.protectedPaths.map(n=>n===t?e:n)})},lo=e=>{h&&$({protectedPaths:h.protectedPaths.filter(t=>t!==e)})},uo=async()=>{let e=await Xe();e.length>0&&await $({protectedPaths:e})},fo=()=>{if(!h||!$n)return;let e=$n.value.trim(),t=$n.from;sr(null),e&&e!==t&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.map(n=>n===t?e:n)})},po=()=>{let e=Zr.trim();h&&e&&!h.directoryIndexBlacklist.includes(e)&&(Qr(``),$({directoryIndexBlacklist:[...h.directoryIndexBlacklist,e]}))},mo=async()=>{if(!h)return;let e=await Et();if(!e)return;let t=r?.platform===`windows`?`\\`:`/`,n=`${e.replace(/[\\/]+$/,``)}${t}**`;h.directoryIndexBlacklist.includes(n)||await $({directoryIndexBlacklist:[...h.directoryIndexBlacklist,n]})},ho=e=>{h&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.filter(t=>t!==e)})},go=async()=>{let e=await Ze();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},_o=()=>{if(!h||$r===null)return;let e=$r.trim()||b().timeFormatPattern;ei(null),e!==h.timeFormatPattern&&$({timeFormatPattern:e})},vo=Ue(h?.accentColor,Ke),yo=Ue(h?.secondaryColor,Ge),bo=(e,t)=>{h&&(cn(e),cn(t),$({accentColor:e,secondaryColor:t}))},xo=async()=>{mi(!0),Ti(null);try{fi(await ce())}catch{Ti(f(`could_not_check_for_updates`))}finally{mi(!1)}},So=async()=>{if(Z){ia.current=!1,Ti(null),Yi({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await ue();e.ok||Co(e.error??``)}catch(e){Co(Ye(e))}}},Co=e=>Yi(t=>t&&{...t,phase:`error`,error:e}),wo=()=>{Yi(null),t().catch(e=>Ti(Ye(e)))},To=async()=>{Yi(e=>e&&{...e,phase:`installing`});try{let e=await le();e.ok||Co(e.error??f(`the_update_failed`))}catch(e){Co(Ye(e))}};(0,w.useEffect)(()=>te(e=>Yi(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,w.useEffect)(()=>o(e=>Yi(t=>t&&{...t,changelog:e.text})),[]),(0,w.useEffect)(()=>{G?.phase!==`ready`||ia.current||(ia.current=!0,To())},[G?.phase]);let Eo=async()=>{if(!h||!N)return;let e=N.name.trim()||`${N.accent.toUpperCase()} / ${N.secondary.toUpperCase()}`,t=[...h.themePresets,{name:e,accent:N.accent,secondary:N.secondary}];ri(null),await $({themePresets:t})},Do=async e=>{h&&await $({themePresets:h.themePresets.filter((t,n)=>n!==e)})},Oo=async()=>{let e=Fn.trim();if(e&&!O){Mn(!0),Pn(null);try{kn(await _n(e,Ln)),In(``)}catch{Pn(f(`could_not_add_the_tag`))}finally{Mn(!1)}}},ko=async(e,t)=>{kn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await vn(e,t)||Pn(f(`could_not_change_the_tag_s_color`))},Ao=async e=>{if(O)return;Mn(!0),Pn(null);let t=await gn(e);kn(await hn()),t||Pn(`"${e}" is still used by a folder whose index could not be updated.`),Mn(!1)},jo=async()=>{let e=An;if(!e||O)return;let t=e.value.trim();t.length===0||t===e.name?jn(null):(Mn(!0),Pn(null),await yn(e.name,t)?(kn(await hn()),jn(null)):Pn(`Could not rename "${e.name}".`),Mn(!1))},Mo=async e=>{let t=new Set(X.columns??ot().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=qt.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},No=async e=>{if(!h)return;let t=h.contextMenuHidden.includes(e)?h.contextMenuHidden.filter(t=>t!==e):[...h.contextMenuHidden,e];await $({contextMenuHidden:t})},Po=async()=>{if(We)return;let e=!Ga;it(!0),St(null);try{let t=await ht(e),n=t.registered&&t.pathMatches;Ie(t),g(e=>e&&{...e,linksEnabled:n}),u(),n!==e&&St(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{St(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{it(!1)}},Fo=async e=>{if(!m){ve(!0);try{_e(await Qe(e)),u()}finally{ve(!1)}}},Io=async()=>{if(nn||!h)return;let e=!Wa;on(!0),bn(null);try{let t=await $e(e);Wt(t);let n=Z?t.registered&&t.pathMatches:e;g(e=>e&&{...e,defaultFileManager:n}),u(),Z&&n!==e&&bn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{bn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{on(!1)}},Lo=async()=>{if(!Gt){Qt(!0),$t(null);try{let e=await nt();Bt(e);let t=e.registered&&e.pathMatches;g(e=>e&&{...e,archiveHandler:t}),u(),t||$t(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{$t(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{Qt(!1)}}},Ro=async()=>{if(!Gt){Qt(!0),$t(null);try{let e=await ut();Bt(e),g(e=>e&&{...e,archiveHandler:!1}),u(),e.registered&&$t(`The registration is still there. Try turning it off again.`)}catch{$t(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{Qt(!1)}}},zo=async(e,t)=>{if(!h)return;let n={...h.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,w.useEffect)(()=>{Vt().then(ga,()=>void 0)},[]);let Bo=kt(h?.shortcuts),Vo=e=>e===Hn?Ot(h?.globalHotkey):Bo[e],Ho=(0,w.useMemo)(()=>{let e=new Map;for(let{id:t}of Un)for(let n of t===Hn?Ot(h?.globalHotkey):Bo[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[Bo,h?.globalHotkey]),Uo=e=>{let t=new Set;for(let n of Vo(e))for(let r of Ho.get(n)??[]){if(r===e)continue;let n=Un.find(e=>e.id===r);n&&t.add(f(n.label))}return[...t]},Wo=(e,t)=>{$(e===Hn?{globalHotkey:t.length>0?Ft(t):null}:{shortcuts:{...h?.shortcuts,[e]:Ft(t)}})},Go=(e,t)=>{let n=[...Vo(e)];n.splice(t,1),Wo(e,n)};(0,w.useEffect)(()=>{if(!D)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Vo(D.action)];D.index>=0?t[D.index]=e:t.includes(e)||t.push(e),Sn(null),wn(``),Wo(D.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){Sn(null),wn(``);return}if(e(n.key)){D.action===`openInNewTab`?t(Tt(n)):wn(Tt(n));return}let r=Tt(n);r&&t(r)},r=t=>{e(t.key)&&wn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[D,h]);let Ko=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},qo=(e,t)=>{let n=t??ti[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};ni(t=>({...t,[e]:void 0})),$(i)},Jo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;ua(null),await $({sharePortMode:`custom`,sharePort:n}),await Kt(n,`custom`)},Yo=async e=>{let t=e===`custom`,n=t?h?.sharePort??b().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await Kt(n,t?`custom`:`random`)};(0,w.useEffect)(()=>{It().then(ma,()=>void 0)},[]);let Xo=async()=>{da.length!==0&&(ma(await Lt(da)),fa(``))},Zo=async()=>{ma(await Lt(null))},Qo=async()=>{let e=await jt([`.pfx`,`.p12`]);e&&(va(e),ba(``),Sa(null))},$o=async()=>{if(_a)try{ga(await Rt(_a,ya.length>0?ya:null)),va(null),ba(``),Sa(null)}catch(e){Sa(Ye(e))}},es=async()=>{try{ga(await zt()),Sa(null)}catch(e){Sa(Ye(e))}},ts=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;Oa(!0),Ea(null);try{let e=await mt(t);wa(e),Ea(e.error),e.error||await $({startupMode:t})}finally{Oa(!1)}},ns=async e=>{await $({galleryRoots:e.length>0?e:null})},rs=async()=>{let e=await Et(),t=h?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await ns([...t,e])},is=async()=>{let e=xe.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await zo(e,Ce),_(``))},as=async(e,t)=>{let n={...h?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return h?(0,T.jsxs)(cr,{children:[(0,T.jsxs)(lr,{ref:Na,children:[(0,T.jsxs)(j,{ref:Q(`application`),children:[(0,T.jsx)(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>q({id:`application`,label:`application`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`version`)}),(0,T.jsx)(H,{children:r?`v${r.version}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`platform`)}),(0,T.jsx)(H,{children:r?.platform??`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`language`)}),(0,T.jsx)(B,{children:f(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(or,{disabled:!h,onChange:e=>void $({language:e}),options:[Jn,...de.length>0?de:[Wn]],value:h?.language??Wn})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`picker_window_size`)}),(0,T.jsx)(B,{children:f(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(di,{inputMode:`numeric`,onBlur:e=>qo(`width`,e.currentTarget.value),onChange:e=>ni(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ti.width??String(h?.pickerWindowWidth??b().pickerWindowWidth)}),(0,T.jsx)(H,{children:`×`}),(0,T.jsx)(di,{inputMode:`numeric`,onBlur:e=>qo(`height`,e.currentTarget.value),onChange:e=>ni(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ti.height??String(h?.pickerWindowHeight??b().pickerWindowHeight)})]})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`windows_properties`)}),(0,T.jsx)(B,{children:f(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:h?.systemPropertiesSheet??b().systemPropertiesSheet,disabled:!h,onClick:()=>void $({systemPropertiesSheet:!h?.systemPropertiesSheet}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`web_server_port`)}),(0,T.jsx)(B,{children:f(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Yt,{disabled:!h,onChange:e=>void Yo(e),options:[{value:`random`,label:f(`random`)},{value:`custom`,label:f(`custom_port`)}],value:h?.sharePortMode??b().sharePortMode,width:160})})]}),h?.sharePortMode===`custom`&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`custom_port`)}),(0,T.jsx)(B,{children:f(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(di,{inputMode:`numeric`,onBlur:e=>void Jo(e.currentTarget.value),onChange:e=>ua(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:la??(h?.sharePort?String(h.sharePort):``)})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`link_paths`)}),(0,T.jsx)(B,{children:f(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Yt,{disabled:!h,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:f(`relative`)},{value:`absolute`,label:f(`absolute`)}],value:h?.linkPathMode??b().linkPathMode,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`open_yafm_links`)}),(0,T.jsx)(B,{children:f(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Fe.registered&&!Fe.pathMatches&&(0,T.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Fe.registeredPath??`?`})}),ct&&(0,T.jsx)(V,{children:ct})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ui,{$on:Ga,children:f(Ga?`active`:`off`)}),(0,T.jsx)(U,{$on:Ga,disabled:We,onClick:()=>void Po(),title:f(Ga?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`use_as_the_default_file_manager`)}),(0,T.jsx)(B,{children:f(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Ut?.registered&&!Ut.pathMatches&&(0,T.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Ut.registeredPath??`?`})}),E&&(0,T.jsx)(V,{children:E})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ui,{$on:Wa,children:f(Wa?`active`:`off`)}),(0,T.jsx)(U,{$on:Wa,disabled:!h||nn,onClick:()=>void Io(),title:f(Wa?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`open_archives_with_this_app`)}),(0,T.jsx)(B,{children:f(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,T.jsx)(B,{children:f(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),Dt?.registered&&!Dt.pathMatches&&(0,T.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Dt.registeredPath??`?`})}),x&&(0,T.jsx)(V,{children:x})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ui,{$on:Ha,children:f(Ha?`active`:`off`)}),(0,T.jsxs)(K,{disabled:!h||Gt||Ha,onClick:()=>void Lo(),type:`button`,children:[(0,T.jsx)(Ae,{size:13}),f(`register`)]}),r?.platform===`windows`&&(0,T.jsxs)(K,{onClick:()=>void fe(`ms-settings:defaultapps`),type:`button`,children:[(0,T.jsx)(pe,{size:13}),f(`default_apps`)]}),(0,T.jsxs)(ci,{disabled:!h||Gt||!Ua,onClick:()=>void Ro(),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`unregister`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reopen_the_tabs_that_were_open`)}),(0,T.jsx)(B,{children:f(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,T.jsx)(U,{$on:h?.restoreTabs??b().restoreTabs,disabled:!h,onClick:()=>void $({restoreTabs:!h?.restoreTabs}),type:`button`,children:(0,T.jsx)(W,{})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`share-access`),children:[(0,T.jsx)(A,{note:`share_access_note`,title:`share_access`,onReset:()=>q({id:`share-access`,label:`share_access`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`share_access_require_approval`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`share_access_note`)})]}),(0,T.jsx)(U,{$on:h?.shareAccessEnabled??b().shareAccessEnabled,disabled:!h,onClick:()=>void $({shareAccessEnabled:!(h?.shareAccessEnabled??b().shareAccessEnabled)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(I,{children:(0,T.jsx)(R,{children:f(`share_access_approval_minutes`)})}),(0,T.jsx)(L,{children:(0,T.jsx)(ii,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:h?.shareApprovalMinutes??b().shareApprovalMinutes})})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(I,{children:(0,T.jsx)(R,{children:f(`share_access_denial_seconds`)})}),(0,T.jsx)(L,{children:(0,T.jsx)(ii,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:h?.shareDenialSeconds??b().shareDenialSeconds})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:(0,T.jsx)(R,{children:f(`password`)})}),(0,T.jsx)(B,{children:f(`share_access_password_note`)}),pa&&(0,T.jsx)(B,{children:f(`share_access_password_is_set`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ai,{autoComplete:`new-password`,onChange:e=>fa(e.target.value),placeholder:f(`password`),type:`password`,value:da}),(0,T.jsxs)(K,{disabled:da.length===0,onClick:()=>void Xo(),type:`button`,children:[(0,T.jsx)(n,{size:13}),f(`save`)]}),pa&&(0,T.jsxs)(ci,{onClick:()=>void Zo(),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`clear`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`share_access_https`)}),(0,T.jsx)(B,{children:f(`share_access_https_note`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ui,{$on:h?.shareHttps??b().shareHttps,children:h?.shareHttps?f(`active`):f(`off`)}),(0,T.jsx)(U,{$on:h?.shareHttps??b().shareHttps,disabled:!h,onClick:()=>void $({shareHttps:!(h?.shareHttps??b().shareHttps)}),title:h?.shareHttps?f(`share_access_https_off`):f(`share_access_https_on`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`share_access_certificate`)}),(0,T.jsx)(B,{children:ha?`${ha.subject} · ${f(`share_access_expires`)}: ${new Date(ha.expiresAt).toLocaleString()}`:f(`share_access_certificate_self_signed`)}),ha&&(0,T.jsx)(B,{children:ha.selfSigned?f(`share_access_certificate_self_signed`):f(`share_access_certificate_imported`)}),xa&&(0,T.jsx)(V,{children:xa})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(S,{onClick:()=>void Qo(),type:`button`,children:f(`share_access_import_certificate`)}),(0,T.jsx)(S,{onClick:()=>void es(),type:`button`,children:f(`share_access_reset_certificate`)})]})]}),_a&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`password`)}),(0,T.jsx)(B,{children:_a})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ai,{autoComplete:`off`,onChange:e=>ba(e.target.value),placeholder:f(`password`),type:`password`,value:ya}),(0,T.jsx)(S,{onClick:()=>void $o(),type:`button`,children:f(`ok`)}),(0,T.jsx)(S,{onClick:()=>va(null),type:`button`,children:f(`cancel`)})]})]}),(0,T.jsx)(F,{children:(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:(0,T.jsx)(R,{children:f(`devices`)})}),(0,T.jsx)(B,{children:f(`share_access_devices_note`)})]})}),(0,T.jsx)(er,{approvalMinutes:h?.shareApprovalMinutes??b().shareApprovalMinutes,denialSeconds:h?.shareDenialSeconds??b().shareDenialSeconds})]})]}),(0,T.jsxs)(j,{ref:Q(`startup`),children:[(0,T.jsx)(A,{note:ka?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>q({id:`startup`,label:`startup`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`start_with_the_computer`)}),(0,T.jsx)(B,{children:f(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),Ta&&(0,T.jsx)(V,{children:Ta}),Ca&&!Ca.supported&&(0,T.jsx)(V,{children:f(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Yt,{disabled:!h||Da||Ca!==null&&!Ca.supported,onChange:e=>void ts(e),options:[{value:`none`,label:f(`none`)},{value:`shortcut`,label:f(`shortcut`)},{value:`task`,label:f(`scheduled_task`)}],value:Ca?.mode??h?.startupMode??b().startupMode,width:170})})]}),ka&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`start_hidden_in_the_tray`)}),(0,T.jsx)(B,{children:f(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:h?.startHidden??b().startHidden,disabled:!h,onClick:()=>void $({startHidden:!h?.startHidden}),type:`button`,children:(0,T.jsx)(W,{})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`fonts`),children:[(0,T.jsx)(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>q({id:`fonts`,label:`fonts`})}),(0,T.jsxs)(M,{children:[gt.map(e=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(e.label)}),(0,T.jsx)(B,{children:f(`falls_back_to_font_until_another_family_is_chosen`,{font:f(e.fallback)})})]}),(0,T.jsx)(L,{children:(0,T.jsx)(En,{defaultLabel:f(e.fallback),disabled:!h,fonts:sa,onChange:t=>void as(e.id,t),sample:e.sample,value:h?.fonts?.[e.id]??null})})]},e.id)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reset`)}),(0,T.jsx)(B,{children:f(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,T.jsx)(y,{size:13}),f(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`time`),children:[(0,T.jsx)(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>q({id:`time`,label:`time_format`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(pr,{children:[(0,T.jsxs)(mr,{children:[(0,T.jsx)(R,{children:f(`format`)}),(0,T.jsx)(B,{children:f(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,T.jsx)(Fi,{children:Kn.map(e=>(0,T.jsx)(Ii,{$active:(h?.timeFormat??b().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:f(e.label)},e.id))}),(h?.timeFormat??b().timeFormat)===`custom`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Li,{"aria-label":f(`pattern`),onBlur:_o,onChange:e=>ei(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),_o()):e.key===`Escape`&&ei(null)},spellCheck:!1,value:$r??h?.timeFormatPattern??b().timeFormatPattern}),(0,T.jsx)(B,{children:f(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,T.jsxs)(Ri,{children:[(0,T.jsx)(`span`,{children:f(`preview`)}),(0,T.jsx)(`code`,{children:qe(qn,h?.timeFormat,$r??h?.timeFormatPattern)})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`relative_times`)}),(0,T.jsx)(B,{children:f(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ui,{$on:h?.relativeTime??b().relativeTime,children:h?.relativeTime??b().relativeTime?f(`active`):f(`off`)}),(0,T.jsx)(U,{$on:h?.relativeTime??b().relativeTime,disabled:!h,onClick:()=>void $({relativeTime:!(h?.relativeTime??b().relativeTime)}),title:f(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`switch_to_the_full_time_after`)}),(0,T.jsx)(B,{children:f(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(xn,{disabled:!(h?.relativeTime??b().relativeTime),minutes:h?.relativeTimeWindowMinutes??b().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`updates`),children:[(0,T.jsx)(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`current_version`)}),(0,T.jsx)(H,{children:r?`v${r.version}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`latest_version`)}),(0,T.jsx)(H,{children:P?`v${P.latest}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:P?P.available?f(`version_version_is_available`,{version:P.latest}):f(`you_are_on_the_latest_version`):f(`not_checked_yet`)}),(0,T.jsx)(B,{children:P?.available?f(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):f(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,T.jsxs)(L,{children:[P?.available&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(K,{onClick:()=>void ee(),type:`button`,children:[(0,T.jsx)(De,{size:13}),f(`open_release_page`)]}),Z&&(0,T.jsxs)(K,{disabled:G!==null,onClick:()=>void So(),type:`button`,children:[(0,T.jsx)(se,{size:13}),f(`download_and_install`)]})]}),(0,T.jsxs)(K,{disabled:pi||G!==null,onClick:()=>void xo(),type:`button`,children:[(0,T.jsx)(y,{size:13}),f(pi?`checking`:`check_for_updates`)]}),(0,T.jsxs)(K,{onClick:()=>void we(),type:`button`,children:[(0,T.jsx)(l,{size:13}),f(`open_log_folder`)]}),(0,T.jsxs)(K,{onClick:()=>void bt(),type:`button`,children:[(0,T.jsx)(l,{size:13}),f(`open_crash_dumps`)]})]})]}),hi&&(0,T.jsx)(F,{children:(0,T.jsx)(V,{children:hi})})]})]}),(0,T.jsxs)(j,{ref:Q(`colors`),children:[(0,T.jsx)(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>q({id:`colors`,label:`colors`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(pr,{children:[(0,T.jsxs)(mr,{children:[(0,T.jsx)(R,{children:f(`theme`)}),(0,T.jsx)(B,{children:f(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,T.jsx)(Fi,{children:Gn.map(e=>(0,T.jsx)(Ii,{$active:(h?.themeMode??b().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:f(e.label)},e.id))})]}),(0,T.jsxs)(pr,{children:[(0,T.jsxs)(mr,{children:[(0,T.jsx)(R,{children:f(`presets`)}),(0,T.jsx)(B,{children:f(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,T.jsxs)(hr,{children:[fn.map(e=>(0,T.jsxs)(gr,{$on:vo.toLowerCase()===e.accent&&yo.toLowerCase()===e.secondary,onClick:()=>bo(e.accent,e.secondary),title:`${f(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,T.jsxs)(_r,{$accent:e.accent,$secondary:e.secondary,children:[(0,T.jsx)(vr,{}),(0,T.jsx)(yr,{}),(0,T.jsx)(br,{style:{background:e.accent}}),(0,T.jsx)(xr,{style:{background:e.secondary}}),(0,T.jsx)(Sr,{})]}),(0,T.jsx)(Cr,{children:f(e.name)})]},e.name)),Ra.map((e,t)=>(0,T.jsxs)(wr,{children:[(0,T.jsxs)(gr,{$on:vo.toLowerCase()===e.accent.toLowerCase()&&yo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>bo(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,T.jsxs)(_r,{$accent:e.accent,$secondary:e.secondary,children:[(0,T.jsx)(vr,{}),(0,T.jsx)(yr,{}),(0,T.jsx)(br,{style:{background:e.accent}}),(0,T.jsx)(xr,{style:{background:e.secondary}}),(0,T.jsx)(Sr,{})]}),(0,T.jsx)(Cr,{children:e.name})]}),(0,T.jsx)(Tr,{onClick:()=>void Do(t),title:f(`remove_preset`),type:`button`,children:(0,T.jsx)(i,{size:9})})]},`${e.name}-${t}`)),N?(0,T.jsxs)(Dr,{children:[(0,T.jsxs)(_r,{$accent:N.accent,$secondary:N.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,T.jsx)(vr,{}),(0,T.jsx)(yr,{}),(0,T.jsx)(br,{style:{background:N.accent}}),(0,T.jsx)(xr,{style:{background:N.secondary}}),(0,T.jsx)(Sr,{})]}),(0,T.jsx)(Or,{autoFocus:!0,maxLength:24,onChange:e=>ri({...N,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Eo()):e.key===`Escape`&&(e.preventDefault(),ri(null))},placeholder:f(`preset_name`),spellCheck:!1,value:N.name}),(0,T.jsxs)(S,{onClick:()=>void Eo(),type:`button`,children:[(0,T.jsx)(n,{size:13}),f(`save`)]}),(0,T.jsxs)(S,{onClick:()=>ri(null),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`cancel`)]})]}):(0,T.jsxs)(Er,{disabled:!h,onClick:()=>ri({name:``,accent:vo,secondary:yo}),title:f(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,T.jsx)(d,{size:12}),f(`add_preset`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`accent_color`)}),(0,T.jsx)(B,{children:f(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ln,{ariaLabel:f(`accent_color`),disabled:!h,variant:`well`,value:vo,onChange:e=>void $({accentColor:e})}),(0,T.jsx)(li,{children:vo.toUpperCase()})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`secondary_color`)}),(0,T.jsx)(B,{children:f(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ln,{ariaLabel:f(`secondary_color`),disabled:!h,variant:`well`,value:yo,onChange:e=>void $({secondaryColor:e})}),(0,T.jsx)(li,{children:yo.toUpperCase()})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reset_colors`)}),(0,T.jsx)(B,{children:f(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(S,{disabled:!h,onClick:()=>{cn(vo),cn(yo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,T.jsx)(y,{size:13}),f(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`background`),children:[(0,T.jsx)(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>q({id:`background`,label:`background`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(pr,{children:[(0,T.jsxs)(mr,{children:[(0,T.jsx)(R,{children:f(`wallpaper`)}),(0,T.jsx)(B,{children:f(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,T.jsx)(Ci,{children:(0,T.jsx)(wi,{$active:!h?.backgroundSource,onClick:()=>eo(null),title:f(`none`),type:`button`,children:(0,T.jsx)(Oi,{children:f(`none`)})})}),(0,T.jsxs)(bi,{children:[pn.map(e=>(0,T.jsxs)(xi,{children:[(0,T.jsx)(Si,{children:f(e.name)}),(0,T.jsx)(Ci,{children:e.variants.map(t=>(0,T.jsx)(wi,{$active:h?.backgroundSource===t.id,onClick:()=>eo(t.id),title:`${f(e.name)} · ${f(t.preset)}`,type:`button`,children:(0,T.jsx)(`img`,{alt:``,src:be===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,T.jsxs)(xi,{children:[(0,T.jsx)(Si,{children:f(`motion`)}),(0,T.jsx)(Ci,{children:dn.map(e=>(0,T.jsxs)(wi,{$active:h?.backgroundSource===e.id,onClick:()=>eo(e.id),title:f(e.name),type:`button`,children:[(0,T.jsx)(`img`,{alt:``,src:e.poster}),(0,T.jsx)(Ei,{children:(0,T.jsx)(ie,{size:11})})]},e.id))})]}),(0,T.jsxs)(xi,{children:[(0,T.jsx)(Si,{children:f(`custom`)}),(0,T.jsxs)(Ci,{children:[(h?.backgroundCustom??[]).map(e=>(0,T.jsx)(ar,{active:h?.backgroundSource===`file:${e}`||h?.backgroundSource===`url:${e}`||h?.backgroundSource===e,onRemove:()=>ao(e),onSelect:()=>eo(Re(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,T.jsxs)(Di,{onClick:()=>void ro(Ve),type:`button`,children:[(0,T.jsx)(d,{size:12}),f(`image_2`)]}),(0,T.jsxs)(Di,{onClick:()=>void ro([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,T.jsx)(d,{size:12}),f(`video`)]})]})]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`image_or_video_url`)}),(0,T.jsx)(B,{children:f(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(di,{onChange:e=>Ma(e.target.value),onKeyDown:e=>{e.key===`Enter`&&io()},placeholder:`https://…`,value:ja}),(0,T.jsxs)(S,{disabled:!Re(ja),onClick:()=>void io(),type:`button`,children:[(0,T.jsx)(d,{size:13}),f(`add`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`blur`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(yi,{$fill:en(h?.backgroundBlur??b().backgroundBlur,0,40),max:40,min:0,onChange:e=>to({backgroundBlur:Number(e.target.value)}),type:`range`,value:h?.backgroundBlur??b().backgroundBlur}),(0,T.jsxs)(H,{children:[h?.backgroundBlur??b().backgroundBlur,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`saturation`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(yi,{$fill:en(h?.backgroundSaturation??b().backgroundSaturation,0,200),max:200,min:0,onChange:e=>to({backgroundSaturation:Number(e.target.value)}),type:`range`,value:h?.backgroundSaturation??b().backgroundSaturation}),(0,T.jsxs)(H,{children:[h?.backgroundSaturation??b().backgroundSaturation,`%`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`brightness`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(yi,{$fill:en(h?.backgroundBrightness??b().backgroundBrightness,40,150),max:150,min:40,onChange:e=>to({backgroundBrightness:Number(e.target.value)}),type:`range`,value:h?.backgroundBrightness??b().backgroundBrightness}),(0,T.jsxs)(H,{children:[h?.backgroundBrightness??b().backgroundBrightness,`%`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reset_the_look`)}),(0,T.jsx)(B,{children:f(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(S,{disabled:!h||h.backgroundBlur===0&&h.backgroundSaturation===100&&h.backgroundBrightness===100&&!Za(h.backgroundSource),onClick:no,type:`button`,children:[(0,T.jsx)(y,{size:13}),f(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`safety`),children:[(0,T.jsx)(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>q({id:`safety`,label:`safety`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(pr,{children:[(0,T.jsxs)(mr,{children:[(0,T.jsx)(R,{children:f(`protected_folders`)}),(0,T.jsx)(B,{children:f(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,T.jsx)(ki,{children:(h?.protectedPaths??[]).map(e=>(0,T.jsxs)(Ai,{children:[(0,T.jsx)(ji,{"aria-label":f(`protected_path`),onBlur:co,onChange:t=>Yn({from:e,value:t.target.value}),onFocus:()=>Yn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),co()):e.key===`Escape`&&Yn(null)},spellCheck:!1,value:(Vn?.from===e?Vn.value:e)??``}),(0,T.jsx)(tn,{onClick:()=>lo(e),title:f(`remove`),type:`button`,children:(0,T.jsx)(i,{size:10})})]},e))}),(0,T.jsxs)(Ni,{children:[(0,T.jsx)(Pi,{"aria-label":f(`new_protected_rule`),onChange:e=>dr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),so())},placeholder:`*.log`,spellCheck:!1,value:ur}),(0,T.jsxs)(S,{onClick:so,type:`button`,children:[(0,T.jsx)(d,{size:13}),f(`add_the_rule`)]})]}),(0,T.jsxs)(Mi,{children:[(0,T.jsxs)(S,{onClick:()=>void uo(),type:`button`,children:[(0,T.jsx)(y,{size:13}),f(`restore_defaults`)]}),(0,T.jsxs)(S,{onClick:()=>void oo(),type:`button`,children:[(0,T.jsx)(l,{size:13}),f(`add_folder_2`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`confirmation_delay`)}),(0,T.jsx)(B,{children:f(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(yi,{$fill:en(h?.deleteDelaySeconds??b().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:h?.deleteDelaySeconds??b().deleteDelaySeconds}),(0,T.jsxs)(H,{children:[h?.deleteDelaySeconds??b().deleteDelaySeconds,`s`]})]})]})]})]}),(0,T.jsxs)(j,{ref:Q(`tags`),children:[(0,T.jsx)(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(ln,{ariaLabel:f(`color_of_the_new_tag`),value:Ln,onChange:Rn}),(0,T.jsx)(di,{onChange:e=>In(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Oo())},placeholder:f(`new_tag`),spellCheck:!1,value:Fn})]}),(0,T.jsx)(B,{children:f(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(S,{disabled:O||Fn.trim().length===0,onClick:()=>void Oo(),type:`button`,children:[(0,T.jsx)(d,{size:13}),f(`add`)]})})]}),Nn&&(0,T.jsx)(F,{children:(0,T.jsx)(V,{children:Nn})}),On.length===0&&(0,T.jsx)(F,{children:(0,T.jsx)(B,{children:f(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),On.map(e=>(0,T.jsx)(F,{children:An?.name===e.name?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(ln,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:O,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void ko(e.name,t)}),(0,T.jsx)(si,{autoFocus:!0,disabled:O,onChange:t=>jn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),jo()):e.key===`Escape`&&(e.preventDefault(),jn(null))},value:An.value})]}),(0,T.jsx)(B,{children:f(`press_enter_to_save_escape_to_cancel`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsxs)(S,{disabled:O,onClick:()=>void jo(),type:`button`,children:[(0,T.jsx)(n,{size:13}),f(`save`)]}),(0,T.jsxs)(S,{disabled:O,onClick:()=>jn(null),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`cancel`)]})]})]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(ln,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:O,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void ko(e.name,t)}),(0,T.jsx)(R,{children:e.name})]}),(0,T.jsx)(B,{children:ze(f,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsxs)(S,{disabled:O,onClick:()=>jn({name:e.name,value:e.name}),type:`button`,children:[(0,T.jsx)(Me,{size:13}),f(`edit`)]}),(0,T.jsxs)(ci,{disabled:O,onClick:()=>void Ao(e.name),type:`button`,children:[(0,T.jsx)(c,{size:13}),f(`remove`)]})]})]})},e.name))]})]}),(0,T.jsxs)(j,{ref:Q(`files-view`),children:[(0,T.jsx)(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>q({id:`files-view`,label:`files_view`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`default_view`)}),(0,T.jsx)(B,{children:f(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(_i,{children:[(0,T.jsx)(vi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:f(`list`)}),(0,T.jsx)(vi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:f(`grid`)})]})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`list_icon_size`)}),(0,T.jsx)(B,{children:f(`the_icon_in_the_list_rows`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(yi,{$fill:en(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,T.jsxs)(H,{children:[X.iconSize,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`grid_size`)}),(0,T.jsx)(B,{children:f(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(yi,{$fill:en(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,T.jsxs)(H,{children:[X.gridSize,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`selection_checkboxes`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,T.jsx)(U,{$on:h?.showCheckboxes??b().showCheckboxes,disabled:!h,onClick:()=>void $({showCheckboxes:!(h?.showCheckboxes??b().showCheckboxes)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`open_with_a_single_click`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,T.jsx)(U,{$on:h?.openOnSingleClick??b().openOnSingleClick,disabled:!h,onClick:()=>void $({openOnSingleClick:!(h?.openOnSingleClick??b().openOnSingleClick)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`open_the_file_tray_while_dragging`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,T.jsx)(U,{$on:h?.trayAutoShow??b().trayAutoShow,disabled:!h,onClick:()=>void $({trayAutoShow:!(h?.trayAutoShow??b().trayAutoShow)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`confirm_before_deleting`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,T.jsx)(U,{$on:h?.confirmDelete??b().confirmDelete,disabled:!h,onClick:()=>void $({confirmDelete:!(h?.confirmDelete??b().confirmDelete)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`automatic_rename_suffix`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Yt,{disabled:!h,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:h?.conflictNameStyle??b().conflictNameStyle,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`default_conflict_handling`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Yt,{disabled:!h,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:f(`no_action_selected`)},{value:`overwrite`,label:f(`overwrite`)},{value:`rename`,label:f(`rename`)},{value:`skip`,label:f(`skip`)}],value:h?.conflictDefaultAction??b().conflictDefaultAction,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`remember_the_last_conflict_choice`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:h?.conflictRememberChoice??b().conflictRememberChoice,disabled:!h,onClick:()=>void $({conflictRememberChoice:!(h?.conflictRememberChoice??b().conflictRememberChoice)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`play_audio_in_video_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,T.jsx)(U,{$on:h?.previewVideoAudio??b().previewVideoAudio,disabled:!h,onClick:()=>void $({previewVideoAudio:!(h?.previewVideoAudio??b().previewVideoAudio)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`autoplay_video_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,T.jsx)(U,{$on:h?.previewVideoAutoplay??b().previewVideoAutoplay,disabled:!h,onClick:()=>void $({previewVideoAutoplay:!(h?.previewVideoAutoplay??b().previewVideoAutoplay)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`autoplay_audio_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,T.jsx)(U,{$on:h?.previewAudioAutoplay??b().previewAudioAutoplay,disabled:!h,onClick:()=>void $({previewAudioAutoplay:!(h?.previewAudioAutoplay??b().previewAudioAutoplay)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`preview_panel_under_the_list`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,T.jsx)(U,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsx)(F,{children:(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`columns`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,T.jsx)(F,{children:(0,T.jsxs)(zi,{children:[qt.map(e=>(0,T.jsxs)(Bi,{children:[(0,T.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Mo(e.id),type:`checkbox`}),(0,T.jsx)(`span`,{children:f(e.label)})]},e.id)),(0,T.jsxs)(Bi,{children:[(0,T.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Mo(`linkTarget`),type:`checkbox`}),(0,T.jsx)(`span`,{children:f(`link_target_after_the_name`)})]})]})}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`extract_nested_archives`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,T.jsx)(U,{$on:h?.extractNestedArchives??b().extractNestedArchives,disabled:!h,onClick:()=>void $({extractNestedArchives:!(h?.extractNestedArchives??b().extractNestedArchives)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`delete_nested_archives`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,T.jsx)(U,{$on:h?.deleteNestedArchives??b().deleteNestedArchives,disabled:!h||!(h?.extractNestedArchives??b().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(h?.deleteNestedArchives??b().deleteNestedArchives)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`free_the_archive_s_space_while_extracting`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,T.jsx)(U,{$on:h?.extractInPlace??b().extractInPlace,disabled:!h,onClick:()=>void $({extractInPlace:!(h?.extractInPlace??b().extractInPlace)}),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(Xi,{children:[f(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,T.jsx)(C,{}),` `,f(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,T.jsxs)(j,{ref:Q(`context-menu`),children:[(0,T.jsx)(A,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>q({id:`context-menu`,label:`context_menu`})}),(0,T.jsxs)(M,{children:[wt.map(e=>{let t=Ba.filter(t=>t.scope===e.id);return t.length===0?null:(0,T.jsx)(F,{children:(0,T.jsxs)(Zi,{children:[(0,T.jsx)(Qi,{children:f(e.label)}),(0,T.jsx)(zi,{children:t.map(e=>(0,T.jsxs)(Bi,{children:[(0,T.jsx)(`input`,{checked:!za.has(e.id),disabled:!h,onChange:()=>void No(e.id),type:`checkbox`}),(0,T.jsx)(`span`,{children:f(At(e,Z))})]},e.id))})]})},e.id)}),(0,T.jsx)(F,{children:(0,T.jsxs)(Zi,{children:[(0,T.jsx)(Qi,{children:f(`preview`)}),(0,T.jsx)($i,{children:Va.map(e=>(0,T.jsxs)(ea,{children:[(0,T.jsx)(ta,{children:e.icon}),(0,T.jsx)(na,{children:f(At(e,Z))}),e.submenu&&(0,T.jsx)(re,{size:12})]},e.id))})]})})]})]}),(0,T.jsxs)(j,{ref:Q(`shortcuts`),children:[(0,T.jsx)(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>q({id:`shortcuts`,label:`shortcuts`})}),(0,T.jsxs)(M,{children:[Un.map(({id:e,label:t,note:n})=>{let r=Vo(e),a=D?.action===e,o=Uo(e);return(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(t)}),(0,T.jsx)(B,{children:f(n)}),o.length>0&&(0,T.jsx)(qi,{children:f(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:o.join(`, `)})})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(Vi,{children:[r.map((t,n)=>(0,T.jsxs)(Hi,{$conflict:(Ho.get(t)?.length??0)>1,$listening:a&&D.index===n,children:[(0,T.jsx)(Ui,{onClick:()=>Sn({action:e,index:n}),title:f(`click_to_record_this_shortcut_again`),type:`button`,children:a&&D.index===n?Cn.length>0?`${Nt(Cn)} + …`:f(`press_a_key`):Nt(t)}),(0,T.jsx)(Wi,{onClick:()=>Go(e,n),title:f(`remove`),type:`button`,children:(0,T.jsx)(i,{size:9})})]},t+`-`+n)),r.length===0&&(0,T.jsx)(Gi,{children:f(`none`)}),(0,T.jsx)(Ki,{$listening:a&&D.index<0,onClick:()=>Sn({action:e,index:-1}),title:f(`add`),type:`button`,children:a&&D.index<0?Cn.length>0?`${Nt(Cn)} + …`:f(`press_a_key`):(0,T.jsx)(d,{size:11})})]})})]},e)}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reset`)}),(0,T.jsx)(B,{children:f(`back_to_the_default_combination_for_every_action`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void $({shortcuts:Pt(Mt()),globalHotkey:null}),type:`button`,children:[(0,T.jsx)(y,{size:13}),f(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`memory`),children:[(0,T.jsx)(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(Yr,{children:[(0,T.jsxs)(Xr,{children:[(0,T.jsx)(R,{children:f(`process_memory`)}),(0,T.jsx)(H,{children:v?`${Je(v.private)} · ${Fr(v.private,v.available)}`:`—`})]}),(0,T.jsx)(an,{duration:220,floor:2,height:6,radius:3,ratio:v?v.private/Math.max(v.available,1):0,tone:Le(v?v.private/Math.max(v.available,1):0)}),(0,T.jsx)(B,{children:v?f(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:Je(v.available),resident:Je(v.workingSet)}):f(`reading_the_current_usage`)})]}),(0,T.jsxs)(Yr,{children:[(0,T.jsxs)(Xr,{children:[(0,T.jsx)(R,{children:f(`managed_heap`)}),(0,T.jsx)(H,{children:v?`${Je(v.managed)} · ${Fr(v.managed,v.private)}`:`—`})]}),(0,T.jsx)(an,{duration:220,floor:2,height:6,radius:3,ratio:v?v.managed/Math.max(v.private,1):0,tone:`var(--accent-secondary)`}),(0,T.jsx)(B,{children:f(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,T.jsxs)(Yr,{children:[(0,T.jsxs)(Xr,{children:[(0,T.jsx)(R,{children:f(`native_and_runtime`)}),(0,T.jsx)(H,{children:v?`${Je(Math.max(0,v.private-v.managed))} · ${Fr(Math.max(0,v.private-v.managed),v.private)}`:`—`})]}),(0,T.jsx)(an,{duration:220,floor:2,height:6,radius:3,ratio:v?Math.max(0,v.private-v.managed)/Math.max(v.private,1):0,tone:`var(--accent-primary)`}),(0,T.jsx)(B,{children:f(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`free_memory`)}),(0,T.jsx)(B,{children:f(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void dt().then(ke),type:`button`,children:[(0,T.jsx)(Se,{size:13}),f(`trim_now`)]})})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`release_webview_memory`)}),(0,T.jsx)(B,{children:f(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{disabled:je,onClick:()=>{Ne(!0),vt().finally(()=>Ne(!1))},type:`button`,children:[(0,T.jsx)(Se,{size:13}),f(`release_now`)]})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reduce_usage_in_background`)}),(0,T.jsx)(B,{children:f(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:h?.reduceUsageInBackground??b().reduceUsageInBackground,disabled:!h,onClick:()=>void $({reduceUsageInBackground:!(h?.reduceUsageInBackground??b().reduceUsageInBackground)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`automatic_trim`)}),(0,T.jsx)(B,{children:f(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:h?.memoryAutoTrim??b().memoryAutoTrim,disabled:!h,onClick:()=>void $({memoryAutoTrim:!(h?.memoryAutoTrim??b().memoryAutoTrim)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`heap_threshold_mb`)}),(0,T.jsx)(B,{children:f(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(ii,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:h?.memoryTrimThresholdMb??b().memoryTrimThresholdMb})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`check_every_seconds`)}),(0,T.jsx)(B,{children:f(`seconds_between_background_memory_checks`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(ii,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:h?.memoryTrimIntervalSeconds??b().memoryTrimIntervalSeconds})})]}),ka&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`trim_when_hidden_to_the_tray`)}),(0,T.jsx)(B,{children:f(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:h?.memoryTrimOnTray??b().memoryTrimOnTray,disabled:!h,onClick:()=>void $({memoryTrimOnTray:!(h?.memoryTrimOnTray??b().memoryTrimOnTray)}),type:`button`,children:(0,T.jsx)(W,{})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`overview`),children:[(0,T.jsx)(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>q({id:`overview`,label:`overview`})}),(0,T.jsx)(M,{children:(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`recent_items`)}),(0,T.jsx)(B,{children:f(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(di,{max:50,min:0,onChange:e=>void Ko(Number(e.target.value)),type:`number`,value:h?.recentLimit??b().recentLimit})})]})})]}),(0,T.jsxs)(j,{ref:Q(`gallery`),children:[(0,T.jsx)(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>q({id:`gallery`,label:`gallery`})}),(0,T.jsxs)(M,{children:[(h?.galleryRoots??[]).map(e=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:He(e)}),(0,T.jsx)(B,{children:e})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Ji,{onClick:()=>void ns((h?.galleryRoots??[]).filter(t=>t!==e)),title:f(`stop_scanning_this_folder`),type:`button`,children:(0,T.jsx)(i,{size:12})})})]},e)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`scan_folders`)}),(0,T.jsx)(B,{children:(h?.galleryRoots??[]).length===0?f(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):f(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void rs(),type:`button`,children:[(0,T.jsx)(l,{size:13}),f(`choose_folder`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`icons`),children:[(0,T.jsx)(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>q({id:`icons`,label:`icons`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`use_system_file_icons`)}),(0,T.jsx)(B,{children:f(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,T.jsx)(U,{$on:h?.systemIcons??b().systemIcons,disabled:!h,onClick:()=>void $({systemIcons:!h?.systemIcons}),type:`button`,children:(0,T.jsx)(W,{})})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`use_custom_folder_icons`)}),(0,T.jsx)(B,{children:f(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,T.jsx)(U,{$on:h?.customFolderIcons??b().customFolderIcons,disabled:!h,onClick:()=>void $({customFolderIcons:!h?.customFolderIcons}),type:`button`,children:(0,T.jsx)(W,{})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`extension-icons`),children:[(0,T.jsx)(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>q({id:`extension-icons`,label:`icons_by_extension`})}),(0,T.jsxs)(M,{children:[Object.entries(h?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:e}),(0,T.jsx)(B,{children:rr(f,t)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ir,{source:t}),(0,T.jsx)(Ji,{onClick:()=>void zo(e,null),title:f(`remove_this_rule`),type:`button`,children:(0,T.jsx)(i,{size:12})})]})]},e)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`add_a_rule`)}),(0,T.jsx)(B,{children:f(`extension_and_the_icon_to_draw_for_it`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(di,{onChange:e=>_(e.target.value),placeholder:`.psd`,spellCheck:!1,value:xe}),(0,T.jsxs)(gi,{children:[(0,T.jsx)(Ji,{onClick:()=>Oe(e=>!e),title:f(`choose_the_icon`),type:`button`,children:(0,T.jsx)(ir,{source:Ce})}),Ee&&(0,T.jsx)(sn,{allowDefault:!1,onClose:()=>Oe(!1),onPick:e=>{Te(e??`file`),Oe(!1)},value:Ce})]}),(0,T.jsx)(Ji,{onClick:()=>void is(),title:f(`add_the_rule`),type:`button`,children:(0,T.jsx)(d,{size:13})})]})]})]})]}),(0,T.jsxs)(j,{ref:Q(`folder-index`),children:[(0,T.jsx)(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>q({id:`folder-index`,label:`folder_index`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,T.jsx)(B,{children:f(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,T.jsx)(U,{$on:h?.writeDirectoryIndex??b().writeDirectoryIndex,disabled:!h,onClick:()=>void $({writeDirectoryIndex:!h?.writeDirectoryIndex}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`folder_size_lifetime`)}),(0,T.jsx)(B,{children:f(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(di,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:h?.directoryIndexSizeDays??b().directoryIndexSizeDays})})]}),(0,T.jsxs)(pr,{children:[(0,T.jsxs)(mr,{children:[(0,T.jsx)(R,{children:f(`directory_index_blacklist`)}),(0,T.jsx)(B,{children:f(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,T.jsx)(ki,{children:(h?.directoryIndexBlacklist??[]).map(e=>(0,T.jsxs)(Ai,{children:[(0,T.jsx)(ji,{"aria-label":f(`directory_index_blacklist_rule`),onBlur:fo,onChange:t=>sr({from:e,value:t.target.value}),onFocus:()=>sr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),fo()):e.key===`Escape`&&sr(null)},spellCheck:!1,value:($n?.from===e?$n.value:e)??``}),(0,T.jsx)(tn,{onClick:()=>ho(e),title:f(`remove`),type:`button`,children:(0,T.jsx)(i,{size:10})})]},e))}),(0,T.jsxs)(Ni,{children:[(0,T.jsx)(Pi,{"aria-label":f(`directory_index_blacklist_rule`),onChange:e=>Qr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),po())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Zr}),(0,T.jsxs)(S,{onClick:po,type:`button`,children:[(0,T.jsx)(d,{size:13}),f(`add_the_rule`)]})]}),(0,T.jsxs)(Mi,{children:[(0,T.jsxs)(S,{onClick:go,type:`button`,children:[(0,T.jsx)(y,{size:13}),f(`restore_defaults`)]}),(0,T.jsxs)(S,{onClick:()=>void mo(),type:`button`,children:[(0,T.jsx)(l,{size:13}),f(`add_folder_2`)]})]})]})]}),!(h?.writeDirectoryIndex??b().writeDirectoryIndex)&&(0,T.jsx)(rn,{lineHeight:1.6,padding:`9px 11px`,size:11,children:nr(f,r?.platform)})]}),(0,T.jsxs)(j,{ref:Q(`files`),children:[(0,T.jsx)(A,{note:`what_the_listings_include`,title:`files`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`show_hidden_files`)}),(0,T.jsxs)(B,{children:[f(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),p?.overridden&&(0,T.jsx)(oi,{disabled:m,onClick:()=>void Fo(null),type:`button`,children:f(`follow_system`)})]})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ui,{$on:p?.showHidden??!1,children:p?.overridden?tr(f,p.showHidden):f(`follow_system`)}),(0,T.jsx)(U,{$on:p?.showHidden??!1,disabled:!p||m,onClick:()=>void Fo(!(p?.showHidden??!1)),title:f(`show_hidden_files`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`protected_operating_system_files`)}),(0,T.jsx)(H,{children:tr(f,p?.showSystem)})]})]}),Z&&(0,T.jsx)(Xi,{children:f(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,T.jsxs)(kr,{onClick:()=>Dn(!0),type:`button`,children:[(0,T.jsx)(De,{size:13}),f(`open_source_attribution`)]})]}),(0,T.jsxs)(Ar,{"aria-label":f(`settings_sections`),onWheel:Ya,ref:Fa,children:[(0,T.jsx)(jr,{children:f(`sections`)}),(0,T.jsx)(Mr,{children:k.map(({id:e,label:t})=>(0,T.jsxs)(Nr,{$active:aa===e,"data-section":e,onClick:()=>qa(e),type:`button`,children:[(0,T.jsx)(fr,{children:Zn[t]}),(0,T.jsx)(`span`,{children:f(t)})]},e))}),(0,T.jsx)(Pr,{children:f(`changes_are_saved_as_you_make_them`)})]}),Tn&&(0,T.jsx)(w.Suspense,{fallback:null,children:(0,T.jsx)(zn,{onClose:()=>Dn(!1)})}),ra&&(0,T.jsx)(Xt,{confirmLabel:f(`restore_defaults`),message:f(`restore_section_to_its_defaults`,{section:f(ra.label)}),onCancel:()=>q(null),onConfirm:()=>{let e=ra;q(null),Xa(e.id)},open:!0,title:f(`restore_defaults`)}),G&&(0,mn.createPortal)((0,T.jsx)(Rr,{children:(0,T.jsxs)(zr,{"aria-modal":`true`,role:`dialog`,children:[(0,T.jsxs)(Br,{children:[(0,T.jsx)(`h2`,{children:f(`software_update`)}),(0,T.jsx)(`p`,{children:P?.latest?f(`version_version`,{version:P.latest}):f(`preparing_the_update`)})]}),(0,T.jsx)(Vr,{children:f(`changelog`)}),G.changelog?(0,T.jsx)(Hr,{onClick:Wr,children:(0,T.jsx)(me,{source:G.changelog})}):(0,T.jsx)(Ur,{children:G.phase===`changelog`?f(`loading_the_changelog`):f(`the_changelog_could_not_be_loaded`)}),(0,T.jsxs)(Gr,{children:[(0,T.jsx)(`span`,{children:Ir(G,f)}),(0,T.jsx)(`span`,{children:Lr(G)})]}),(0,T.jsx)(Kr,{children:(0,T.jsx)(qr,{$percent:Math.max(0,Math.min(100,G.percent))})}),G.error&&(0,T.jsx)(V,{children:G.error}),(0,T.jsxs)(Jr,{children:[(G.phase===`changelog`||G.phase===`downloading`)&&(0,T.jsxs)(K,{onClick:()=>void wo(),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`cancel`)]}),G.phase===`ready`&&(0,T.jsxs)(K,{onClick:()=>void To(),type:`button`,children:[(0,T.jsx)(Pe,{size:13}),f(`install_update`)]}),G.phase===`installing`&&(0,T.jsxs)(K,{disabled:!0,type:`button`,children:[(0,T.jsx)(y,{size:13}),f(`installing`)]}),(G.phase===`ready`||G.phase===`error`||G.phase===`cancelled`||G.phase===`installing`)&&(0,T.jsxs)(K,{onClick:()=>Yi(null),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`close`)]})]})]})}),document.body)]}):null}function er({approvalMinutes:e,denialSeconds:t}){let n=ye(),[r,i]=(0,w.useState)([]),[a,o]=(0,w.useState)(!1),[s,l]=(0,w.useState)(()=>Date.now());(0,w.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||l(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,w.useEffect)(()=>{let e=()=>void Ut().then(i,()=>i([]));if(e(),_.available)return _.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,w.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&Ut().then(i,()=>void 0)},[s,r]);let ee=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},te=async(e,t,n)=>{o(!0);try{i(await Gt(e,t,n))}finally{o(!1)}},u=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await Wt())}finally{o(!1)}}},ne=async e=>{o(!0);try{i(await Bt(e))}finally{o(!1)}},re=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ie=r.filter(e=>e.state===`allowed`||e.state===`denied`),d=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,T.jsxs)(Zr,{children:[ie.length>0&&(0,T.jsxs)($r,{children:[(0,T.jsxs)(P,{children:[n(`devices`),` · `,ie.length]}),(0,T.jsx)(ni,{disabled:a,onClick:()=>void u(),title:n(`share_access_clear_devices`),type:`button`,children:(0,T.jsx)(c,{size:13})})]}),ie.length===0&&(0,T.jsx)(Qr,{children:n(`share_access_no_devices`)}),ie.map(r=>(0,T.jsxs)(ei,{children:[(0,T.jsxs)(N,{children:[(0,T.jsx)(ri,{children:r.name||r.address||r.id}),(0,T.jsxs)(P,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,T.jsxs)(P,{title:d(r),children:[re(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:ee(r.expiresAt)})]})]}),(0,T.jsxs)(ti,{children:[(0,T.jsx)(Yt,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);te(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,T.jsx)(ni,{disabled:a,onClick:()=>void ne(r.id),title:n(`remove`),type:`button`,children:(0,T.jsx)(c,{size:13})})]})]},r.id))]})}function tr(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function nr(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function rr(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function ir({source:e}){let t=it(e.startsWith(`file:`)?e.slice(5):null);return(0,T.jsx)(Yi,{children:t?(0,T.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,T.jsx)(Dt,{name:e,size:16})})}function ar({path:e,active:t,onSelect:n,onRemove:r}){let a=ye(),o=Re(e),s=ct(o?null:e),c=o?e:s,l=We(e.split(/[?#]/)[0]);return(0,T.jsxs)(Ti,{children:[(0,T.jsxs)(wi,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,T.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,T.jsx)(`img`,{alt:``,src:c})),l&&(0,T.jsx)(Ei,{children:(0,T.jsx)(ie,{size:11})})]}),(0,T.jsx)(G,{onClick:r,title:a(`remove`),type:`button`,children:(0,T.jsx)(i,{size:9})})]})}function or({value:e,options:t,onChange:r,disabled:i}){let a=ye(),[o,s]=(0,w.useState)(null),c=(0,w.useRef)(null);return(0,w.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(fi,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:i,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,T.jsx)(`span`,{children:sr(a,e)}),(0,T.jsx)(pi,{children:(0,T.jsx)(re,{size:11})})]}),o&&(0,mn.createPortal)((0,T.jsx)(mi,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,T.jsxs)(hi,{$active:t===e,"aria-selected":t===e,onClick:()=>{r(t),s(null)},role:`option`,type:`button`,children:[(0,T.jsx)(`span`,{children:sr(a,t)}),t===e&&(0,T.jsx)(n,{size:11})]},t))}),document.body)]})}function sr(e,t){return t===Jn?e(`system_default`):Yn[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let i=ye();return(0,T.jsxs)(ur,{children:[(0,T.jsxs)(`h2`,{children:[(0,T.jsx)(fr,{children:Zn[e]}),i(e),n&&(0,T.jsx)(C,{})]}),t&&(0,T.jsx)(`p`,{children:i(t)}),r&&(0,T.jsx)(dr,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,T.jsx)(y,{size:12})})]})}var cr=m.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,lr=m.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,j=m.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,ur=m.header`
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
`,dr=m.button`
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
`,fr=m.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,M=m.div`
    display: flex;
    flex-direction: column;
    ${Oe}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,pr=m.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,mr=m.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,hr=m.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,gr=m.button`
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
`,_r=m.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,vr=m.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,yr=m.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,br=m.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,xr=m.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,Sr=m.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,Cr=m.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wr=m.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,Tr=m(tn)`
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
`,Er=m.button`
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
`,Dr=m.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Or=m(x)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,kr=m.button`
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
`,Ar=m.nav`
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
`,jr=m.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${on}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Mr=m.div`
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
`,Nr=m.button`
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

    ${({$active:e})=>e&&he`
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
`,Pr=m.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Fr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Ir(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function Lr(e){return e.total>0?`${Je(e.downloaded)} / ${Je(e.total)}`:e.downloaded>0?Je(e.downloaded):``}var Rr=m.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,zr=m.div`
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
`,Br=m.div`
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
`,Vr=m.span`
    margin-top: 4px;
    ${on}
`,Hr=m.div`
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
`,Ur=m.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Wr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),fe(t.href))}var Gr=m.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Kr=m.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,qr=m.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Jr=m.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Yr=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Xr=m.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Zr=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Qr=m.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,$r=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,ei=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ti=m.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,ni=m(tn)`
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
`,N=m.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ri=m.span`
    color: var(--text-primary);
    font-size: 12px;
`,P=m.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,ii=m(x)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,ai=m(x)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,F=m.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,I=m.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,L=m.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,R=m.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,z=m.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,B=m.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,V=m.span`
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
`,H=m.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,oi=m.button`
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
`,si=m(x)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ci=m(S)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,li=m.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ui=m.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,U=m.button`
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
`,W=m.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,di=m(x)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,fi=m.button`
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
`,pi=m.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,mi=m.div`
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
`,hi=m.button`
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
`,gi=m.span`
    position: relative;
    display: inline-flex;
`,_i=m.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,vi=m.button`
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
`,yi=m(Qt)`
    width: 150px;
`,bi=m.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,xi=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Si=m.span`
    ${on}
    letter-spacing: 0.1em;
`,Ci=m.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,wi=m.button`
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
`,Ti=m.div`
    position: relative;
    width: 102px;
    height: 58px;
`,G=m.button`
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
`,Ei=m.span`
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
`,Di=m.button`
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
`,Oi=m.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,ki=m.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Ai=m.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ji=m.input`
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
`,Mi=m.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Ni=m.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Pi=m($t)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Fi=m.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ii=m.button`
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
`,Li=m(x)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Ri=m.div`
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
`,zi=m.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Bi=m.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Vi=m.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Hi=m.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Ui=m.button`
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
`,Wi=m.button`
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
`,Gi=m.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Ki=m.button`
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
`,qi=m.span`
    font-size: 10px;
    color: #fbbf24;
`,K=m(S)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Ji=m.button`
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
`,Yi=m.span`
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
`,Xi=m.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,Zi=m.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,Qi=m.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,$i=m.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${Te}
`,ea=m.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,ta=m.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,na=m.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{$n as SettingsView};