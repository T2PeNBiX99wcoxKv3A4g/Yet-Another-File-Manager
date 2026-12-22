const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-DBfRZfZY.js","assets/panel-Co6G2Po3.js","assets/buttons-DLuGu8S5.js","assets/dialog-BH-0RR8g.js"])))=>i.map(i=>d[i]);
import{$t as e,A as t,Bt as n,Ct as r,Dt as i,E as a,Et as o,Ft as s,H as c,Ht as l,I as u,J as ee,K as d,O as te,Q as ne,Qt as re,R as ie,Rt as ae,Sn as oe,Wt as se,X as f,Xt as ce,Y as le,Yt as ue,Zt as de,_n as p,at as fe,bt as pe,cn as me,ct as he,dt as ge,en as _e,gt as m,ht as ve,in as ye,k as be,kt as h,ln as xe,lt as Se,mt as Ce,nn as we,pn as g,r as Te,rn as Ee,s as De,st as Oe,t as ke,tn as Ae,un as _,ut as je,v as Me,vn as Ne,wt as v,xt as Pe,yn as Fe}from"./panel-Co6G2Po3.js";import{I as Ie,J as Le,K as Re,O as ze,R as Be,S as Ve,T as He,W as Ue,_ as We,c as Ge,d as Ke,i as qe,it as Je,j as Ye,r as Xe,s as Ze,u as Qe}from"./scrollbars-CataHMk5.js";import{$ as $e,G as et,J as tt,K as nt,Lt as rt,Mt as it,Pt as at,Rt as ot,Tt as st,W as y,Y as ct,at as lt,g as ut,nt as dt,o as ft,q as pt,tt as mt,vt as ht,wt as gt,z as _t}from"./files-BzmKqaMC.js";import{a as vt,c as yt,g as bt,h as xt,i as St,m as Ct,o as wt,r as Tt,s as Et,t as Dt,u as Ot}from"./system-Biy9xQw_.js";import{A as kt,B as At,D as jt,E as Mt,F as Nt,H as Pt,O as Ft,P as It,R as Lt,U as Rt,W as zt,a as Bt,b as Vt,c as Ht,g as Ut,h as Wt,i as Gt,j as Kt,l as b,n as qt,v as Jt,x as Yt}from"./share-B9WS5C_4.js";import{c as Xt,o as Zt,t as Qt}from"./main-BfAQS6tE.js";import{n as $t,t as en}from"./SelectMenu-BrLgF2pw.js";import{t as tn}from"./ConfirmDialog-DIXOvUke.js";import{t as nn}from"./textSearch-BNZowHbr.js";import{a as rn,i as x,n as an,o as on}from"./inputs-Bv7C_c2g.js";import{a as sn,o as S}from"./buttons-DLuGu8S5.js";import{n as cn,o as ln,s as C}from"./atoms-1N6FtGkf.js";import{t as un}from"./IconPicker-BnZZBgDR.js";import{a as dn,i as fn,o as pn,t as mn}from"./TagPicker-D_WdL-d6.js";import{t as hn}from"./fileTypes-CzZPoa_7.js";import{n as gn,o as _n,t as vn}from"./concepts-CWJ2Eqdw.js";import{t as w}from"./GlobalTag-Bg_WUhqd.js";var T=oe(Fe(),1),yn=Je();async function bn(){return g.available?(await g.request(`app.tags`)).tags:[]}async function xn(e){return!g.available||!e?!1:(await g.request(`app.tags.delete`,{name:e})).ok}async function Sn(e,t){return!g.available||!e?[]:(await g.request(`app.tags.create`,{name:e,color:t})).tags}async function Cn(e,t){return!g.available||!e?!1:(await g.request(`app.tags.color`,{name:e,color:t})).ok}async function wn(e,t){return!g.available||!e||!t?!1:(await g.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var E=_(),D=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],Tn=5256e3,O=1;function En({minutes:e,disabled:t,onChange:n}){let r=xe(),[i,a]=(0,T.useState)(()=>Dn(e)),[o,s]=(0,T.useState)(()=>On(e,Dn(e))),[c,l]=(0,T.useState)(!1);(0,T.useEffect)(()=>{if(c)return;let t=Dn(e);a(t),s(On(e,t))},[e,c]);let u=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(Tn,Math.max(O,r*e.minutes)))};return(0,E.jsxs)(kn,{children:[(0,E.jsx)(An,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(Tn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),u(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,E.jsx)(en,{disabled:t,onChange:e=>{let t=D.find(t=>t.id===e)??D[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),u(t,r)},options:D.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function Dn(e){for(let t=D.length-1;t>=0;t--)if(e%D[t].minutes===0)return D[t];return D[0]}function On(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var kn=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,An=p(x)`
    width: 72px;
    font-size: 12px;
`;function jn({value:e,fonts:t,defaultLabel:n,sample:r,disabled:a,onChange:o}){let s=xe(),[c,l]=(0,T.useState)(null),[u,ee]=(0,T.useState)(``),d=(0,T.useRef)(null),ne=(0,T.useRef)(null),re=(0,T.useMemo)(()=>{let e=u.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,u]);$t(d,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,T.useEffect)(()=>{c&&ne.current?.focus()},[c]);let ie=()=>{if(c){l(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;ee(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ae=e=>{o(e),l(null)};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(Mn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ie,ref:d,type:`button`,children:[(0,E.jsx)(Nn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),(0,E.jsx)(Pn,{children:`▾`})]}),c&&(0,yn.createPortal)((0,E.jsxs)(Fn,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,E.jsxs)(In,{children:[(0,E.jsx)(i,{size:12}),(0,E.jsx)(k,{onChange:e=>ee(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:u})]}),(0,E.jsxs)(Ln,{children:[(0,E.jsxs)(Rn,{$active:!e,"aria-selected":!e,onClick:()=>ae(null),role:`option`,type:`button`,children:[(0,E.jsxs)(Bn,{children:[n,` `,(0,E.jsx)(Hn,{children:s(`default_2`)})]}),!e&&(0,E.jsx)(te,{size:11})]}),re.map(t=>(0,E.jsxs)(Rn,{$active:e===t,"aria-selected":e===t,onClick:()=>ae(t),role:`option`,type:`button`,children:[(0,E.jsxs)(zn,{children:[(0,E.jsx)(Bn,{children:t}),(0,E.jsx)(Vn,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&(0,E.jsx)(te,{size:11})]},t)),re.length===0&&(0,E.jsx)(Un,{children:s(`no_matching_font`)})]})]}),document.body)]})}var Mn=p.button`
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
`,Nn=p.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pn=p.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,Fn=p.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${De}
`,In=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,k=p.input`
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
`,Ln=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,Rn=p.button`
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
`,zn=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Bn=p.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Vn=p.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Hn=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,Un=p.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Wn=(0,T.lazy)(()=>pn(()=>import(`./AttributionDialog-DBfRZfZY.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3]))),Gn=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),Kn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],qn=`globalHotkey`,Jn=[...Kn,{id:qn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Yn=`en`,Xn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Zn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Qn=new Date(2026,10,5,16,8).getTime(),$n=`system`,er={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},A=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`archive-passwords`,label:`archive_password_manager`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],tr=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),nr={application:(0,E.jsx)(ne,{size:13}),share_access:(0,E.jsx)(h,{size:13}),startup:(0,E.jsx)(r,{size:13}),fonts:(0,E.jsx)(f,{size:13}),time_format:(0,E.jsx)(t,{size:13}),updates:(0,E.jsx)(o,{size:13}),colors:(0,E.jsx)(m,{size:13}),background:(0,E.jsx)(Pe,{size:13}),safety:(0,E.jsx)(je,{size:13}),tags:(0,E.jsx)(s,{size:13}),files_view:(0,E.jsx)(Se,{size:13}),archive_password_manager:(0,E.jsx)(je,{size:13}),context_menu:(0,E.jsx)(ge,{size:13}),shortcuts:(0,E.jsx)(Oe,{size:13}),memory:(0,E.jsx)(ie,{size:13}),overview:(0,E.jsx)(Ce,{size:13}),gallery:(0,E.jsx)(a,{size:13}),icons:(0,E.jsx)(fe,{size:13}),icons_by_extension:(0,E.jsx)(ee,{size:13}),folder_index:(0,E.jsx)(ve,{size:13}),files:(0,E.jsx)(d,{size:13})},rr={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"archive-passwords":[`archivePasswordAutoDecrypt`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function ir({appInfo:t,focusSection:i,onSettingsChanged:a,find:s,onSearchMatches:ee}){let d=xe(),[ie,oe]=(0,T.useState)([]),[f,p]=(0,T.useState)(null),[fe,ge]=(0,T.useState)(!1),[m,h]=(0,T.useState)(null),Se=se(Ke(m?.themeMode)),[Ce,g]=(0,T.useState)(``),[Te,De]=(0,T.useState)(`file`),[Oe,ke]=(0,T.useState)(!1),[_,je]=(0,T.useState)(null),[Ne,Pe]=(0,T.useState)(!1),[Fe,Be]=(0,T.useState)(Dt),[Je,st]=(0,T.useState)(!1),[gt,Wt]=(0,T.useState)(null),[b,qt]=(0,T.useState)(null),[Jt,$t]=(0,T.useState)(null),[rn,x]=(0,T.useState)(!1),[an,C]=(0,T.useState)(null),[pn,hn]=(0,T.useState)(!1),[D,Tn]=(0,T.useState)(null),[O,Dn]=(0,T.useState)(null),[On,kn]=(0,T.useState)(``),[An,Mn]=(0,T.useState)(!1),[Nn,Pn]=(0,T.useState)([]),[Fn,In]=(0,T.useState)(null),[k,Ln]=(0,T.useState)(!1),[Rn,zn]=(0,T.useState)(null),[Bn,Vn]=(0,T.useState)(``),[Hn,Un]=(0,T.useState)(mn),[Kn,er]=(0,T.useState)(null),[ir,fr]=(0,T.useState)(null),[hr,gr]=(0,T.useState)(``),[ni,ri]=(0,T.useState)(``),[ii,ai]=(0,T.useState)(null),[oi,si]=(0,T.useState)({}),[P,ci]=(0,T.useState)(null),[F,Oi]=(0,T.useState)(null),[ki,Ai]=(0,T.useState)(!1),[ji,Vi]=(0,T.useState)(null),[K,da]=(0,T.useState)(null),[ya,J]=(0,T.useState)(null),ba=(0,T.useRef)(!1),[xa,Sa]=(0,T.useState)(A[0].id),[Ca,wa]=(0,T.useState)([]),[Ta,Ea]=(0,T.useState)(null),[Da,Oa]=(0,T.useState)(``),[ka,Aa]=(0,T.useState)(!1),[ja,Ma]=(0,T.useState)(null),[Na,Pa]=(0,T.useState)(null),[Fa,Ia]=(0,T.useState)(``),[La,Ra]=(0,T.useState)(null),[za,Ba]=(0,T.useState)(!1),[Va,Ha]=(0,T.useState)(null),[Ua,Wa]=(0,T.useState)(null),[Ga,Ka]=(0,T.useState)(null),[qa,Ja]=(0,T.useState)(null),[Ya,Xa]=(0,T.useState)(!1),[Za,Qa]=(0,T.useState)(!1),[$a,eo]=(0,T.useState)(``),to=(0,T.useRef)(null),no=(0,T.useRef)({}),ro=(0,T.useRef)(null),io=m!==null,ao=(0,T.useRef)(null),Y=(0,T.useRef)(0),oo=()=>{ao.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=m?.defaultView??ft(),so=m?.themePresets??[],Z=t?.platform===`windows`,co=new Set(m?.contextMenuHidden??[]),lo=jt(Z),uo=lo.filter(e=>e.scope!==`folder`&&!co.has(e.id)),fo=Z?b?b.registered&&b.pathMatches:!1:m?.archiveHandler??y().archiveHandler,po=b?.registered??m?.archiveHandler??y().archiveHandler,mo=Z?Jt?Jt.registered&&Jt.pathMatches:!1:m?.defaultFileManager??y().defaultFileManager,ho=Z?Fe.registered&&Fe.pathMatches:m?.linksEnabled??y().linksEnabled;nn(to,s??null,`section`,ee??(()=>void 0),[m]),(0,T.useEffect)(()=>{if(!io)return;let e=to.current;if(!e)return;let t=()=>{if(!e.isConnected||ao.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=A[0].id,a=i;for(let{id:e}of A){let t=no.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?Sa(a):Sa(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of A){let t=no.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[io]);let Q=e=>t=>{no.current[e]=t},go=()=>{if(Y.current!==0)return;let e=()=>{let t=to.current,n=ao.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){ao.current=null,Y.current=0;return}let r=n.index>=0?A[n.index]?.id:void 0,i=r?no.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){ao.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),ao.current=null,Y.current=0;return}let u=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*u,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),ao.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},_o=e=>{let t=to.current,n=no.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(oo(),qe(t),Sa(e)):(qe(t),ao.current={index:A.findIndex(t=>t.id===e),top:r},Sa(e),go())};(0,T.useEffect)(()=>{if(!io)return;let e=ro.current,t=e?.querySelector(`[data-section="${xa}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[xa,io]),(0,T.useEffect)(()=>{if(!io)return;let e=to.current;if(!e)return;let t=()=>{oo(),qe(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&ro.current?.contains(t)||oo()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||ro.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||ro.current?.contains(r))||tr.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),oo(),qe(e)}},[io]);let vo=(0,T.useRef)(0),yo=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<vo.current)return;vo.current=r+220;let i=ao.current?.index??A.findIndex(e=>e.id===xa),a=Math.min(Math.max((i<0?0:i)+t,0),A.length-1);a!==(i<0?0:i)&&_o(A[a].id)};(0,T.useEffect)(()=>{io&&i&&_o(i)},[i,io]),(0,T.useEffect)(()=>{let e=Qt();e?oe(e):me().then(e=>oe(e.available),()=>oe([]))},[]),(0,T.useEffect)(()=>{Xt().then(wa,()=>wa([]))},[]),(0,T.useEffect)(()=>{vt().then(Ka,()=>Ka(null))},[]),(0,T.useEffect)(()=>{let e=e=>Qa(e.available);return wt().then(e,()=>Qa(!1)),Et(e)},[]),(0,T.useEffect)(()=>{de().then(Oi,()=>void 0)},[]),(0,T.useEffect)(()=>{ut().then(p,()=>p(null)),ct().then(h,()=>h(null)),St().then(Be,()=>Be(Dt)),et().then(qt,()=>qt(null)),nt().then($t,()=>$t(null)),bn().then(Pn,()=>Pn([])),at().then(Wa,()=>Wa(null))},[]),(0,T.useEffect)(()=>{let e=()=>{document.hidden||Tt().then(je,()=>je(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e},n=Object.keys(e);n.every(e=>t[e]===m[e])||(h(t),n.some(e=>Gn.has(e)&&t[e]!==m[e])&&ht(),h(await mt(t)),a())},bo=async e=>{if(!m)return;if(e===`startup`){await Ts(`none`),await $({startHidden:!1});return}let t=rr[e];if(!t?.length)return;let n=await tt(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},xo=e=>e?m?.backgroundLooks[e]??null:null,So=e=>{let t=xo(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},Co=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},wo=e=>{m&&$({backgroundSource:e,backgroundLooks:Co(m),...So(e)})},To=e=>{m&&$({...e,backgroundLooks:Co({...m,...e})})},Eo=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Do=async e=>{let t=await kt(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:Co(m),...So(r)})},Oo=async()=>{let e=$a.trim();if(!m||!Ie(e))return;let t=m.backgroundCustom,n=`url:${e}`;eo(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:Co(m),...So(n)})},ko=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:Co(m),...So(null)}:{}})},Ao=async()=>{if(!m)return;let e=await Kt();if(!e)return;let n=t?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${n}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},jo=()=>{let e=hr.trim();m&&e&&!m.protectedPaths.includes(e)&&(gr(``),$({protectedPaths:[...m.protectedPaths,e]}))},Mo=()=>{if(!m||!Kn)return;let e=Kn.value.trim(),t=Kn.from;er(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},No=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},Po=async()=>{let e=await pt();e.length>0&&await $({protectedPaths:e})},Fo=()=>{if(!m||!ir)return;let e=ir.value.trim(),t=ir.from;fr(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},Io=()=>{let e=ni.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(ri(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},Lo=async()=>{if(!m)return;let e=await Kt();if(!e)return;let n=t?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${n}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},Ro=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},zo=async()=>{let e=await tt();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},Bo=()=>{if(!m||ii===null)return;let e=ii.trim()||y().timeFormatPattern;ai(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},Vo=Qe(m?.accentColor,Ze),Ho=Qe(m?.secondaryColor,Ge),Uo=(e,t)=>{m&&(dn(e),dn(t),$({accentColor:e,secondaryColor:t}))},Wo=async()=>{Ai(!0),Vi(null);try{Oi(await ce())}catch{Vi(d(`could_not_check_for_updates`))}finally{Ai(!1)}},Go=async()=>{if(Z){ba.current=!1,Vi(null),da({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await ye();e.ok||Ko(e.error??``)}catch(e){Ko(He(e))}}},Ko=e=>da(t=>t&&{...t,phase:`error`,error:e}),qo=()=>{da(null),ue().catch(e=>Vi(He(e)))},Jo=async()=>{da(e=>e&&{...e,phase:`installing`});try{let e=await re();e.ok||Ko(e.error??d(`the_update_failed`))}catch(e){Ko(He(e))}};(0,T.useEffect)(()=>_e(e=>da(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,T.useEffect)(()=>e(e=>da(t=>t&&{...t,changelog:e.text})),[]),(0,T.useEffect)(()=>{K?.phase!==`ready`||ba.current||(ba.current=!0,Jo())},[K?.phase]);let Yo=async()=>{if(!m||!P)return;let e=P.name.trim()||`${P.accent.toUpperCase()} / ${P.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:P.accent,secondary:P.secondary}];ci(null),await $({themePresets:t})},Xo=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},Zo=async()=>{let e=Bn.trim();if(e&&!k){Ln(!0),zn(null);try{Pn(await Sn(e,Hn)),Vn(``)}catch{zn(d(`could_not_add_the_tag`))}finally{Ln(!1)}}},Qo=async(e,t)=>{Pn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await Cn(e,t)||zn(d(`could_not_change_the_tag_s_color`))},$o=async e=>{if(k)return;Ln(!0),zn(null);let t=await xn(e);Pn(await bn()),t||zn(`"${e}" is still used by a folder whose index could not be updated.`),Ln(!1)},es=async()=>{let e=Fn;if(!e||k)return;let t=e.value.trim();t.length===0||t===e.name?In(null):(Ln(!0),zn(null),await wn(e.name,t)?(Pn(await bn()),In(null)):zn(`Could not rename "${e.name}".`),Ln(!1))},ts=async e=>{let t=new Set(X.columns??ft().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Xe.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},ns=async e=>{if(!m)return;let t=m.contextMenuHidden.includes(e)?m.contextMenuHidden.filter(t=>t!==e):[...m.contextMenuHidden,e];await $({contextMenuHidden:t})},rs=async()=>{if(Je)return;let e=!ho;st(!0),Wt(null);try{let t=await Ct(e),n=t.registered&&t.pathMatches;Be(t),h(e=>e&&{...e,linksEnabled:n}),a(),n!==e&&Wt(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Wt(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{st(!1)}},is=async e=>{if(!fe){ge(!0);try{p(await _t(e)),a()}finally{ge(!1)}}},as=async()=>{if(pn||!m)return;let e=!mo;hn(!0),Tn(null);try{let t=await dt(e);$t(t);let n=Z?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:n}),a(),Z&&n!==e&&Tn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Tn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{hn(!1)}},os=async()=>{if(!rn){x(!0),C(null);try{let e=await $e();qt(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),a(),t||C(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{C(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{x(!1)}}},ss=async()=>{if(!rn){x(!0),C(null);try{let e=await lt();qt(e),h(e=>e&&{...e,archiveHandler:!1}),a(),e.registered&&C(`The registration is still there. Try turning it off again.`)}catch{C(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{x(!1)}}},cs=async e=>{if(!za){Ba(!0),Ha(null);try{Wa(await e())}catch{Ha(d(`could_not_update_saved_archive_passwords`))}finally{Ba(!1)}}},ls=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,T.useEffect)(()=>{Gt().then(Ma,()=>void 0)},[]);let us=At(m?.shortcuts),ds=e=>e===qn?Pt(m?.globalHotkey):us[e],fs=(0,T.useMemo)(()=>{let e=new Map;for(let{id:t}of Jn)for(let n of t===qn?Pt(m?.globalHotkey):us[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[us,m?.globalHotkey]),ps=e=>{let t=new Set;for(let n of ds(e))for(let r of fs.get(n)??[]){if(r===e)continue;let n=Jn.find(e=>e.id===r);n&&t.add(d(n.label))}return[...t]},ms=(e,t)=>{$(e===qn?{globalHotkey:t.length>0?Rt(t):null}:{shortcuts:{...m?.shortcuts,[e]:Rt(t)}})},hs=(e,t)=>{let n=[...ds(e)];n.splice(t,1),ms(e,n)};(0,T.useEffect)(()=>{if(!O)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...ds(O.action)];O.index>=0?t[O.index]=e:t.includes(e)||t.push(e),Dn(null),kn(``),ms(O.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){Dn(null),kn(``);return}if(e(n.key)){O.action===`openInNewTab`?t(It(n)):kn(It(n));return}let r=It(n);r&&t(r)},r=t=>{e(t.key)&&kn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[O,m]);let gs=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},_s=(e,t)=>{let n=t??oi[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};si(t=>({...t,[e]:void 0})),$(i)},vs=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;Ea(null),await $({sharePortMode:`custom`,sharePort:n}),await Yt(n,`custom`)},ys=async e=>{let t=e===`custom`,n=t?m?.sharePort??y().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await Yt(n,t?`custom`:`random`)};(0,T.useEffect)(()=>{Bt().then(Aa,()=>void 0)},[]);let bs=async()=>{Da.length!==0&&(Aa(await Vt(Da)),Oa(``))},xs=async()=>{Aa(await Vt(null))},Ss=async()=>{let e=await kt([`.pfx`,`.p12`]);e&&(Pa(e),Ia(``),Ra(null))},Cs=async()=>{if(Na)try{Ma(await Ht(Na,Fa.length>0?Fa:null)),Pa(null),Ia(``),Ra(null)}catch(e){Ra(He(e))}},ws=async()=>{try{Ma(await Ut()),Ra(null)}catch(e){Ra(He(e))}},Ts=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;Xa(!0),Ja(null);try{let e=await xt(t);Ka(e),Ja(e.error),e.error||await $({startupMode:t})}finally{Xa(!1)}},Es=async e=>{await $({galleryRoots:e.length>0?e:null})},Ds=async()=>{let e=await Kt(),t=m?.galleryRoots??[];e&&!t.some(t=>Re(t,e))&&await Es([...t,e])},Os=async()=>{let e=Ce.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await ls(e,Te),g(``))},ks=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return m?(0,E.jsxs)(pr,{children:[(0,E.jsxs)(mr,{ref:to,children:[(0,E.jsxs)(M,{ref:Q(`application`),children:[(0,E.jsx)(j,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>J({id:`application`,label:`application`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`version`)}),(0,E.jsx)(U,{children:t?`v${t.version}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`platform`)}),(0,E.jsx)(U,{children:t?.platform??`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`language`)}),(0,E.jsx)(V,{children:d(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(dr,{disabled:!m,onChange:e=>void $({language:e}),options:[$n,...ie.length>0?ie:[Yn]],value:m?.language??Yn})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`picker_window_size`)}),(0,E.jsx)(V,{children:d(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Di,{inputMode:`numeric`,onBlur:e=>_s(`width`,e.currentTarget.value),onChange:e=>si(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:oi.width??String(m?.pickerWindowWidth??y().pickerWindowWidth)}),(0,E.jsx)(U,{children:`×`}),(0,E.jsx)(Di,{inputMode:`numeric`,onBlur:e=>_s(`height`,e.currentTarget.value),onChange:e=>si(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:oi.height??String(m?.pickerWindowHeight??y().pickerWindowHeight)})]})]}),Z&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`windows_properties`)}),(0,E.jsx)(V,{children:d(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.systemPropertiesSheet??y().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`web_server_port`)}),(0,E.jsx)(V,{children:d(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(en,{disabled:!m,onChange:e=>void ys(e),options:[{value:`random`,label:d(`random`)},{value:`custom`,label:d(`custom_port`)}],value:m?.sharePortMode??y().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`custom_port`)}),(0,E.jsx)(V,{children:d(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Di,{inputMode:`numeric`,onBlur:e=>void vs(e.currentTarget.value),onChange:e=>Ea(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:Ta??(m?.sharePort?String(m.sharePort):``)})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`link_paths`)}),(0,E.jsx)(V,{children:d(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(en,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:d(`relative`)},{value:`absolute`,label:d(`absolute`)}],value:m?.linkPathMode??y().linkPathMode,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`open_yafm_links`)}),(0,E.jsx)(V,{children:d(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Fe.registered&&!Fe.pathMatches&&(0,E.jsx)(H,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Fe.registeredPath??`?`})}),gt&&(0,E.jsx)(H,{children:gt})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Ei,{$on:ho,children:d(ho?`active`:`off`)}),(0,E.jsx)(W,{$on:ho,disabled:Je,onClick:()=>void rs(),title:d(ho?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`use_as_the_default_file_manager`)}),(0,E.jsx)(V,{children:d(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Jt?.registered&&!Jt.pathMatches&&(0,E.jsx)(H,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Jt.registeredPath??`?`})}),D&&(0,E.jsx)(H,{children:D})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Ei,{$on:mo,children:d(mo?`active`:`off`)}),(0,E.jsx)(W,{$on:mo,disabled:!m||pn,onClick:()=>void as(),title:d(mo?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`open_archives_with_this_app`)}),(0,E.jsx)(V,{children:d(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,E.jsx)(V,{children:d(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),b?.registered&&!b.pathMatches&&(0,E.jsx)(H,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:b.registeredPath??`?`})}),an&&(0,E.jsx)(H,{children:an})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Ei,{$on:fo,children:d(fo?`active`:`off`)}),(0,E.jsxs)(q,{disabled:!m||rn||fo,onClick:()=>void os(),type:`button`,children:[(0,E.jsx)(Me,{size:13}),d(`register`)]}),t?.platform===`windows`&&(0,E.jsxs)(q,{onClick:()=>void Ee(`ms-settings:defaultapps`),type:`button`,children:[(0,E.jsx)(ne,{size:13}),d(`default_apps`)]}),(0,E.jsxs)(wi,{disabled:!m||rn||!po,onClick:()=>void ss(),type:`button`,children:[(0,E.jsx)(u,{size:13}),d(`unregister`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reopen_the_tabs_that_were_open`)}),(0,E.jsx)(V,{children:d(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,E.jsx)(W,{$on:m?.restoreTabs??y().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:(0,E.jsx)(G,{})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`share-access`),children:[(0,E.jsx)(j,{note:`share_access_note`,title:`share_access`,onReset:()=>J({id:`share-access`,label:`share_access`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`share_access_require_approval`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`share_access_note`)})]}),(0,E.jsx)(W,{$on:m?.shareAccessEnabled??y().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??y().shareAccessEnabled)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(L,{children:(0,E.jsx)(z,{children:d(`share_access_approval_minutes`)})}),(0,E.jsx)(R,{children:(0,E.jsx)(li,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??y().shareApprovalMinutes})})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(L,{children:(0,E.jsx)(z,{children:d(`share_access_denial_seconds`)})}),(0,E.jsx)(R,{children:(0,E.jsx)(li,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??y().shareDenialSeconds})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:(0,E.jsx)(z,{children:d(`password`)})}),(0,E.jsx)(V,{children:d(`share_access_password_note`)}),ka&&(0,E.jsx)(V,{children:d(`share_access_password_is_set`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ui,{autoComplete:`new-password`,onChange:e=>Oa(e.target.value),placeholder:d(`password`),type:`password`,value:Da}),(0,E.jsxs)(q,{disabled:Da.length===0,onClick:()=>void bs(),type:`button`,children:[(0,E.jsx)(te,{size:13}),d(`save`)]}),ka&&(0,E.jsxs)(wi,{onClick:()=>void xs(),type:`button`,children:[(0,E.jsx)(u,{size:13}),d(`clear`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`share_access_https`)}),(0,E.jsx)(V,{children:d(`share_access_https_note`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Ei,{$on:m?.shareHttps??y().shareHttps,children:m?.shareHttps?d(`active`):d(`off`)}),(0,E.jsx)(W,{$on:m?.shareHttps??y().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??y().shareHttps)}),title:m?.shareHttps?d(`share_access_https_off`):d(`share_access_https_on`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`share_access_certificate`)}),(0,E.jsx)(V,{children:ja?`${ja.subject} · ${d(`share_access_expires`)}: ${new Date(ja.expiresAt).toLocaleString()}`:d(`share_access_certificate_self_signed`)}),ja&&(0,E.jsx)(V,{children:ja.selfSigned?d(`share_access_certificate_self_signed`):d(`share_access_certificate_imported`)}),La&&(0,E.jsx)(H,{children:La})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(S,{onClick:()=>void Ss(),type:`button`,children:d(`share_access_import_certificate`)}),(0,E.jsx)(S,{onClick:()=>void ws(),type:`button`,children:d(`share_access_reset_certificate`)})]})]}),Na&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`password`)}),(0,E.jsx)(V,{children:Na})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ui,{autoComplete:`off`,onChange:e=>Ia(e.target.value),placeholder:d(`password`),type:`password`,value:Fa}),(0,E.jsx)(S,{onClick:()=>void Cs(),type:`button`,children:d(`ok`)}),(0,E.jsx)(S,{onClick:()=>Pa(null),type:`button`,children:d(`cancel`)})]})]}),(0,E.jsx)(I,{children:(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:(0,E.jsx)(z,{children:d(`devices`)})}),(0,E.jsx)(V,{children:d(`share_access_devices_note`)})]})}),(0,E.jsx)(ar,{approvalMinutes:m?.shareApprovalMinutes??y().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??y().shareDenialSeconds})]})]}),(0,E.jsxs)(M,{ref:Q(`startup`),children:[(0,E.jsx)(j,{note:Za?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>J({id:`startup`,label:`startup`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`start_with_the_computer`)}),(0,E.jsx)(V,{children:d(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),qa&&(0,E.jsx)(H,{children:qa}),Ga&&!Ga.supported&&(0,E.jsx)(H,{children:d(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(en,{disabled:!m||Ya||Ga!==null&&!Ga.supported,onChange:e=>void Ts(e),options:[{value:`none`,label:d(`none`)},{value:`shortcut`,label:d(`shortcut`)},{value:`task`,label:d(`scheduled_task`)}],value:Ga?.mode??m?.startupMode??y().startupMode,width:170})})]}),Za&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`start_hidden_in_the_tray`)}),(0,E.jsx)(V,{children:d(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.startHidden??y().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:(0,E.jsx)(G,{})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`fonts`),children:[(0,E.jsx)(j,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>J({id:`fonts`,label:`fonts`})}),(0,E.jsxs)(N,{children:[Zt.map(e=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(e.label)}),(0,E.jsx)(V,{children:d(`falls_back_to_font_until_another_family_is_chosen`,{font:d(e.fallback)})})]}),(0,E.jsx)(R,{children:(0,E.jsx)(jn,{defaultLabel:d(e.fallback),disabled:!m,fonts:Ca,onChange:t=>void ks(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reset`)}),(0,E.jsx)(V,{children:d(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,E.jsx)(o,{size:13}),d(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`time`),children:[(0,E.jsx)(j,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>J({id:`time`,label:`time_format`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(vr,{children:[(0,E.jsxs)(yr,{children:[(0,E.jsx)(z,{children:d(`format`)}),(0,E.jsx)(V,{children:d(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,E.jsx)(Zi,{children:Zn.map(e=>(0,E.jsx)(Qi,{$active:(m?.timeFormat??y().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:d(e.label)},e.id))}),(m?.timeFormat??y().timeFormat)===`custom`&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)($i,{"aria-label":d(`pattern`),onBlur:Bo,onChange:e=>ai(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Bo()):e.key===`Escape`&&ai(null)},spellCheck:!1,value:ii??m?.timeFormatPattern??y().timeFormatPattern}),(0,E.jsx)(V,{children:d(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,E.jsxs)(ea,{children:[(0,E.jsx)(`span`,{children:d(`preview`)}),(0,E.jsx)(`code`,{children:Ye(Qn,m?.timeFormat,ii??m?.timeFormatPattern)})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`relative_times`)}),(0,E.jsx)(V,{children:d(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Ei,{$on:m?.relativeTime??y().relativeTime,children:m?.relativeTime??y().relativeTime?d(`active`):d(`off`)}),(0,E.jsx)(W,{$on:m?.relativeTime??y().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??y().relativeTime)}),title:d(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`switch_to_the_full_time_after`)}),(0,E.jsx)(V,{children:d(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(En,{disabled:!(m?.relativeTime??y().relativeTime),minutes:m?.relativeTimeWindowMinutes??y().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`updates`),children:[(0,E.jsx)(j,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`current_version`)}),(0,E.jsx)(U,{children:t?`v${t.version}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`latest_version`)}),(0,E.jsx)(U,{children:F?`v${F.latest}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:F?F.available?d(`version_version_is_available`,{version:F.latest}):d(`you_are_on_the_latest_version`):d(`not_checked_yet`)}),(0,E.jsx)(V,{children:F?.available?d(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):d(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,E.jsxs)(R,{children:[F?.available&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(q,{onClick:()=>void we(),type:`button`,children:[(0,E.jsx)(he,{size:13}),d(`open_release_page`)]}),Z&&(0,E.jsxs)(q,{disabled:K!==null,onClick:()=>void Go(),type:`button`,children:[(0,E.jsx)(c,{size:13}),d(`download_and_install`)]})]}),(0,E.jsxs)(q,{disabled:ki||K!==null,onClick:()=>void Wo(),type:`button`,children:[(0,E.jsx)(o,{size:13}),d(ki?`checking`:`check_for_updates`)]}),(0,E.jsxs)(q,{onClick:()=>void Ae(),type:`button`,children:[(0,E.jsx)(le,{size:13}),d(`open_log_folder`)]}),(0,E.jsxs)(q,{onClick:()=>void yt(),type:`button`,children:[(0,E.jsx)(le,{size:13}),d(`open_crash_dumps`)]})]})]}),ji&&(0,E.jsx)(I,{children:(0,E.jsx)(H,{children:ji})})]})]}),(0,E.jsxs)(M,{ref:Q(`colors`),children:[(0,E.jsx)(j,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>J({id:`colors`,label:`colors`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(vr,{children:[(0,E.jsxs)(yr,{children:[(0,E.jsx)(z,{children:d(`theme`)}),(0,E.jsx)(V,{children:d(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,E.jsx)(Zi,{children:Xn.map(e=>(0,E.jsx)(Qi,{$active:(m?.themeMode??y().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:d(e.label)},e.id))})]}),(0,E.jsxs)(vr,{children:[(0,E.jsxs)(yr,{children:[(0,E.jsx)(z,{children:d(`presets`)}),(0,E.jsx)(V,{children:d(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,E.jsxs)(br,{children:[_n.map(e=>(0,E.jsxs)(xr,{$on:Vo.toLowerCase()===e.accent&&Ho.toLowerCase()===e.secondary,onClick:()=>Uo(e.accent,e.secondary),title:`${d(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,E.jsxs)(Sr,{$accent:e.accent,$secondary:e.secondary,children:[(0,E.jsx)(Cr,{}),(0,E.jsx)(wr,{}),(0,E.jsx)(Tr,{style:{background:e.accent}}),(0,E.jsx)(Er,{style:{background:e.secondary}}),(0,E.jsx)(Dr,{})]}),(0,E.jsx)(Or,{children:d(e.name)})]},e.name)),so.map((e,t)=>(0,E.jsxs)(kr,{children:[(0,E.jsxs)(xr,{$on:Vo.toLowerCase()===e.accent.toLowerCase()&&Ho.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>Uo(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,E.jsxs)(Sr,{$accent:e.accent,$secondary:e.secondary,children:[(0,E.jsx)(Cr,{}),(0,E.jsx)(wr,{}),(0,E.jsx)(Tr,{style:{background:e.accent}}),(0,E.jsx)(Er,{style:{background:e.secondary}}),(0,E.jsx)(Dr,{})]}),(0,E.jsx)(Or,{children:e.name})]}),(0,E.jsx)(Ar,{onClick:()=>void Xo(t),title:d(`remove_preset`),type:`button`,children:(0,E.jsx)(u,{size:9})})]},`${e.name}-${t}`)),P?(0,E.jsxs)(Mr,{children:[(0,E.jsxs)(Sr,{$accent:P.accent,$secondary:P.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,E.jsx)(Cr,{}),(0,E.jsx)(wr,{}),(0,E.jsx)(Tr,{style:{background:P.accent}}),(0,E.jsx)(Er,{style:{background:P.secondary}}),(0,E.jsx)(Dr,{})]}),(0,E.jsx)(Nr,{autoFocus:!0,maxLength:24,onChange:e=>ci({...P,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Yo()):e.key===`Escape`&&(e.preventDefault(),ci(null))},placeholder:d(`preset_name`),spellCheck:!1,value:P.name}),(0,E.jsxs)(S,{onClick:()=>void Yo(),type:`button`,children:[(0,E.jsx)(te,{size:13}),d(`save`)]}),(0,E.jsxs)(S,{onClick:()=>ci(null),type:`button`,children:[(0,E.jsx)(u,{size:13}),d(`cancel`)]})]}):(0,E.jsxs)(jr,{disabled:!m,onClick:()=>ci({name:``,accent:Vo,secondary:Ho}),title:d(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,E.jsx)(v,{size:12}),d(`add_preset`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`accent_color`)}),(0,E.jsx)(V,{children:d(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(fn,{ariaLabel:d(`accent_color`),disabled:!m,variant:`well`,value:Vo,onChange:e=>void $({accentColor:e})}),(0,E.jsx)(Ti,{children:Vo.toUpperCase()})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`secondary_color`)}),(0,E.jsx)(V,{children:d(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(fn,{ariaLabel:d(`secondary_color`),disabled:!m,variant:`well`,value:Ho,onChange:e=>void $({secondaryColor:e})}),(0,E.jsx)(Ti,{children:Ho.toUpperCase()})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reset_colors`)}),(0,E.jsx)(V,{children:d(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(S,{disabled:!m,onClick:()=>{dn(Vo),dn(Ho),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,E.jsx)(o,{size:13}),d(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`background`),children:[(0,E.jsx)(j,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>J({id:`background`,label:`background`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(vr,{children:[(0,E.jsxs)(yr,{children:[(0,E.jsx)(z,{children:d(`wallpaper`)}),(0,E.jsx)(V,{children:d(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,E.jsx)(zi,{children:(0,E.jsx)(Bi,{$active:!m?.backgroundSource,onClick:()=>wo(null),title:d(`none`),type:`button`,children:(0,E.jsx)(Wi,{children:d(`none`)})})}),(0,E.jsxs)(Ii,{children:[vn.map(e=>(0,E.jsxs)(Li,{children:[(0,E.jsx)(Ri,{children:d(e.name)}),(0,E.jsx)(zi,{children:e.variants.map(t=>(0,E.jsx)(Bi,{$active:m?.backgroundSource===t.id,onClick:()=>wo(t.id),title:`${d(e.name)} · ${d(t.preset)}`,type:`button`,children:(0,E.jsx)(`img`,{alt:``,src:Se===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,E.jsxs)(Li,{children:[(0,E.jsx)(Ri,{children:d(`motion`)}),(0,E.jsx)(zi,{children:gn.map(e=>(0,E.jsxs)(Bi,{$active:m?.backgroundSource===e.id,onClick:()=>wo(e.id),title:d(e.name),type:`button`,children:[(0,E.jsx)(`img`,{alt:``,src:e.poster}),(0,E.jsx)(Hi,{children:(0,E.jsx)(n,{size:11})})]},e.id))})]}),(0,E.jsxs)(Li,{children:[(0,E.jsx)(Ri,{children:d(`custom`)}),(0,E.jsxs)(zi,{children:[(m?.backgroundCustom??[]).map(e=>(0,E.jsx)(ur,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>ko(e),onSelect:()=>wo(Ie(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,E.jsxs)(Ui,{onClick:()=>void Do(We),type:`button`,children:[(0,E.jsx)(v,{size:12}),d(`image_2`)]}),(0,E.jsxs)(Ui,{onClick:()=>void Do([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,E.jsx)(v,{size:12}),d(`video`)]})]})]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`image_or_video_url`)}),(0,E.jsx)(V,{children:d(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Di,{onChange:e=>eo(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Oo()},placeholder:`https://…`,value:$a}),(0,E.jsxs)(S,{disabled:!Ie($a),onClick:()=>void Oo(),type:`button`,children:[(0,E.jsx)(v,{size:13}),d(`add`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`blur`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Fi,{$fill:on(m?.backgroundBlur??y().backgroundBlur,0,40),max:40,min:0,onChange:e=>To({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??y().backgroundBlur}),(0,E.jsxs)(U,{children:[m?.backgroundBlur??y().backgroundBlur,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`saturation`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Fi,{$fill:on(m?.backgroundSaturation??y().backgroundSaturation,0,200),max:200,min:0,onChange:e=>To({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??y().backgroundSaturation}),(0,E.jsxs)(U,{children:[m?.backgroundSaturation??y().backgroundSaturation,`%`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`brightness`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Fi,{$fill:on(m?.backgroundBrightness??y().backgroundBrightness,40,150),max:150,min:40,onChange:e=>To({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??y().backgroundBrightness}),(0,E.jsxs)(U,{children:[m?.backgroundBrightness??y().backgroundBrightness,`%`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reset_the_look`)}),(0,E.jsx)(V,{children:d(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(S,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!xo(m.backgroundSource),onClick:Eo,type:`button`,children:[(0,E.jsx)(o,{size:13}),d(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`safety`),children:[(0,E.jsx)(j,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>J({id:`safety`,label:`safety`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(vr,{children:[(0,E.jsxs)(yr,{children:[(0,E.jsx)(z,{children:d(`protected_folders`)}),(0,E.jsx)(V,{children:d(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,E.jsx)(Gi,{children:(m?.protectedPaths??[]).map(e=>(0,E.jsxs)(Ki,{children:[(0,E.jsx)(qi,{"aria-label":d(`protected_path`),onBlur:Mo,onChange:t=>er({from:e,value:t.target.value}),onFocus:()=>er({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Mo()):e.key===`Escape`&&er(null)},spellCheck:!1,value:(Kn?.from===e?Kn.value:e)??``}),(0,E.jsx)(sn,{onClick:()=>No(e),title:d(`remove`),type:`button`,children:(0,E.jsx)(u,{size:10})})]},e))}),(0,E.jsxs)(Yi,{children:[(0,E.jsx)(Xi,{"aria-label":d(`new_protected_rule`),onChange:e=>gr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),jo())},placeholder:`*.log`,spellCheck:!1,value:hr}),(0,E.jsxs)(S,{onClick:jo,type:`button`,children:[(0,E.jsx)(v,{size:13}),d(`add_the_rule`)]})]}),(0,E.jsxs)(Ji,{children:[(0,E.jsxs)(S,{onClick:()=>void Po(),type:`button`,children:[(0,E.jsx)(o,{size:13}),d(`restore_defaults`)]}),(0,E.jsxs)(S,{onClick:()=>void Ao(),type:`button`,children:[(0,E.jsx)(le,{size:13}),d(`add_folder_2`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`confirmation_delay`)}),(0,E.jsx)(V,{children:d(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Fi,{$fill:on(m?.deleteDelaySeconds??y().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??y().deleteDelaySeconds}),(0,E.jsxs)(U,{children:[m?.deleteDelaySeconds??y().deleteDelaySeconds,`s`]})]})]})]})]}),(0,E.jsxs)(M,{ref:Q(`tags`),children:[(0,E.jsx)(j,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(fn,{ariaLabel:d(`color_of_the_new_tag`),value:Hn,onChange:Un}),(0,E.jsx)(Di,{onChange:e=>Vn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Zo())},placeholder:d(`new_tag`),spellCheck:!1,value:Bn})]}),(0,E.jsx)(V,{children:d(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(S,{disabled:k||Bn.trim().length===0,onClick:()=>void Zo(),type:`button`,children:[(0,E.jsx)(v,{size:13}),d(`add`)]})})]}),Rn&&(0,E.jsx)(I,{children:(0,E.jsx)(H,{children:Rn})}),Nn.length===0&&(0,E.jsx)(I,{children:(0,E.jsx)(V,{children:d(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),Nn.map(e=>(0,E.jsx)(I,{children:Fn?.name===e.name?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(fn,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:k,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void Qo(e.name,t)}),(0,E.jsx)(Ci,{autoFocus:!0,disabled:k,onChange:t=>In({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),es()):e.key===`Escape`&&(e.preventDefault(),In(null))},value:Fn.value})]}),(0,E.jsx)(V,{children:d(`press_enter_to_save_escape_to_cancel`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsxs)(S,{disabled:k,onClick:()=>void es(),type:`button`,children:[(0,E.jsx)(te,{size:13}),d(`save`)]}),(0,E.jsxs)(S,{disabled:k,onClick:()=>In(null),type:`button`,children:[(0,E.jsx)(u,{size:13}),d(`cancel`)]})]})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(fn,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:k,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void Qo(e.name,t)}),(0,E.jsx)(z,{children:e.name})]}),(0,E.jsx)(V,{children:Ue(d,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsxs)(S,{disabled:k,onClick:()=>In({name:e.name,value:e.name}),type:`button`,children:[(0,E.jsx)(pe,{size:13}),d(`edit`)]}),(0,E.jsxs)(wi,{disabled:k,onClick:()=>void $o(e.name),type:`button`,children:[(0,E.jsx)(ae,{size:13}),d(`remove`)]})]})]})},e.name))]})]}),(0,E.jsxs)(M,{ref:Q(`files-view`),children:[(0,E.jsx)(j,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>J({id:`files-view`,label:`files_view`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`default_view`)}),(0,E.jsx)(V,{children:d(`the_mode_every_folder_starts_with_auto_list_or_grid_a_folder_can_still_remember_its_own_from_the_title_bar`)}),X.mode===`auto`&&(0,E.jsx)(V,{children:d(`auto_view_note`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(Ni,{children:[(0,E.jsx)(Pi,{$on:X.mode===`auto`,onClick:()=>void $({defaultView:{...X,mode:`auto`}}),type:`button`,children:d(`auto`)}),(0,E.jsx)(Pi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:d(`list`)}),(0,E.jsx)(Pi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:d(`grid`)})]})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`show_categories_in_list_view`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`show_categories_in_list_view_note`)})]}),(0,E.jsx)(W,{$on:X.showListCategories??!1,onClick:()=>void $({defaultView:{...X,showListCategories:!(X.showListCategories??!1)}}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`show_categories_in_grid_view`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`show_categories_in_grid_view_note`)})]}),(0,E.jsx)(W,{$on:X.showGridCategories??!0,onClick:()=>void $({defaultView:{...X,showGridCategories:!(X.showGridCategories??!0)}}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`list_icon_size`)}),(0,E.jsx)(V,{children:d(`the_icon_in_the_list_rows`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Fi,{$fill:on(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,E.jsxs)(U,{children:[X.iconSize,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`grid_size`)}),(0,E.jsx)(V,{children:d(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Fi,{$fill:on(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,E.jsxs)(U,{children:[X.gridSize,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`selection_checkboxes`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,E.jsx)(W,{$on:m?.showCheckboxes??y().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??y().showCheckboxes)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`open_with_a_single_click`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,E.jsx)(W,{$on:m?.openOnSingleClick??y().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??y().openOnSingleClick)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`open_the_file_tray_while_dragging`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,E.jsx)(W,{$on:m?.trayAutoShow??y().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??y().trayAutoShow)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`confirm_before_deleting`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,E.jsx)(W,{$on:m?.confirmDelete??y().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??y().confirmDelete)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`automatic_rename_suffix`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(en,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??y().conflictNameStyle,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`default_conflict_handling`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(en,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:d(`no_action_selected`)},{value:`overwrite`,label:d(`overwrite`)},{value:`rename`,label:d(`rename`)},{value:`skip`,label:d(`skip`)}],value:m?.conflictDefaultAction??y().conflictDefaultAction,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`remember_the_last_conflict_choice`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.conflictRememberChoice??y().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??y().conflictRememberChoice)}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`play_audio_in_video_previews`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,E.jsx)(W,{$on:m?.previewVideoAudio??y().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??y().previewVideoAudio)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`autoplay_video_previews`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,E.jsx)(W,{$on:m?.previewVideoAutoplay??y().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??y().previewVideoAutoplay)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`autoplay_audio_previews`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,E.jsx)(W,{$on:m?.previewAudioAutoplay??y().previewAudioAutoplay,disabled:!m,onClick:()=>void $({previewAudioAutoplay:!(m?.previewAudioAutoplay??y().previewAudioAutoplay)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`preview_panel_under_the_list`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,E.jsx)(W,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsx)(I,{children:(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`columns`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,E.jsx)(I,{children:(0,E.jsxs)(ta,{children:[Xe.map(e=>(0,E.jsxs)(na,{children:[(0,E.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void ts(e.id),type:`checkbox`}),(0,E.jsx)(`span`,{children:d(e.label)})]},e.id)),(0,E.jsxs)(na,{children:[(0,E.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void ts(`linkTarget`),type:`checkbox`}),(0,E.jsx)(`span`,{children:d(`link_target_after_the_name`)})]})]})}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`extract_nested_archives`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,E.jsx)(W,{$on:m?.extractNestedArchives??y().extractNestedArchives,disabled:!m,onClick:()=>void $({extractNestedArchives:!(m?.extractNestedArchives??y().extractNestedArchives)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`delete_nested_archives`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,E.jsx)(W,{$on:m?.deleteNestedArchives??y().deleteNestedArchives,disabled:!m||!(m?.extractNestedArchives??y().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(m?.deleteNestedArchives??y().deleteNestedArchives)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`free_the_archive_s_space_while_extracting`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,E.jsx)(W,{$on:m?.extractInPlace??y().extractInPlace,disabled:!m,onClick:()=>void $({extractInPlace:!(m?.extractInPlace??y().extractInPlace)}),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(fa,{children:[d(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,E.jsx)(w,{}),` `,d(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,E.jsxs)(M,{ref:Q(`archive-passwords`),children:[(0,E.jsx)(j,{note:`archive_password_manager_note`,title:`archive_password_manager`,onReset:()=>J({id:`archive-passwords`,label:`archive_password_manager`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`auto_decrypt_saved_archives`)}),(0,E.jsx)(w,{})]}),(0,E.jsx)(V,{children:d(`auto_decrypt_saved_archives_note`)})]}),(0,E.jsx)(W,{$on:m?.archivePasswordAutoDecrypt??y().archivePasswordAutoDecrypt,disabled:!m,onClick:()=>void $({archivePasswordAutoDecrypt:!(m?.archivePasswordAutoDecrypt??y().archivePasswordAutoDecrypt)}),title:d(`auto_decrypt_saved_archives`),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(di,{children:[(0,E.jsxs)(fi,{children:[(0,E.jsx)(pi,{children:d(`saved_archive_passwords`)}),(0,E.jsx)(mi,{children:d(`saved_archive_passwords_note`)})]}),(Ua?.passwords??[]).length===0?(0,E.jsx)(hi,{children:d(`saved_archive_passwords_empty`)}):(Ua?.passwords??[]).map(e=>{let t=(Ua?.archives??[]).filter(t=>t.password===e.password).length;return(0,E.jsxs)(gi,{children:[(0,E.jsxs)(_i,{children:[(0,E.jsx)(vi,{title:e.password,children:e.password}),(0,E.jsx)(yi,{children:Ue(d,t,`used_by_1_archive`,`used_by_count_archives`)})]}),(0,E.jsx)(bi,{"aria-label":d(`remove_saved_password`),disabled:za,onClick:()=>void cs(()=>rt(e.password)),title:d(`remove_saved_password`),type:`button`,children:(0,E.jsx)(ae,{size:12})})]},e.password)})]}),(0,E.jsxs)(di,{children:[(0,E.jsxs)(fi,{children:[(0,E.jsx)(pi,{children:d(`saved_archive_auto_decrypt`)}),(0,E.jsx)(mi,{children:d(`saved_archive_auto_decrypt_note`)})]}),(Ua?.archives??[]).length===0?(0,E.jsx)(hi,{children:d(`saved_archive_auto_decrypt_empty`)}):(Ua?.archives??[]).map(e=>(0,E.jsxs)(gi,{children:[(0,E.jsxs)(_i,{children:[(0,E.jsx)(vi,{title:e.path,children:e.path}),(0,E.jsx)(yi,{children:e.autoDecrypt?d(`auto_decrypt`):d(`manual_password`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(W,{$on:e.autoDecrypt,disabled:za,onClick:()=>void cs(()=>ot(e.path,!e.autoDecrypt)),title:d(`auto_decrypt`),type:`button`,children:(0,E.jsx)(G,{})}),(0,E.jsx)(bi,{"aria-label":d(`forget_saved_archive`),disabled:za,onClick:()=>void cs(()=>it(e.path)),title:d(`forget_saved_archive`),type:`button`,children:(0,E.jsx)(ae,{size:12})})]})]},e.path))]}),Va&&(0,E.jsx)(xi,{children:(0,E.jsx)(H,{children:Va})})]})]}),(0,E.jsxs)(M,{ref:Q(`context-menu`),children:[(0,E.jsx)(j,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>J({id:`context-menu`,label:`context_menu`})}),(0,E.jsxs)(N,{children:[Mt.map(e=>{let t=lo.filter(t=>t.scope===e.id);return t.length===0?null:(0,E.jsx)(I,{children:(0,E.jsxs)(pa,{children:[(0,E.jsx)(ma,{children:d(e.label)}),(0,E.jsx)(ta,{children:t.map(e=>(0,E.jsxs)(na,{children:[(0,E.jsx)(`input`,{checked:!co.has(e.id),disabled:!m,onChange:()=>void ns(e.id),type:`checkbox`}),(0,E.jsx)(`span`,{children:d(Ft(e,Z))})]},e.id))})]})},e.id)}),(0,E.jsx)(I,{children:(0,E.jsxs)(pa,{children:[(0,E.jsx)(ma,{children:d(`preview`)}),(0,E.jsx)(ha,{children:uo.map(e=>(0,E.jsxs)(ga,{children:[(0,E.jsx)(_a,{children:e.icon}),(0,E.jsx)(va,{children:d(Ft(e,Z))}),e.submenu&&(0,E.jsx)(be,{size:12})]},e.id))})]})})]})]}),(0,E.jsxs)(M,{ref:Q(`shortcuts`),children:[(0,E.jsx)(j,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>J({id:`shortcuts`,label:`shortcuts`})}),(0,E.jsxs)(N,{children:[Jn.map(({id:e,label:t,note:n})=>{let r=ds(e),i=O?.action===e,a=ps(e);return(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(t)}),(0,E.jsx)(V,{children:d(n)}),a.length>0&&(0,E.jsx)(la,{children:d(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(ra,{children:[r.map((t,n)=>(0,E.jsxs)(ia,{$conflict:(fs.get(t)?.length??0)>1,$listening:i&&O.index===n,children:[(0,E.jsx)(aa,{onClick:()=>Dn({action:e,index:n}),title:d(`click_to_record_this_shortcut_again`),type:`button`,children:i&&O.index===n?On.length>0?`${Lt(On)} + …`:d(`press_a_key`):Lt(t)}),(0,E.jsx)(oa,{onClick:()=>hs(e,n),title:d(`remove`),type:`button`,children:(0,E.jsx)(u,{size:9})})]},t+`-`+n)),r.length===0&&(0,E.jsx)(sa,{children:d(`none`)}),(0,E.jsx)(ca,{$listening:i&&O.index<0,onClick:()=>Dn({action:e,index:-1}),title:d(`add`),type:`button`,children:i&&O.index<0?On.length>0?`${Lt(On)} + …`:d(`press_a_key`):(0,E.jsx)(v,{size:11})})]})})]},e)}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reset`)}),(0,E.jsx)(V,{children:d(`back_to_the_default_combination_for_every_action`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void $({shortcuts:zt(Nt()),globalHotkey:null}),type:`button`,children:[(0,E.jsx)(o,{size:13}),d(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`memory`),children:[(0,E.jsx)(j,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(ei,{children:[(0,E.jsxs)(ti,{children:[(0,E.jsx)(z,{children:d(`process_memory`)}),(0,E.jsx)(U,{children:_?`${ze(_.private)} · ${Br(_.private,_.available)}`:`—`})]}),(0,E.jsx)(ln,{duration:220,floor:2,height:6,radius:3,ratio:_?_.private/Math.max(_.available,1):0,tone:Le(_?_.private/Math.max(_.available,1):0)}),(0,E.jsx)(V,{children:_?d(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:ze(_.available),resident:ze(_.workingSet)}):d(`reading_the_current_usage`)})]}),(0,E.jsxs)(ei,{children:[(0,E.jsxs)(ti,{children:[(0,E.jsx)(z,{children:d(`managed_heap`)}),(0,E.jsx)(U,{children:_?`${ze(_.managed)} · ${Br(_.managed,_.private)}`:`—`})]}),(0,E.jsx)(ln,{duration:220,floor:2,height:6,radius:3,ratio:_?_.managed/Math.max(_.private,1):0,tone:`var(--accent-secondary)`}),(0,E.jsx)(V,{children:d(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,E.jsxs)(ei,{children:[(0,E.jsxs)(ti,{children:[(0,E.jsx)(z,{children:d(`native_and_runtime`)}),(0,E.jsx)(U,{children:_?`${ze(Math.max(0,_.private-_.managed))} · ${Br(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),(0,E.jsx)(ln,{duration:220,floor:2,height:6,radius:3,ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,tone:`var(--accent-primary)`}),(0,E.jsx)(V,{children:d(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`free_memory`)}),(0,E.jsx)(V,{children:d(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void bt().then(je),type:`button`,children:[(0,E.jsx)(ve,{size:13}),d(`trim_now`)]})})]}),Z&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`release_webview_memory`)}),(0,E.jsx)(V,{children:d(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{disabled:Ne,onClick:()=>{Pe(!0),Ot().finally(()=>Pe(!1))},type:`button`,children:[(0,E.jsx)(ve,{size:13}),d(`release_now`)]})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reduce_usage_in_background`)}),(0,E.jsx)(V,{children:d(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.reduceUsageInBackground??y().reduceUsageInBackground,disabled:!m,onClick:()=>void $({reduceUsageInBackground:!(m?.reduceUsageInBackground??y().reduceUsageInBackground)}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`automatic_trim`)}),(0,E.jsx)(V,{children:d(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.memoryAutoTrim??y().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??y().memoryAutoTrim)}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`heap_threshold_mb`)}),(0,E.jsx)(V,{children:d(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(li,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??y().memoryTrimThresholdMb})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`check_every_seconds`)}),(0,E.jsx)(V,{children:d(`seconds_between_background_memory_checks`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(li,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??y().memoryTrimIntervalSeconds})})]}),Za&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`trim_when_hidden_to_the_tray`)}),(0,E.jsx)(V,{children:d(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.memoryTrimOnTray??y().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??y().memoryTrimOnTray)}),type:`button`,children:(0,E.jsx)(G,{})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`overview`),children:[(0,E.jsx)(j,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>J({id:`overview`,label:`overview`})}),(0,E.jsx)(N,{children:(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`recent_items`)}),(0,E.jsx)(V,{children:d(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Di,{max:50,min:0,onChange:e=>void gs(Number(e.target.value)),type:`number`,value:m?.recentLimit??y().recentLimit})})]})})]}),(0,E.jsxs)(M,{ref:Q(`gallery`),children:[(0,E.jsx)(j,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>J({id:`gallery`,label:`gallery`})}),(0,E.jsxs)(N,{children:[(m?.galleryRoots??[]).map(e=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:Ve(e)}),(0,E.jsx)(V,{children:e})]}),(0,E.jsx)(R,{children:(0,E.jsx)(ua,{onClick:()=>void Es((m?.galleryRoots??[]).filter(t=>t!==e)),title:d(`stop_scanning_this_folder`),type:`button`,children:(0,E.jsx)(u,{size:12})})})]},e)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`scan_folders`)}),(0,E.jsx)(V,{children:(m?.galleryRoots??[]).length===0?d(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):d(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void Ds(),type:`button`,children:[(0,E.jsx)(le,{size:13}),d(`choose_folder`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`icons`),children:[(0,E.jsx)(j,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>J({id:`icons`,label:`icons`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`use_system_file_icons`)}),(0,E.jsx)(V,{children:d(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,E.jsx)(W,{$on:m?.systemIcons??y().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:(0,E.jsx)(G,{})})]}),Z&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`use_custom_folder_icons`)}),(0,E.jsx)(V,{children:d(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,E.jsx)(W,{$on:m?.customFolderIcons??y().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:(0,E.jsx)(G,{})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`extension-icons`),children:[(0,E.jsx)(j,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>J({id:`extension-icons`,label:`icons_by_extension`})}),(0,E.jsxs)(N,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:e}),(0,E.jsx)(V,{children:cr(d,t)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(lr,{source:t}),(0,E.jsx)(ua,{onClick:()=>void ls(e,null),title:d(`remove_this_rule`),type:`button`,children:(0,E.jsx)(u,{size:12})})]})]},e)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`add_a_rule`)}),(0,E.jsx)(V,{children:d(`extension_and_the_icon_to_draw_for_it`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Di,{onChange:e=>g(e.target.value),placeholder:`.psd`,spellCheck:!1,value:Ce}),(0,E.jsxs)(Mi,{children:[(0,E.jsx)(ua,{onClick:()=>ke(e=>!e),title:d(`choose_the_icon`),type:`button`,children:(0,E.jsx)(lr,{source:Te})}),Oe&&(0,E.jsx)(un,{allowDefault:!1,onClose:()=>ke(!1),onPick:e=>{De(e??`file`),ke(!1)},value:Te})]}),(0,E.jsx)(ua,{onClick:()=>void Os(),title:d(`add_the_rule`),type:`button`,children:(0,E.jsx)(v,{size:13})})]})]})]})]}),(0,E.jsxs)(M,{ref:Q(`folder-index`),children:[(0,E.jsx)(j,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>J({id:`folder-index`,label:`folder_index`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,E.jsx)(V,{children:d(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,E.jsx)(W,{$on:m?.writeDirectoryIndex??y().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`folder_size_lifetime`)}),(0,E.jsx)(V,{children:d(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Di,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??y().directoryIndexSizeDays})})]}),(0,E.jsxs)(vr,{children:[(0,E.jsxs)(yr,{children:[(0,E.jsx)(z,{children:d(`directory_index_blacklist`)}),(0,E.jsx)(V,{children:d(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,E.jsx)(Gi,{children:(m?.directoryIndexBlacklist??[]).map(e=>(0,E.jsxs)(Ki,{children:[(0,E.jsx)(qi,{"aria-label":d(`directory_index_blacklist_rule`),onBlur:Fo,onChange:t=>fr({from:e,value:t.target.value}),onFocus:()=>fr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Fo()):e.key===`Escape`&&fr(null)},spellCheck:!1,value:(ir?.from===e?ir.value:e)??``}),(0,E.jsx)(sn,{onClick:()=>Ro(e),title:d(`remove`),type:`button`,children:(0,E.jsx)(u,{size:10})})]},e))}),(0,E.jsxs)(Yi,{children:[(0,E.jsx)(Xi,{"aria-label":d(`directory_index_blacklist_rule`),onChange:e=>ri(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Io())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:ni}),(0,E.jsxs)(S,{onClick:Io,type:`button`,children:[(0,E.jsx)(v,{size:13}),d(`add_the_rule`)]})]}),(0,E.jsxs)(Ji,{children:[(0,E.jsxs)(S,{onClick:zo,type:`button`,children:[(0,E.jsx)(o,{size:13}),d(`restore_defaults`)]}),(0,E.jsxs)(S,{onClick:()=>void Lo(),type:`button`,children:[(0,E.jsx)(le,{size:13}),d(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??y().writeDirectoryIndex)&&(0,E.jsx)(cn,{lineHeight:1.6,padding:`9px 11px`,size:11,children:sr(d,t?.platform)})]}),(0,E.jsxs)(M,{ref:Q(`files`),children:[(0,E.jsx)(j,{note:`what_the_listings_include`,title:`files`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`show_hidden_files`)}),(0,E.jsxs)(V,{children:[d(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),f?.overridden&&(0,E.jsx)(Si,{disabled:fe,onClick:()=>void is(null),type:`button`,children:d(`follow_system`)})]})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Ei,{$on:f?.showHidden??!1,children:f?.overridden?or(d,f.showHidden):d(`follow_system`)}),(0,E.jsx)(W,{$on:f?.showHidden??!1,disabled:!f||fe,onClick:()=>void is(!(f?.showHidden??!1)),title:d(`show_hidden_files`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`treat_dotfiles_as_hidden`)}),(0,E.jsx)(V,{children:d(`hide_files_and_folders_whose_names_start_with_a_dot`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.hideDotfiles??y().hideDotfiles,disabled:!m,onClick:()=>void $({hideDotfiles:!(m?.hideDotfiles??y().hideDotfiles)}),title:d(`treat_dotfiles_as_hidden`),type:`button`,children:(0,E.jsx)(G,{})})})]}),Z&&(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`protected_operating_system_files`)}),(0,E.jsx)(U,{children:or(d,f?.showSystem)})]})]}),Z&&(0,E.jsx)(fa,{children:d(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,E.jsxs)(Pr,{onClick:()=>Mn(!0),type:`button`,children:[(0,E.jsx)(he,{size:13}),d(`open_source_attribution`)]})]}),(0,E.jsxs)(Fr,{"aria-label":d(`settings_sections`),onWheel:yo,ref:ro,children:[(0,E.jsx)(Ir,{children:d(`sections`)}),(0,E.jsx)(Lr,{children:A.map(({id:e,label:t})=>(0,E.jsxs)(Rr,{$active:xa===e,"data-section":e,onClick:()=>_o(e),type:`button`,children:[(0,E.jsx)(_r,{children:nr[t]}),(0,E.jsx)(`span`,{children:d(t)})]},e))}),(0,E.jsx)(zr,{children:d(`changes_are_saved_as_you_make_them`)})]}),An&&(0,E.jsx)(T.Suspense,{fallback:null,children:(0,E.jsx)(Wn,{onClose:()=>Mn(!1)})}),ya&&(0,E.jsx)(tn,{confirmLabel:d(`restore_defaults`),message:d(`restore_section_to_its_defaults`,{section:d(ya.label)}),onCancel:()=>J(null),onConfirm:()=>{let e=ya;J(null),bo(e.id)},open:!0,title:d(`restore_defaults`)}),K&&(0,yn.createPortal)((0,E.jsx)(Ur,{children:(0,E.jsxs)(Wr,{"aria-modal":`true`,role:`dialog`,children:[(0,E.jsxs)(Gr,{children:[(0,E.jsx)(`h2`,{children:d(`software_update`)}),(0,E.jsx)(`p`,{children:F?.latest?d(`version_version`,{version:F.latest}):d(`preparing_the_update`)})]}),(0,E.jsx)(Kr,{children:d(`changelog`)}),K.changelog?(0,E.jsx)(qr,{onClick:Yr,children:(0,E.jsx)(l,{source:K.changelog})}):(0,E.jsx)(Jr,{children:K.phase===`changelog`?d(`loading_the_changelog`):d(`the_changelog_could_not_be_loaded`)}),(0,E.jsxs)(Xr,{children:[(0,E.jsx)(`span`,{children:Vr(K,d)}),(0,E.jsx)(`span`,{children:Hr(K)})]}),(0,E.jsx)(Zr,{children:(0,E.jsx)(Qr,{$percent:Math.max(0,Math.min(100,K.percent))})}),K.error&&(0,E.jsx)(H,{children:K.error}),(0,E.jsxs)($r,{children:[(K.phase===`changelog`||K.phase===`downloading`)&&(0,E.jsxs)(q,{onClick:()=>void qo(),type:`button`,children:[(0,E.jsx)(u,{size:13}),d(`cancel`)]}),K.phase===`ready`&&(0,E.jsxs)(q,{onClick:()=>void Jo(),type:`button`,children:[(0,E.jsx)(r,{size:13}),d(`install_update`)]}),K.phase===`installing`&&(0,E.jsxs)(q,{disabled:!0,type:`button`,children:[(0,E.jsx)(o,{size:13}),d(`installing`)]}),(K.phase===`ready`||K.phase===`error`||K.phase===`cancelled`||K.phase===`installing`)&&(0,E.jsxs)(q,{onClick:()=>da(null),type:`button`,children:[(0,E.jsx)(u,{size:13}),d(`close`)]})]})]})}),document.body)]}):null}function ar({approvalMinutes:e,denialSeconds:t}){let n=xe(),[r,i]=(0,T.useState)([]),[a,o]=(0,T.useState)(!1),[s,c]=(0,T.useState)(()=>Date.now());(0,T.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||c(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,T.useEffect)(()=>{let e=()=>void b().then(i,()=>i([]));if(e(),g.available)return g.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,T.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&b().then(i,()=>void 0)},[s,r]);let l=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await Jt(e,t,n))}finally{o(!1)}},ee=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await qt())}finally{o(!1)}}},d=async e=>{o(!0);try{i(await Wt(e))}finally{o(!1)}},te=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ne=r.filter(e=>e.state===`allowed`||e.state===`denied`),re=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,E.jsxs)(ni,{children:[ne.length>0&&(0,E.jsxs)(ii,{children:[(0,E.jsxs)(F,{children:[n(`devices`),` · `,ne.length]}),(0,E.jsx)(si,{disabled:a,onClick:()=>void ee(),title:n(`share_access_clear_devices`),type:`button`,children:(0,E.jsx)(ae,{size:13})})]}),ne.length===0&&(0,E.jsx)(ri,{children:n(`share_access_no_devices`)}),ne.map(r=>(0,E.jsxs)(ai,{children:[(0,E.jsxs)(P,{children:[(0,E.jsx)(ci,{children:r.name||r.address||r.id}),(0,E.jsxs)(F,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,E.jsxs)(F,{title:re(r),children:[te(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:l(r.expiresAt)})]})]}),(0,E.jsxs)(oi,{children:[(0,E.jsx)(en,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,E.jsx)(si,{disabled:a,onClick:()=>void d(r.id),title:n(`remove`),type:`button`,children:(0,E.jsx)(ae,{size:13})})]})]},r.id))]})}function or(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function sr(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function cr(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function lr({source:e}){let t=gt(e.startsWith(`file:`)?e.slice(5):null);return(0,E.jsx)(da,{children:t?(0,E.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,E.jsx)(hn,{name:e,size:16})})}function ur({path:e,active:t,onSelect:r,onRemove:i}){let a=xe(),o=Ie(e),s=st(o?null:e),c=o?e:s,l=Be(e.split(/[?#]/)[0]);return(0,E.jsxs)(Vi,{children:[(0,E.jsxs)(Bi,{$active:t,onClick:r,title:e,type:`button`,children:[c&&(l?(0,E.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,E.jsx)(`img`,{alt:``,src:c})),l&&(0,E.jsx)(Hi,{children:(0,E.jsx)(n,{size:11})})]}),(0,E.jsx)(K,{onClick:i,title:a(`remove`),type:`button`,children:(0,E.jsx)(u,{size:9})})]})}function dr({value:e,options:t,onChange:n,disabled:r}){let i=xe(),[a,o]=(0,T.useState)(null),s=(0,T.useRef)(null);return(0,T.useEffect)(()=>{if(!a)return;let e=()=>o(null),t=t=>{let n=t.target;n instanceof Node&&s.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[a]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(Oi,{"aria-expanded":a!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(a){o(null);return}let e=s.current?.getBoundingClientRect();e&&o({left:e.left,top:e.bottom+4,width:e.width})},ref:s,type:`button`,children:[(0,E.jsx)(`span`,{children:fr(i,e)}),(0,E.jsx)(ki,{children:(0,E.jsx)(be,{size:11})})]}),a&&(0,yn.createPortal)((0,E.jsx)(Ai,{"data-language-menu":`true`,role:`listbox`,style:{left:a.left,minWidth:a.width,top:a.top},children:t.map(t=>(0,E.jsxs)(ji,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),o(null)},role:`option`,type:`button`,children:[(0,E.jsx)(`span`,{children:fr(i,t)}),t===e&&(0,E.jsx)(te,{size:11})]},t))}),document.body)]})}function fr(e,t){return t===$n?e(`system_default`):er[t]??t}function j({title:e,note:t,global:n=!1,onReset:r}){let i=xe();return(0,E.jsxs)(hr,{children:[(0,E.jsxs)(`h2`,{children:[(0,E.jsx)(_r,{children:nr[e]}),i(e),n&&(0,E.jsx)(w,{})]}),t&&(0,E.jsx)(`p`,{children:i(t)}),r&&(0,E.jsx)(gr,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,E.jsx)(o,{size:12})})]})}var pr=p.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,mr=p.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,M=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,hr=p.header`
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
`,gr=p.button`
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
`,_r=p.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,N=p.div`
    display: flex;
    flex-direction: column;
    ${ke}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,vr=p.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,yr=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,br=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,xr=p.button`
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
`,Sr=p.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,Cr=p.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,wr=p.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,Tr=p.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,Er=p.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,Dr=p.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,Or=p.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,kr=p.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,Ar=p(sn)`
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
`,jr=p.button`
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
`,Mr=p.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Nr=p(x)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,Pr=p.button`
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
`,Fr=p.nav`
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
`,Ir=p.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${C}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Lr=p.div`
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
`,Rr=p.button`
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

    ${({$active:e})=>e&&Ne`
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
`,zr=p.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Br(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Vr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function Hr(e){return e.total>0?`${ze(e.downloaded)} / ${ze(e.total)}`:e.downloaded>0?ze(e.downloaded):``}var Ur=p.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Wr=p.div`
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
`,Gr=p.div`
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
`,Kr=p.span`
    margin-top: 4px;
    ${C}
`,qr=p.div`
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
`,Jr=p.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Yr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),Ee(t.href))}var Xr=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Zr=p.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Qr=p.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,$r=p.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,ei=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,ti=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,ni=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,ri=p.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,ii=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,ai=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,oi=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,si=p(sn)`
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
`,P=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ci=p.span`
    color: var(--text-primary);
    font-size: 12px;
`,F=p.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,li=p(x)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,ui=p(x)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,di=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,fi=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,pi=p.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,mi=p.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,hi=p.span`
    padding: 4px 0;
    color: var(--text-muted);
    font-size: 10.5px;
`,gi=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,_i=p.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 2px;
    min-width: 0;
`,vi=p.span`
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
    overflow-wrap: anywhere;
`,yi=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,bi=p(sn)`
    width: 26px;
    height: 26px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,xi=p.div`
    padding: 8px 16px;
    border-top: 1px solid var(--border-color);
`,I=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,L=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,R=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,z=p.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,B=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,V=p.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,H=p.span`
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
`,U=p.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,Si=p.button`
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
`,Ci=p(x)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,wi=p(S)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,Ti=p.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Ei=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,W=p.button`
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
`,G=p.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,Di=p(x)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Oi=p.button`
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
`,ki=p.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Ai=p.div`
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
`,ji=p.button`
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
`,Mi=p.span`
    position: relative;
    display: inline-flex;
`,Ni=p.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Pi=p.button`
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
`,Fi=p(rn)`
    width: 150px;
`,Ii=p.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,Li=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Ri=p.span`
    ${C}
    letter-spacing: 0.1em;
`,zi=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Bi=p.button`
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
`,Vi=p.div`
    position: relative;
    width: 102px;
    height: 58px;
`,K=p.button`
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
`,Hi=p.span`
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
`,Ui=p.button`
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
`,Wi=p.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,Gi=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Ki=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,qi=p.input`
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
`,Ji=p.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Yi=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Xi=p(an)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Zi=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Qi=p.button`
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
`,$i=p(x)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,ea=p.div`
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
`,ta=p.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,na=p.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,ra=p.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,ia=p.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,aa=p.button`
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
`,oa=p.button`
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
`,sa=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,ca=p.button`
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
`,la=p.span`
    font-size: 10px;
    color: #fbbf24;
`,q=p(S)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,ua=p.button`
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
`,da=p.span`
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
`,fa=p.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,pa=p.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,ma=p.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,ha=p.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${Te}
`,ga=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,_a=p.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,va=p.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{ir as SettingsView};