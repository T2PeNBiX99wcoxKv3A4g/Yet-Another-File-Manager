const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-DBfRZfZY.js","assets/panel-Co6G2Po3.js","assets/buttons-DLuGu8S5.js","assets/dialog-BH-0RR8g.js"])))=>i.map(i=>d[i]);
import{$t as e,A as t,Bt as n,Ct as r,Dt as i,E as a,Et as o,Ft as s,H as c,Ht as l,I as u,J as ee,K as d,O as te,Q as ne,Qt as re,R as ie,Rt as ae,Sn as oe,Wt as se,X as f,Xt as ce,Y as le,Yt as ue,Zt as de,_n as p,at as fe,bt as pe,cn as me,ct as he,dt as ge,en as _e,gt as m,ht as ve,in as ye,k as be,kt as h,ln as xe,lt as Se,mt as Ce,nn as we,pn as g,r as Te,rn as Ee,s as De,st as Oe,t as ke,tn as Ae,un as _,ut as je,v as Me,vn as Ne,wt as v,xt as Pe,yn as Fe}from"./panel-Co6G2Po3.js";import{F as Ie,G as Le,L as Re,O as ze,S as Be,T as Ve,U as He,_ as Ue,c as We,d as Ge,i as Ke,j as qe,q as Je,r as Ye,rt as Xe,s as Ze,u as Qe}from"./scrollbars-DhRzuMpc.js";import{Ct as $e,G as et,J as tt,K as nt,Q as rt,R as it,U as y,W as at,_t as ot,et as st,g as ct,it as lt,o as ut,q as dt,tt as ft,wt as pt}from"./files-B0ksqWjS.js";import{A as mt,D as ht,F as gt,I as _t,M as vt,N as yt,O as bt,P as xt,T as St,c as Ct,j as wt,k as Tt,o as Et,t as Dt}from"./main-BKsbs-Us.js";import{A as Ot,B as kt,D as At,E as jt,F as Mt,H as Nt,O as Pt,P as Ft,R as It,U as Lt,W as Rt,a as zt,b as Bt,c as Vt,g as Ht,h as Ut,i as Wt,j as Gt,l as Kt,n as qt,v as Jt,x as Yt}from"./share-MiZCFUcD.js";import{n as Xt,t as Zt}from"./SelectMenu-CnK3_ffH.js";import{t as Qt}from"./ConfirmDialog-rvjLq_H3.js";import{t as $t}from"./textSearch-BNZowHbr.js";import{a as en,i as b,n as tn,o as nn}from"./inputs-Bv7C_c2g.js";import{a as rn,o as x}from"./buttons-DLuGu8S5.js";import{n as an,o as on,s as S}from"./atoms-1N6FtGkf.js";import{t as sn}from"./IconPicker-B7nckNlu.js";import{a as cn,i as ln,o as un,t as dn}from"./TagPicker-B083zdge.js";import{t as fn}from"./fileTypes-Bf0W49RA.js";import{n as pn,o as mn,t as hn}from"./concepts-CWJ2Eqdw.js";import{t as C}from"./GlobalTag-Bg_WUhqd.js";var w=oe(Fe(),1),gn=Xe();async function _n(){return g.available?(await g.request(`app.tags`)).tags:[]}async function vn(e){return!g.available||!e?!1:(await g.request(`app.tags.delete`,{name:e})).ok}async function yn(e,t){return!g.available||!e?[]:(await g.request(`app.tags.create`,{name:e,color:t})).tags}async function bn(e,t){return!g.available||!e?!1:(await g.request(`app.tags.color`,{name:e,color:t})).ok}async function xn(e,t){return!g.available||!e||!t?!1:(await g.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var T=_(),E=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],Sn=5256e3,D=1;function Cn({minutes:e,disabled:t,onChange:n}){let r=xe(),[i,a]=(0,w.useState)(()=>wn(e)),[o,s]=(0,w.useState)(()=>Tn(e,wn(e))),[c,l]=(0,w.useState)(!1);(0,w.useEffect)(()=>{if(c)return;let t=wn(e);a(t),s(Tn(e,t))},[e,c]);let u=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(Sn,Math.max(D,r*e.minutes)))};return(0,T.jsxs)(En,{children:[(0,T.jsx)(Dn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(Sn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),u(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,T.jsx)(Zt,{disabled:t,onChange:e=>{let t=E.find(t=>t.id===e)??E[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),u(t,r)},options:E.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function wn(e){for(let t=E.length-1;t>=0;t--)if(e%E[t].minutes===0)return E[t];return E[0]}function Tn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var En=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,Dn=p(b)`
    width: 72px;
    font-size: 12px;
`;function On({value:e,fonts:t,defaultLabel:n,sample:r,disabled:a,onChange:o}){let s=xe(),[c,l]=(0,w.useState)(null),[u,ee]=(0,w.useState)(``),d=(0,w.useRef)(null),ne=(0,w.useRef)(null),re=(0,w.useMemo)(()=>{let e=u.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,u]);Xt(d,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,w.useEffect)(()=>{c&&ne.current?.focus()},[c]);let ie=()=>{if(c){l(null);return}let e=d.current?.getBoundingClientRect();if(!e)return;ee(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ae=e=>{o(e),l(null)};return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(kn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ie,ref:d,type:`button`,children:[(0,T.jsx)(An,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),(0,T.jsx)(jn,{children:`▾`})]}),c&&(0,gn.createPortal)((0,T.jsxs)(Mn,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,T.jsxs)(Nn,{children:[(0,T.jsx)(i,{size:12}),(0,T.jsx)(O,{onChange:e=>ee(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:u})]}),(0,T.jsxs)(Pn,{children:[(0,T.jsxs)(Fn,{$active:!e,"aria-selected":!e,onClick:()=>ae(null),role:`option`,type:`button`,children:[(0,T.jsxs)(Ln,{children:[n,` `,(0,T.jsx)(zn,{children:s(`default_2`)})]}),!e&&(0,T.jsx)(te,{size:11})]}),re.map(t=>(0,T.jsxs)(Fn,{$active:e===t,"aria-selected":e===t,onClick:()=>ae(t),role:`option`,type:`button`,children:[(0,T.jsxs)(In,{children:[(0,T.jsx)(Ln,{children:t}),(0,T.jsx)(Rn,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&(0,T.jsx)(te,{size:11})]},t)),re.length===0&&(0,T.jsx)(Bn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var kn=p.button`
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
`,An=p.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jn=p.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,Mn=p.div`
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
`,Nn=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,O=p.input`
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
`,Pn=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,Fn=p.button`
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
`,In=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ln=p.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rn=p.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zn=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,Bn=p.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Vn=(0,w.lazy)(()=>un(()=>import(`./AttributionDialog-DBfRZfZY.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3]))),Hn=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),Un=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Wn=`globalHotkey`,Gn=[...Un,{id:Wn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Kn=`en`,qn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Jn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Yn=new Date(2026,10,5,16,8).getTime(),Xn=`system`,Zn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Qn=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),$n={application:(0,T.jsx)(ne,{size:13}),share_access:(0,T.jsx)(h,{size:13}),startup:(0,T.jsx)(r,{size:13}),fonts:(0,T.jsx)(f,{size:13}),time_format:(0,T.jsx)(t,{size:13}),updates:(0,T.jsx)(o,{size:13}),colors:(0,T.jsx)(m,{size:13}),background:(0,T.jsx)(Pe,{size:13}),safety:(0,T.jsx)(je,{size:13}),tags:(0,T.jsx)(s,{size:13}),files_view:(0,T.jsx)(Se,{size:13}),context_menu:(0,T.jsx)(ge,{size:13}),shortcuts:(0,T.jsx)(Oe,{size:13}),memory:(0,T.jsx)(ie,{size:13}),overview:(0,T.jsx)(Ce,{size:13}),gallery:(0,T.jsx)(a,{size:13}),icons:(0,T.jsx)(fe,{size:13}),icons_by_extension:(0,T.jsx)(ee,{size:13}),folder_index:(0,T.jsx)(ve,{size:13}),files:(0,T.jsx)(d,{size:13})},er={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function tr({appInfo:t,focusSection:i,onSettingsChanged:a,find:s,onSearchMatches:ee}){let d=xe(),[ie,oe]=(0,w.useState)([]),[f,p]=(0,w.useState)(null),[fe,ge]=(0,w.useState)(!1),[m,h]=(0,w.useState)(null),Se=se(Ge(m?.themeMode)),[Ce,g]=(0,w.useState)(``),[Te,De]=(0,w.useState)(`file`),[Oe,ke]=(0,w.useState)(!1),[_,je]=(0,w.useState)(null),[Ne,Pe]=(0,w.useState)(!1),[Fe,Re]=(0,w.useState)(St),[Xe,$e]=(0,w.useState)(!1),[pt,Ut]=(0,w.useState)(null),[Kt,qt]=(0,w.useState)(null),[Jt,Xt]=(0,w.useState)(null),[en,b]=(0,w.useState)(!1),[tn,S]=(0,w.useState)(null),[un,fn]=(0,w.useState)(!1),[E,Sn]=(0,w.useState)(null),[D,wn]=(0,w.useState)(null),[Tn,En]=(0,w.useState)(``),[Dn,kn]=(0,w.useState)(!1),[An,jn]=(0,w.useState)([]),[Mn,Nn]=(0,w.useState)(null),[O,Pn]=(0,w.useState)(!1),[Fn,In]=(0,w.useState)(null),[Ln,Rn]=(0,w.useState)(``),[zn,Bn]=(0,w.useState)(dn),[Un,Zn]=(0,w.useState)(null),[tr,lr]=(0,w.useState)(null),[fr,pr]=(0,w.useState)(``),[$r,ei]=(0,w.useState)(``),[ti,ni]=(0,w.useState)(null),[ri,ii]=(0,w.useState)({}),[N,ai]=(0,w.useState)(null),[P,mi]=(0,w.useState)(null),[hi,gi]=(0,w.useState)(!1),[_i,Di]=(0,w.useState)(null),[G,Zi]=(0,w.useState)(null),[aa,q]=(0,w.useState)(null),oa=(0,w.useRef)(!1),[sa,ca]=(0,w.useState)(k[0].id),[la,ua]=(0,w.useState)([]),[da,fa]=(0,w.useState)(null),[pa,ma]=(0,w.useState)(``),[ha,ga]=(0,w.useState)(!1),[_a,va]=(0,w.useState)(null),[ya,ba]=(0,w.useState)(null),[xa,Sa]=(0,w.useState)(``),[Ca,wa]=(0,w.useState)(null),[Ta,Ea]=(0,w.useState)(null),[Da,Oa]=(0,w.useState)(null),[ka,Aa]=(0,w.useState)(!1),[ja,Ma]=(0,w.useState)(!1),[Na,Pa]=(0,w.useState)(``),Fa=(0,w.useRef)(null),Ia=(0,w.useRef)({}),La=(0,w.useRef)(null),Ra=m!==null,J=(0,w.useRef)(null),Y=(0,w.useRef)(0),za=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=m?.defaultView??ut(),Ba=m?.themePresets??[],Z=t?.platform===`windows`,Va=new Set(m?.contextMenuHidden??[]),Ha=At(Z),Ua=Ha.filter(e=>e.scope!==`folder`&&!Va.has(e.id)),Wa=Z?Kt?Kt.registered&&Kt.pathMatches:!1:m?.archiveHandler??y().archiveHandler,Ga=Kt?.registered??m?.archiveHandler??y().archiveHandler,Ka=Z?Jt?Jt.registered&&Jt.pathMatches:!1:m?.defaultFileManager??y().defaultFileManager,qa=Z?Fe.registered&&Fe.pathMatches:m?.linksEnabled??y().linksEnabled;$t(Fa,s??null,`section`,ee??(()=>void 0),[m]),(0,w.useEffect)(()=>{if(!Ra)return;let e=Fa.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=k[0].id,a=i;for(let{id:e}of k){let t=Ia.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?ca(a):ca(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of k){let t=Ia.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[Ra]);let Q=e=>t=>{Ia.current[e]=t},Ja=()=>{if(Y.current!==0)return;let e=()=>{let t=Fa.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?k[n.index]?.id:void 0,i=r?Ia.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let u=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*u,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},Ya=e=>{let t=Fa.current,n=Ia.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(za(),Ke(t),ca(e)):(Ke(t),J.current={index:k.findIndex(t=>t.id===e),top:r},ca(e),Ja())};(0,w.useEffect)(()=>{if(!Ra)return;let e=La.current,t=e?.querySelector(`[data-section="${sa}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[sa,Ra]),(0,w.useEffect)(()=>{if(!Ra)return;let e=Fa.current;if(!e)return;let t=()=>{za(),Ke(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&La.current?.contains(t)||za()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||La.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||La.current?.contains(r))||Qn.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),za(),Ke(e)}},[Ra]);let Xa=(0,w.useRef)(0),Za=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Xa.current)return;Xa.current=r+220;let i=J.current?.index??k.findIndex(e=>e.id===sa),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&Ya(k[a].id)};(0,w.useEffect)(()=>{Ra&&i&&Ya(i)},[i,Ra]),(0,w.useEffect)(()=>{let e=Dt();e?oe(e):me().then(e=>oe(e.available),()=>oe([]))},[]),(0,w.useEffect)(()=>{Ct().then(ua,()=>ua([]))},[]),(0,w.useEffect)(()=>{Tt().then(Ea,()=>Ea(null))},[]),(0,w.useEffect)(()=>{let e=e=>Ma(e.available);return mt().then(e,()=>Ma(!1)),wt(e)},[]),(0,w.useEffect)(()=>{de().then(mi,()=>void 0)},[]),(0,w.useEffect)(()=>{ct().then(p,()=>p(null)),tt().then(h,()=>h(null)),bt().then(Re,()=>Re(St)),at().then(qt,()=>qt(null)),et().then(Xt,()=>Xt(null)),_n().then(jn,()=>jn([]))},[]),(0,w.useEffect)(()=>{let e=()=>{document.hidden||ht().then(je,()=>je(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e},n=Object.keys(e);n.every(e=>t[e]===m[e])||(h(t),n.some(e=>Hn.has(e)&&t[e]!==m[e])&&ot(),h(await st(t)),a())},Qa=async e=>{if(!m)return;if(e===`startup`){await rs(`none`),await $({startHidden:!1});return}let t=er[e];if(!t?.length)return;let n=await dt(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},$a=e=>e?m?.backgroundLooks[e]??null:null,eo=e=>{let t=$a(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},to=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},no=e=>{m&&$({backgroundSource:e,backgroundLooks:to(m),...eo(e)})},ro=e=>{m&&$({...e,backgroundLooks:to({...m,...e})})},io=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},ao=async e=>{let t=await Ot(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:to(m),...eo(r)})},oo=async()=>{let e=Na.trim();if(!m||!Ie(e))return;let t=m.backgroundCustom,n=`url:${e}`;Pa(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:to(m),...eo(n)})},so=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:to(m),...eo(null)}:{}})},co=async()=>{if(!m)return;let e=await Gt();if(!e)return;let n=t?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${n}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},lo=()=>{let e=fr.trim();m&&e&&!m.protectedPaths.includes(e)&&(pr(``),$({protectedPaths:[...m.protectedPaths,e]}))},uo=()=>{if(!m||!Un)return;let e=Un.value.trim(),t=Un.from;Zn(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},fo=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},po=async()=>{let e=await nt();e.length>0&&await $({protectedPaths:e})},mo=()=>{if(!m||!tr)return;let e=tr.value.trim(),t=tr.from;lr(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},ho=()=>{let e=$r.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(ei(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},go=async()=>{if(!m)return;let e=await Gt();if(!e)return;let n=t?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${n}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},_o=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},vo=async()=>{let e=await dt();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},yo=()=>{if(!m||ti===null)return;let e=ti.trim()||y().timeFormatPattern;ni(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},bo=Qe(m?.accentColor,Ze),xo=Qe(m?.secondaryColor,We),So=(e,t)=>{m&&(cn(e),cn(t),$({accentColor:e,secondaryColor:t}))},Co=async()=>{gi(!0),Di(null);try{mi(await ce())}catch{Di(d(`could_not_check_for_updates`))}finally{gi(!1)}},wo=async()=>{if(Z){oa.current=!1,Di(null),Zi({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await ye();e.ok||To(e.error??``)}catch(e){To(Ve(e))}}},To=e=>Zi(t=>t&&{...t,phase:`error`,error:e}),Eo=()=>{Zi(null),ue().catch(e=>Di(Ve(e)))},Do=async()=>{Zi(e=>e&&{...e,phase:`installing`});try{let e=await re();e.ok||To(e.error??d(`the_update_failed`))}catch(e){To(Ve(e))}};(0,w.useEffect)(()=>_e(e=>Zi(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,w.useEffect)(()=>e(e=>Zi(t=>t&&{...t,changelog:e.text})),[]),(0,w.useEffect)(()=>{G?.phase!==`ready`||oa.current||(oa.current=!0,Do())},[G?.phase]);let Oo=async()=>{if(!m||!N)return;let e=N.name.trim()||`${N.accent.toUpperCase()} / ${N.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:N.accent,secondary:N.secondary}];ai(null),await $({themePresets:t})},ko=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},Ao=async()=>{let e=Ln.trim();if(e&&!O){Pn(!0),In(null);try{jn(await yn(e,zn)),Rn(``)}catch{In(d(`could_not_add_the_tag`))}finally{Pn(!1)}}},jo=async(e,t)=>{jn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await bn(e,t)||In(d(`could_not_change_the_tag_s_color`))},Mo=async e=>{if(O)return;Pn(!0),In(null);let t=await vn(e);jn(await _n()),t||In(`"${e}" is still used by a folder whose index could not be updated.`),Pn(!1)},No=async()=>{let e=Mn;if(!e||O)return;let t=e.value.trim();t.length===0||t===e.name?Nn(null):(Pn(!0),In(null),await xn(e.name,t)?(jn(await _n()),Nn(null)):In(`Could not rename "${e.name}".`),Pn(!1))},Po=async e=>{let t=new Set(X.columns??ut().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Ye.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},Fo=async e=>{if(!m)return;let t=m.contextMenuHidden.includes(e)?m.contextMenuHidden.filter(t=>t!==e):[...m.contextMenuHidden,e];await $({contextMenuHidden:t})},Io=async()=>{if(Xe)return;let e=!qa;$e(!0),Ut(null);try{let t=await xt(e),n=t.registered&&t.pathMatches;Re(t),h(e=>e&&{...e,linksEnabled:n}),a(),n!==e&&Ut(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Ut(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{$e(!1)}},Lo=async e=>{if(!fe){ge(!0);try{p(await it(e)),a()}finally{ge(!1)}}},Ro=async()=>{if(un||!m)return;let e=!Ka;fn(!0),Sn(null);try{let t=await ft(e);Xt(t);let n=Z?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:n}),a(),Z&&n!==e&&Sn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Sn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{fn(!1)}},zo=async()=>{if(!en){b(!0),S(null);try{let e=await rt();qt(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),a(),t||S(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{S(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{b(!1)}}},Bo=async()=>{if(!en){b(!0),S(null);try{let e=await lt();qt(e),h(e=>e&&{...e,archiveHandler:!1}),a(),e.registered&&S(`The registration is still there. Try turning it off again.`)}catch{S(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{b(!1)}}},Vo=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,w.useEffect)(()=>{Wt().then(va,()=>void 0)},[]);let Ho=kt(m?.shortcuts),Uo=e=>e===Wn?Nt(m?.globalHotkey):Ho[e],Wo=(0,w.useMemo)(()=>{let e=new Map;for(let{id:t}of Gn)for(let n of t===Wn?Nt(m?.globalHotkey):Ho[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[Ho,m?.globalHotkey]),Go=e=>{let t=new Set;for(let n of Uo(e))for(let r of Wo.get(n)??[]){if(r===e)continue;let n=Gn.find(e=>e.id===r);n&&t.add(d(n.label))}return[...t]},Ko=(e,t)=>{$(e===Wn?{globalHotkey:t.length>0?Lt(t):null}:{shortcuts:{...m?.shortcuts,[e]:Lt(t)}})},qo=(e,t)=>{let n=[...Uo(e)];n.splice(t,1),Ko(e,n)};(0,w.useEffect)(()=>{if(!D)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Uo(D.action)];D.index>=0?t[D.index]=e:t.includes(e)||t.push(e),wn(null),En(``),Ko(D.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){wn(null),En(``);return}if(e(n.key)){D.action===`openInNewTab`?t(Ft(n)):En(Ft(n));return}let r=Ft(n);r&&t(r)},r=t=>{e(t.key)&&En(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[D,m]);let Jo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},Yo=(e,t)=>{let n=t??ri[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};ii(t=>({...t,[e]:void 0})),$(i)},Xo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;fa(null),await $({sharePortMode:`custom`,sharePort:n}),await Yt(n,`custom`)},Zo=async e=>{let t=e===`custom`,n=t?m?.sharePort??y().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await Yt(n,t?`custom`:`random`)};(0,w.useEffect)(()=>{zt().then(ga,()=>void 0)},[]);let Qo=async()=>{pa.length!==0&&(ga(await Bt(pa)),ma(``))},$o=async()=>{ga(await Bt(null))},es=async()=>{let e=await Ot([`.pfx`,`.p12`]);e&&(ba(e),Sa(``),wa(null))},ts=async()=>{if(ya)try{va(await Vt(ya,xa.length>0?xa:null)),ba(null),Sa(``),wa(null)}catch(e){wa(Ve(e))}},ns=async()=>{try{va(await Ht()),wa(null)}catch(e){wa(Ve(e))}},rs=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;Aa(!0),Oa(null);try{let e=await gt(t);Ea(e),Oa(e.error),e.error||await $({startupMode:t})}finally{Aa(!1)}},is=async e=>{await $({galleryRoots:e.length>0?e:null})},as=async()=>{let e=await Gt(),t=m?.galleryRoots??[];e&&!t.some(t=>Le(t,e))&&await is([...t,e])},os=async()=>{let e=Ce.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await Vo(e,Te),g(``))},ss=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return m?(0,T.jsxs)(ur,{children:[(0,T.jsxs)(dr,{ref:Fa,children:[(0,T.jsxs)(j,{ref:Q(`application`),children:[(0,T.jsx)(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>q({id:`application`,label:`application`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:d(`version`)}),(0,T.jsx)(H,{children:t?`v${t.version}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:d(`platform`)}),(0,T.jsx)(H,{children:t?.platform??`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`language`)}),(0,T.jsx)(B,{children:d(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(cr,{disabled:!m,onChange:e=>void $({language:e}),options:[Xn,...ie.length>0?ie:[Kn]],value:m?.language??Kn})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`picker_window_size`)}),(0,T.jsx)(B,{children:d(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(pi,{inputMode:`numeric`,onBlur:e=>Yo(`width`,e.currentTarget.value),onChange:e=>ii(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ri.width??String(m?.pickerWindowWidth??y().pickerWindowWidth)}),(0,T.jsx)(H,{children:`×`}),(0,T.jsx)(pi,{inputMode:`numeric`,onBlur:e=>Yo(`height`,e.currentTarget.value),onChange:e=>ii(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ri.height??String(m?.pickerWindowHeight??y().pickerWindowHeight)})]})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`windows_properties`)}),(0,T.jsx)(B,{children:d(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:m?.systemPropertiesSheet??y().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`web_server_port`)}),(0,T.jsx)(B,{children:d(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Zt,{disabled:!m,onChange:e=>void Zo(e),options:[{value:`random`,label:d(`random`)},{value:`custom`,label:d(`custom_port`)}],value:m?.sharePortMode??y().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`custom_port`)}),(0,T.jsx)(B,{children:d(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(pi,{inputMode:`numeric`,onBlur:e=>void Xo(e.currentTarget.value),onChange:e=>fa(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:da??(m?.sharePort?String(m.sharePort):``)})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`link_paths`)}),(0,T.jsx)(B,{children:d(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Zt,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:d(`relative`)},{value:`absolute`,label:d(`absolute`)}],value:m?.linkPathMode??y().linkPathMode,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`open_yafm_links`)}),(0,T.jsx)(B,{children:d(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Fe.registered&&!Fe.pathMatches&&(0,T.jsx)(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Fe.registeredPath??`?`})}),pt&&(0,T.jsx)(V,{children:pt})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:qa,children:d(qa?`active`:`off`)}),(0,T.jsx)(U,{$on:qa,disabled:Xe,onClick:()=>void Io(),title:d(qa?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`use_as_the_default_file_manager`)}),(0,T.jsx)(B,{children:d(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Jt?.registered&&!Jt.pathMatches&&(0,T.jsx)(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Jt.registeredPath??`?`})}),E&&(0,T.jsx)(V,{children:E})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:Ka,children:d(Ka?`active`:`off`)}),(0,T.jsx)(U,{$on:Ka,disabled:!m||un,onClick:()=>void Ro(),title:d(Ka?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`open_archives_with_this_app`)}),(0,T.jsx)(B,{children:d(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,T.jsx)(B,{children:d(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),Kt?.registered&&!Kt.pathMatches&&(0,T.jsx)(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Kt.registeredPath??`?`})}),tn&&(0,T.jsx)(V,{children:tn})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:Wa,children:d(Wa?`active`:`off`)}),(0,T.jsxs)(K,{disabled:!m||en||Wa,onClick:()=>void zo(),type:`button`,children:[(0,T.jsx)(Me,{size:13}),d(`register`)]}),t?.platform===`windows`&&(0,T.jsxs)(K,{onClick:()=>void Ee(`ms-settings:defaultapps`),type:`button`,children:[(0,T.jsx)(ne,{size:13}),d(`default_apps`)]}),(0,T.jsxs)(ui,{disabled:!m||en||!Ga,onClick:()=>void Bo(),type:`button`,children:[(0,T.jsx)(u,{size:13}),d(`unregister`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`reopen_the_tabs_that_were_open`)}),(0,T.jsx)(B,{children:d(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,T.jsx)(U,{$on:m?.restoreTabs??y().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:(0,T.jsx)(W,{})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`share-access`),children:[(0,T.jsx)(A,{note:`share_access_note`,title:`share_access`,onReset:()=>q({id:`share-access`,label:`share_access`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`share_access_require_approval`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`share_access_note`)})]}),(0,T.jsx)(U,{$on:m?.shareAccessEnabled??y().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??y().shareAccessEnabled)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(I,{children:(0,T.jsx)(R,{children:d(`share_access_approval_minutes`)})}),(0,T.jsx)(L,{children:(0,T.jsx)(oi,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??y().shareApprovalMinutes})})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(I,{children:(0,T.jsx)(R,{children:d(`share_access_denial_seconds`)})}),(0,T.jsx)(L,{children:(0,T.jsx)(oi,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??y().shareDenialSeconds})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:(0,T.jsx)(R,{children:d(`password`)})}),(0,T.jsx)(B,{children:d(`share_access_password_note`)}),ha&&(0,T.jsx)(B,{children:d(`share_access_password_is_set`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(si,{autoComplete:`new-password`,onChange:e=>ma(e.target.value),placeholder:d(`password`),type:`password`,value:pa}),(0,T.jsxs)(K,{disabled:pa.length===0,onClick:()=>void Qo(),type:`button`,children:[(0,T.jsx)(te,{size:13}),d(`save`)]}),ha&&(0,T.jsxs)(ui,{onClick:()=>void $o(),type:`button`,children:[(0,T.jsx)(u,{size:13}),d(`clear`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`share_access_https`)}),(0,T.jsx)(B,{children:d(`share_access_https_note`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:m?.shareHttps??y().shareHttps,children:m?.shareHttps?d(`active`):d(`off`)}),(0,T.jsx)(U,{$on:m?.shareHttps??y().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??y().shareHttps)}),title:m?.shareHttps?d(`share_access_https_off`):d(`share_access_https_on`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`share_access_certificate`)}),(0,T.jsx)(B,{children:_a?`${_a.subject} · ${d(`share_access_expires`)}: ${new Date(_a.expiresAt).toLocaleString()}`:d(`share_access_certificate_self_signed`)}),_a&&(0,T.jsx)(B,{children:_a.selfSigned?d(`share_access_certificate_self_signed`):d(`share_access_certificate_imported`)}),Ca&&(0,T.jsx)(V,{children:Ca})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(x,{onClick:()=>void es(),type:`button`,children:d(`share_access_import_certificate`)}),(0,T.jsx)(x,{onClick:()=>void ns(),type:`button`,children:d(`share_access_reset_certificate`)})]})]}),ya&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`password`)}),(0,T.jsx)(B,{children:ya})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(si,{autoComplete:`off`,onChange:e=>Sa(e.target.value),placeholder:d(`password`),type:`password`,value:xa}),(0,T.jsx)(x,{onClick:()=>void ts(),type:`button`,children:d(`ok`)}),(0,T.jsx)(x,{onClick:()=>ba(null),type:`button`,children:d(`cancel`)})]})]}),(0,T.jsx)(F,{children:(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:(0,T.jsx)(R,{children:d(`devices`)})}),(0,T.jsx)(B,{children:d(`share_access_devices_note`)})]})}),(0,T.jsx)(nr,{approvalMinutes:m?.shareApprovalMinutes??y().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??y().shareDenialSeconds})]})]}),(0,T.jsxs)(j,{ref:Q(`startup`),children:[(0,T.jsx)(A,{note:ja?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>q({id:`startup`,label:`startup`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`start_with_the_computer`)}),(0,T.jsx)(B,{children:d(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),Da&&(0,T.jsx)(V,{children:Da}),Ta&&!Ta.supported&&(0,T.jsx)(V,{children:d(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Zt,{disabled:!m||ka||Ta!==null&&!Ta.supported,onChange:e=>void rs(e),options:[{value:`none`,label:d(`none`)},{value:`shortcut`,label:d(`shortcut`)},{value:`task`,label:d(`scheduled_task`)}],value:Ta?.mode??m?.startupMode??y().startupMode,width:170})})]}),ja&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`start_hidden_in_the_tray`)}),(0,T.jsx)(B,{children:d(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:m?.startHidden??y().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:(0,T.jsx)(W,{})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`fonts`),children:[(0,T.jsx)(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>q({id:`fonts`,label:`fonts`})}),(0,T.jsxs)(M,{children:[Et.map(e=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(e.label)}),(0,T.jsx)(B,{children:d(`falls_back_to_font_until_another_family_is_chosen`,{font:d(e.fallback)})})]}),(0,T.jsx)(L,{children:(0,T.jsx)(On,{defaultLabel:d(e.fallback),disabled:!m,fonts:la,onChange:t=>void ss(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`reset`)}),(0,T.jsx)(B,{children:d(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,T.jsx)(o,{size:13}),d(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`time`),children:[(0,T.jsx)(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>q({id:`time`,label:`time_format`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:d(`format`)}),(0,T.jsx)(B,{children:d(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,T.jsx)(Li,{children:Jn.map(e=>(0,T.jsx)(Ri,{$active:(m?.timeFormat??y().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:d(e.label)},e.id))}),(m?.timeFormat??y().timeFormat)===`custom`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(zi,{"aria-label":d(`pattern`),onBlur:yo,onChange:e=>ni(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),yo()):e.key===`Escape`&&ni(null)},spellCheck:!1,value:ti??m?.timeFormatPattern??y().timeFormatPattern}),(0,T.jsx)(B,{children:d(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,T.jsxs)(Bi,{children:[(0,T.jsx)(`span`,{children:d(`preview`)}),(0,T.jsx)(`code`,{children:qe(Yn,m?.timeFormat,ti??m?.timeFormatPattern)})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`relative_times`)}),(0,T.jsx)(B,{children:d(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:m?.relativeTime??y().relativeTime,children:m?.relativeTime??y().relativeTime?d(`active`):d(`off`)}),(0,T.jsx)(U,{$on:m?.relativeTime??y().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??y().relativeTime)}),title:d(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`switch_to_the_full_time_after`)}),(0,T.jsx)(B,{children:d(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Cn,{disabled:!(m?.relativeTime??y().relativeTime),minutes:m?.relativeTimeWindowMinutes??y().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`updates`),children:[(0,T.jsx)(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:d(`current_version`)}),(0,T.jsx)(H,{children:t?`v${t.version}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:d(`latest_version`)}),(0,T.jsx)(H,{children:P?`v${P.latest}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:P?P.available?d(`version_version_is_available`,{version:P.latest}):d(`you_are_on_the_latest_version`):d(`not_checked_yet`)}),(0,T.jsx)(B,{children:P?.available?d(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):d(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,T.jsxs)(L,{children:[P?.available&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(K,{onClick:()=>void we(),type:`button`,children:[(0,T.jsx)(he,{size:13}),d(`open_release_page`)]}),Z&&(0,T.jsxs)(K,{disabled:G!==null,onClick:()=>void wo(),type:`button`,children:[(0,T.jsx)(c,{size:13}),d(`download_and_install`)]})]}),(0,T.jsxs)(K,{disabled:hi||G!==null,onClick:()=>void Co(),type:`button`,children:[(0,T.jsx)(o,{size:13}),d(hi?`checking`:`check_for_updates`)]}),(0,T.jsxs)(K,{onClick:()=>void Ae(),type:`button`,children:[(0,T.jsx)(le,{size:13}),d(`open_log_folder`)]}),(0,T.jsxs)(K,{onClick:()=>void vt(),type:`button`,children:[(0,T.jsx)(le,{size:13}),d(`open_crash_dumps`)]})]})]}),_i&&(0,T.jsx)(F,{children:(0,T.jsx)(V,{children:_i})})]})]}),(0,T.jsxs)(j,{ref:Q(`colors`),children:[(0,T.jsx)(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>q({id:`colors`,label:`colors`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:d(`theme`)}),(0,T.jsx)(B,{children:d(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,T.jsx)(Li,{children:qn.map(e=>(0,T.jsx)(Ri,{$active:(m?.themeMode??y().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:d(e.label)},e.id))})]}),(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:d(`presets`)}),(0,T.jsx)(B,{children:d(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,T.jsxs)(_r,{children:[mn.map(e=>(0,T.jsxs)(vr,{$on:bo.toLowerCase()===e.accent&&xo.toLowerCase()===e.secondary,onClick:()=>So(e.accent,e.secondary),title:`${d(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,T.jsxs)(yr,{$accent:e.accent,$secondary:e.secondary,children:[(0,T.jsx)(br,{}),(0,T.jsx)(xr,{}),(0,T.jsx)(Sr,{style:{background:e.accent}}),(0,T.jsx)(Cr,{style:{background:e.secondary}}),(0,T.jsx)(wr,{})]}),(0,T.jsx)(Tr,{children:d(e.name)})]},e.name)),Ba.map((e,t)=>(0,T.jsxs)(Er,{children:[(0,T.jsxs)(vr,{$on:bo.toLowerCase()===e.accent.toLowerCase()&&xo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>So(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,T.jsxs)(yr,{$accent:e.accent,$secondary:e.secondary,children:[(0,T.jsx)(br,{}),(0,T.jsx)(xr,{}),(0,T.jsx)(Sr,{style:{background:e.accent}}),(0,T.jsx)(Cr,{style:{background:e.secondary}}),(0,T.jsx)(wr,{})]}),(0,T.jsx)(Tr,{children:e.name})]}),(0,T.jsx)(Dr,{onClick:()=>void ko(t),title:d(`remove_preset`),type:`button`,children:(0,T.jsx)(u,{size:9})})]},`${e.name}-${t}`)),N?(0,T.jsxs)(kr,{children:[(0,T.jsxs)(yr,{$accent:N.accent,$secondary:N.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,T.jsx)(br,{}),(0,T.jsx)(xr,{}),(0,T.jsx)(Sr,{style:{background:N.accent}}),(0,T.jsx)(Cr,{style:{background:N.secondary}}),(0,T.jsx)(wr,{})]}),(0,T.jsx)(Ar,{autoFocus:!0,maxLength:24,onChange:e=>ai({...N,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Oo()):e.key===`Escape`&&(e.preventDefault(),ai(null))},placeholder:d(`preset_name`),spellCheck:!1,value:N.name}),(0,T.jsxs)(x,{onClick:()=>void Oo(),type:`button`,children:[(0,T.jsx)(te,{size:13}),d(`save`)]}),(0,T.jsxs)(x,{onClick:()=>ai(null),type:`button`,children:[(0,T.jsx)(u,{size:13}),d(`cancel`)]})]}):(0,T.jsxs)(Or,{disabled:!m,onClick:()=>ai({name:``,accent:bo,secondary:xo}),title:d(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,T.jsx)(v,{size:12}),d(`add_preset`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`accent_color`)}),(0,T.jsx)(B,{children:d(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ln,{ariaLabel:d(`accent_color`),disabled:!m,variant:`well`,value:bo,onChange:e=>void $({accentColor:e})}),(0,T.jsx)(di,{children:bo.toUpperCase()})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`secondary_color`)}),(0,T.jsx)(B,{children:d(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(ln,{ariaLabel:d(`secondary_color`),disabled:!m,variant:`well`,value:xo,onChange:e=>void $({secondaryColor:e})}),(0,T.jsx)(di,{children:xo.toUpperCase()})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`reset_colors`)}),(0,T.jsx)(B,{children:d(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(x,{disabled:!m,onClick:()=>{cn(bo),cn(xo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,T.jsx)(o,{size:13}),d(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`background`),children:[(0,T.jsx)(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>q({id:`background`,label:`background`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:d(`wallpaper`)}),(0,T.jsx)(B,{children:d(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,T.jsx)(Ti,{children:(0,T.jsx)(Ei,{$active:!m?.backgroundSource,onClick:()=>no(null),title:d(`none`),type:`button`,children:(0,T.jsx)(Ai,{children:d(`none`)})})}),(0,T.jsxs)(Si,{children:[hn.map(e=>(0,T.jsxs)(Ci,{children:[(0,T.jsx)(wi,{children:d(e.name)}),(0,T.jsx)(Ti,{children:e.variants.map(t=>(0,T.jsx)(Ei,{$active:m?.backgroundSource===t.id,onClick:()=>no(t.id),title:`${d(e.name)} · ${d(t.preset)}`,type:`button`,children:(0,T.jsx)(`img`,{alt:``,src:Se===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,T.jsxs)(Ci,{children:[(0,T.jsx)(wi,{children:d(`motion`)}),(0,T.jsx)(Ti,{children:pn.map(e=>(0,T.jsxs)(Ei,{$active:m?.backgroundSource===e.id,onClick:()=>no(e.id),title:d(e.name),type:`button`,children:[(0,T.jsx)(`img`,{alt:``,src:e.poster}),(0,T.jsx)(Oi,{children:(0,T.jsx)(n,{size:11})})]},e.id))})]}),(0,T.jsxs)(Ci,{children:[(0,T.jsx)(wi,{children:d(`custom`)}),(0,T.jsxs)(Ti,{children:[(m?.backgroundCustom??[]).map(e=>(0,T.jsx)(sr,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>so(e),onSelect:()=>no(Ie(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,T.jsxs)(ki,{onClick:()=>void ao(Ue),type:`button`,children:[(0,T.jsx)(v,{size:12}),d(`image_2`)]}),(0,T.jsxs)(ki,{onClick:()=>void ao([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,T.jsx)(v,{size:12}),d(`video`)]})]})]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`image_or_video_url`)}),(0,T.jsx)(B,{children:d(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(pi,{onChange:e=>Pa(e.target.value),onKeyDown:e=>{e.key===`Enter`&&oo()},placeholder:`https://…`,value:Na}),(0,T.jsxs)(x,{disabled:!Ie(Na),onClick:()=>void oo(),type:`button`,children:[(0,T.jsx)(v,{size:13}),d(`add`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:d(`blur`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:nn(m?.backgroundBlur??y().backgroundBlur,0,40),max:40,min:0,onChange:e=>ro({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??y().backgroundBlur}),(0,T.jsxs)(H,{children:[m?.backgroundBlur??y().backgroundBlur,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:d(`saturation`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:nn(m?.backgroundSaturation??y().backgroundSaturation,0,200),max:200,min:0,onChange:e=>ro({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??y().backgroundSaturation}),(0,T.jsxs)(H,{children:[m?.backgroundSaturation??y().backgroundSaturation,`%`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:d(`brightness`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:nn(m?.backgroundBrightness??y().backgroundBrightness,40,150),max:150,min:40,onChange:e=>ro({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??y().backgroundBrightness}),(0,T.jsxs)(H,{children:[m?.backgroundBrightness??y().backgroundBrightness,`%`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`reset_the_look`)}),(0,T.jsx)(B,{children:d(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(x,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!$a(m.backgroundSource),onClick:io,type:`button`,children:[(0,T.jsx)(o,{size:13}),d(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`safety`),children:[(0,T.jsx)(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>q({id:`safety`,label:`safety`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:d(`protected_folders`)}),(0,T.jsx)(B,{children:d(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,T.jsx)(ji,{children:(m?.protectedPaths??[]).map(e=>(0,T.jsxs)(Mi,{children:[(0,T.jsx)(Ni,{"aria-label":d(`protected_path`),onBlur:uo,onChange:t=>Zn({from:e,value:t.target.value}),onFocus:()=>Zn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),uo()):e.key===`Escape`&&Zn(null)},spellCheck:!1,value:(Un?.from===e?Un.value:e)??``}),(0,T.jsx)(rn,{onClick:()=>fo(e),title:d(`remove`),type:`button`,children:(0,T.jsx)(u,{size:10})})]},e))}),(0,T.jsxs)(Fi,{children:[(0,T.jsx)(Ii,{"aria-label":d(`new_protected_rule`),onChange:e=>pr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),lo())},placeholder:`*.log`,spellCheck:!1,value:fr}),(0,T.jsxs)(x,{onClick:lo,type:`button`,children:[(0,T.jsx)(v,{size:13}),d(`add_the_rule`)]})]}),(0,T.jsxs)(Pi,{children:[(0,T.jsxs)(x,{onClick:()=>void po(),type:`button`,children:[(0,T.jsx)(o,{size:13}),d(`restore_defaults`)]}),(0,T.jsxs)(x,{onClick:()=>void co(),type:`button`,children:[(0,T.jsx)(le,{size:13}),d(`add_folder_2`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`confirmation_delay`)}),(0,T.jsx)(B,{children:d(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:nn(m?.deleteDelaySeconds??y().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??y().deleteDelaySeconds}),(0,T.jsxs)(H,{children:[m?.deleteDelaySeconds??y().deleteDelaySeconds,`s`]})]})]})]})]}),(0,T.jsxs)(j,{ref:Q(`tags`),children:[(0,T.jsx)(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(ln,{ariaLabel:d(`color_of_the_new_tag`),value:zn,onChange:Bn}),(0,T.jsx)(pi,{onChange:e=>Rn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Ao())},placeholder:d(`new_tag`),spellCheck:!1,value:Ln})]}),(0,T.jsx)(B,{children:d(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(x,{disabled:O||Ln.trim().length===0,onClick:()=>void Ao(),type:`button`,children:[(0,T.jsx)(v,{size:13}),d(`add`)]})})]}),Fn&&(0,T.jsx)(F,{children:(0,T.jsx)(V,{children:Fn})}),An.length===0&&(0,T.jsx)(F,{children:(0,T.jsx)(B,{children:d(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),An.map(e=>(0,T.jsx)(F,{children:Mn?.name===e.name?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(ln,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:O,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void jo(e.name,t)}),(0,T.jsx)(li,{autoFocus:!0,disabled:O,onChange:t=>Nn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),No()):e.key===`Escape`&&(e.preventDefault(),Nn(null))},value:Mn.value})]}),(0,T.jsx)(B,{children:d(`press_enter_to_save_escape_to_cancel`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsxs)(x,{disabled:O,onClick:()=>void No(),type:`button`,children:[(0,T.jsx)(te,{size:13}),d(`save`)]}),(0,T.jsxs)(x,{disabled:O,onClick:()=>Nn(null),type:`button`,children:[(0,T.jsx)(u,{size:13}),d(`cancel`)]})]})]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(ln,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:O,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void jo(e.name,t)}),(0,T.jsx)(R,{children:e.name})]}),(0,T.jsx)(B,{children:He(d,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsxs)(x,{disabled:O,onClick:()=>Nn({name:e.name,value:e.name}),type:`button`,children:[(0,T.jsx)(pe,{size:13}),d(`edit`)]}),(0,T.jsxs)(ui,{disabled:O,onClick:()=>void Mo(e.name),type:`button`,children:[(0,T.jsx)(ae,{size:13}),d(`remove`)]})]})]})},e.name))]})]}),(0,T.jsxs)(j,{ref:Q(`files-view`),children:[(0,T.jsx)(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>q({id:`files-view`,label:`files_view`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`default_view`)}),(0,T.jsx)(B,{children:d(`the_mode_every_folder_starts_with_auto_list_or_grid_a_folder_can_still_remember_its_own_from_the_title_bar`)}),X.mode===`auto`&&(0,T.jsx)(B,{children:d(`auto_view_note`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(yi,{children:[(0,T.jsx)(bi,{$on:X.mode===`auto`,onClick:()=>void $({defaultView:{...X,mode:`auto`}}),type:`button`,children:d(`auto`)}),(0,T.jsx)(bi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:d(`list`)}),(0,T.jsx)(bi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:d(`grid`)})]})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`show_categories_in_list_view`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`show_categories_in_list_view_note`)})]}),(0,T.jsx)(U,{$on:X.showListCategories??!1,onClick:()=>void $({defaultView:{...X,showListCategories:!(X.showListCategories??!1)}}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`show_categories_in_grid_view`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`show_categories_in_grid_view_note`)})]}),(0,T.jsx)(U,{$on:X.showGridCategories??!0,onClick:()=>void $({defaultView:{...X,showGridCategories:!(X.showGridCategories??!0)}}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`list_icon_size`)}),(0,T.jsx)(B,{children:d(`the_icon_in_the_list_rows`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:nn(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,T.jsxs)(H,{children:[X.iconSize,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`grid_size`)}),(0,T.jsx)(B,{children:d(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:nn(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,T.jsxs)(H,{children:[X.gridSize,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`selection_checkboxes`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,T.jsx)(U,{$on:m?.showCheckboxes??y().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??y().showCheckboxes)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`open_with_a_single_click`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,T.jsx)(U,{$on:m?.openOnSingleClick??y().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??y().openOnSingleClick)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`open_the_file_tray_while_dragging`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,T.jsx)(U,{$on:m?.trayAutoShow??y().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??y().trayAutoShow)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`confirm_before_deleting`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,T.jsx)(U,{$on:m?.confirmDelete??y().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??y().confirmDelete)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`automatic_rename_suffix`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Zt,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??y().conflictNameStyle,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`default_conflict_handling`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Zt,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:d(`no_action_selected`)},{value:`overwrite`,label:d(`overwrite`)},{value:`rename`,label:d(`rename`)},{value:`skip`,label:d(`skip`)}],value:m?.conflictDefaultAction??y().conflictDefaultAction,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`remember_the_last_conflict_choice`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:m?.conflictRememberChoice??y().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??y().conflictRememberChoice)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`play_audio_in_video_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,T.jsx)(U,{$on:m?.previewVideoAudio??y().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??y().previewVideoAudio)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`autoplay_video_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,T.jsx)(U,{$on:m?.previewVideoAutoplay??y().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??y().previewVideoAutoplay)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`autoplay_audio_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,T.jsx)(U,{$on:m?.previewAudioAutoplay??y().previewAudioAutoplay,disabled:!m,onClick:()=>void $({previewAudioAutoplay:!(m?.previewAudioAutoplay??y().previewAudioAutoplay)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`preview_panel_under_the_list`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,T.jsx)(U,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsx)(F,{children:(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`columns`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,T.jsx)(F,{children:(0,T.jsxs)(Vi,{children:[Ye.map(e=>(0,T.jsxs)(Hi,{children:[(0,T.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Po(e.id),type:`checkbox`}),(0,T.jsx)(`span`,{children:d(e.label)})]},e.id)),(0,T.jsxs)(Hi,{children:[(0,T.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Po(`linkTarget`),type:`checkbox`}),(0,T.jsx)(`span`,{children:d(`link_target_after_the_name`)})]})]})}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`extract_nested_archives`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,T.jsx)(U,{$on:m?.extractNestedArchives??y().extractNestedArchives,disabled:!m,onClick:()=>void $({extractNestedArchives:!(m?.extractNestedArchives??y().extractNestedArchives)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`delete_nested_archives`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,T.jsx)(U,{$on:m?.deleteNestedArchives??y().deleteNestedArchives,disabled:!m||!(m?.extractNestedArchives??y().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(m?.deleteNestedArchives??y().deleteNestedArchives)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:d(`free_the_archive_s_space_while_extracting`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:d(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,T.jsx)(U,{$on:m?.extractInPlace??y().extractInPlace,disabled:!m,onClick:()=>void $({extractInPlace:!(m?.extractInPlace??y().extractInPlace)}),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(Qi,{children:[d(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,T.jsx)(C,{}),` `,d(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,T.jsxs)(j,{ref:Q(`context-menu`),children:[(0,T.jsx)(A,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>q({id:`context-menu`,label:`context_menu`})}),(0,T.jsxs)(M,{children:[jt.map(e=>{let t=Ha.filter(t=>t.scope===e.id);return t.length===0?null:(0,T.jsx)(F,{children:(0,T.jsxs)($i,{children:[(0,T.jsx)(ea,{children:d(e.label)}),(0,T.jsx)(Vi,{children:t.map(e=>(0,T.jsxs)(Hi,{children:[(0,T.jsx)(`input`,{checked:!Va.has(e.id),disabled:!m,onChange:()=>void Fo(e.id),type:`checkbox`}),(0,T.jsx)(`span`,{children:d(Pt(e,Z))})]},e.id))})]})},e.id)}),(0,T.jsx)(F,{children:(0,T.jsxs)($i,{children:[(0,T.jsx)(ea,{children:d(`preview`)}),(0,T.jsx)(ta,{children:Ua.map(e=>(0,T.jsxs)(na,{children:[(0,T.jsx)(ra,{children:e.icon}),(0,T.jsx)(ia,{children:d(Pt(e,Z))}),e.submenu&&(0,T.jsx)(be,{size:12})]},e.id))})]})})]})]}),(0,T.jsxs)(j,{ref:Q(`shortcuts`),children:[(0,T.jsx)(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>q({id:`shortcuts`,label:`shortcuts`})}),(0,T.jsxs)(M,{children:[Gn.map(({id:e,label:t,note:n})=>{let r=Uo(e),i=D?.action===e,a=Go(e);return(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(t)}),(0,T.jsx)(B,{children:d(n)}),a.length>0&&(0,T.jsx)(Yi,{children:d(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(Ui,{children:[r.map((t,n)=>(0,T.jsxs)(Wi,{$conflict:(Wo.get(t)?.length??0)>1,$listening:i&&D.index===n,children:[(0,T.jsx)(Gi,{onClick:()=>wn({action:e,index:n}),title:d(`click_to_record_this_shortcut_again`),type:`button`,children:i&&D.index===n?Tn.length>0?`${It(Tn)} + …`:d(`press_a_key`):It(t)}),(0,T.jsx)(Ki,{onClick:()=>qo(e,n),title:d(`remove`),type:`button`,children:(0,T.jsx)(u,{size:9})})]},t+`-`+n)),r.length===0&&(0,T.jsx)(qi,{children:d(`none`)}),(0,T.jsx)(Ji,{$listening:i&&D.index<0,onClick:()=>wn({action:e,index:-1}),title:d(`add`),type:`button`,children:i&&D.index<0?Tn.length>0?`${It(Tn)} + …`:d(`press_a_key`):(0,T.jsx)(v,{size:11})})]})})]},e)}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`reset`)}),(0,T.jsx)(B,{children:d(`back_to_the_default_combination_for_every_action`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void $({shortcuts:Rt(Mt()),globalHotkey:null}),type:`button`,children:[(0,T.jsx)(o,{size:13}),d(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`memory`),children:[(0,T.jsx)(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(Zr,{children:[(0,T.jsxs)(Qr,{children:[(0,T.jsx)(R,{children:d(`process_memory`)}),(0,T.jsx)(H,{children:_?`${ze(_.private)} · ${Lr(_.private,_.available)}`:`—`})]}),(0,T.jsx)(on,{duration:220,floor:2,height:6,radius:3,ratio:_?_.private/Math.max(_.available,1):0,tone:Je(_?_.private/Math.max(_.available,1):0)}),(0,T.jsx)(B,{children:_?d(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:ze(_.available),resident:ze(_.workingSet)}):d(`reading_the_current_usage`)})]}),(0,T.jsxs)(Zr,{children:[(0,T.jsxs)(Qr,{children:[(0,T.jsx)(R,{children:d(`managed_heap`)}),(0,T.jsx)(H,{children:_?`${ze(_.managed)} · ${Lr(_.managed,_.private)}`:`—`})]}),(0,T.jsx)(on,{duration:220,floor:2,height:6,radius:3,ratio:_?_.managed/Math.max(_.private,1):0,tone:`var(--accent-secondary)`}),(0,T.jsx)(B,{children:d(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,T.jsxs)(Zr,{children:[(0,T.jsxs)(Qr,{children:[(0,T.jsx)(R,{children:d(`native_and_runtime`)}),(0,T.jsx)(H,{children:_?`${ze(Math.max(0,_.private-_.managed))} · ${Lr(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),(0,T.jsx)(on,{duration:220,floor:2,height:6,radius:3,ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,tone:`var(--accent-primary)`}),(0,T.jsx)(B,{children:d(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`free_memory`)}),(0,T.jsx)(B,{children:d(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void _t().then(je),type:`button`,children:[(0,T.jsx)(ve,{size:13}),d(`trim_now`)]})})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`release_webview_memory`)}),(0,T.jsx)(B,{children:d(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{disabled:Ne,onClick:()=>{Pe(!0),yt().finally(()=>Pe(!1))},type:`button`,children:[(0,T.jsx)(ve,{size:13}),d(`release_now`)]})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`reduce_usage_in_background`)}),(0,T.jsx)(B,{children:d(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:m?.reduceUsageInBackground??y().reduceUsageInBackground,disabled:!m,onClick:()=>void $({reduceUsageInBackground:!(m?.reduceUsageInBackground??y().reduceUsageInBackground)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`automatic_trim`)}),(0,T.jsx)(B,{children:d(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:m?.memoryAutoTrim??y().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??y().memoryAutoTrim)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`heap_threshold_mb`)}),(0,T.jsx)(B,{children:d(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(oi,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??y().memoryTrimThresholdMb})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`check_every_seconds`)}),(0,T.jsx)(B,{children:d(`seconds_between_background_memory_checks`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(oi,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??y().memoryTrimIntervalSeconds})})]}),ja&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`trim_when_hidden_to_the_tray`)}),(0,T.jsx)(B,{children:d(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:m?.memoryTrimOnTray??y().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??y().memoryTrimOnTray)}),type:`button`,children:(0,T.jsx)(W,{})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`overview`),children:[(0,T.jsx)(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>q({id:`overview`,label:`overview`})}),(0,T.jsx)(M,{children:(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`recent_items`)}),(0,T.jsx)(B,{children:d(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(pi,{max:50,min:0,onChange:e=>void Jo(Number(e.target.value)),type:`number`,value:m?.recentLimit??y().recentLimit})})]})})]}),(0,T.jsxs)(j,{ref:Q(`gallery`),children:[(0,T.jsx)(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>q({id:`gallery`,label:`gallery`})}),(0,T.jsxs)(M,{children:[(m?.galleryRoots??[]).map(e=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:Be(e)}),(0,T.jsx)(B,{children:e})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Xi,{onClick:()=>void is((m?.galleryRoots??[]).filter(t=>t!==e)),title:d(`stop_scanning_this_folder`),type:`button`,children:(0,T.jsx)(u,{size:12})})})]},e)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`scan_folders`)}),(0,T.jsx)(B,{children:(m?.galleryRoots??[]).length===0?d(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):d(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void as(),type:`button`,children:[(0,T.jsx)(le,{size:13}),d(`choose_folder`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`icons`),children:[(0,T.jsx)(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>q({id:`icons`,label:`icons`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`use_system_file_icons`)}),(0,T.jsx)(B,{children:d(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,T.jsx)(U,{$on:m?.systemIcons??y().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:(0,T.jsx)(W,{})})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`use_custom_folder_icons`)}),(0,T.jsx)(B,{children:d(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,T.jsx)(U,{$on:m?.customFolderIcons??y().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:(0,T.jsx)(W,{})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`extension-icons`),children:[(0,T.jsx)(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>q({id:`extension-icons`,label:`icons_by_extension`})}),(0,T.jsxs)(M,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:e}),(0,T.jsx)(B,{children:ar(d,t)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(or,{source:t}),(0,T.jsx)(Xi,{onClick:()=>void Vo(e,null),title:d(`remove_this_rule`),type:`button`,children:(0,T.jsx)(u,{size:12})})]})]},e)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`add_a_rule`)}),(0,T.jsx)(B,{children:d(`extension_and_the_icon_to_draw_for_it`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(pi,{onChange:e=>g(e.target.value),placeholder:`.psd`,spellCheck:!1,value:Ce}),(0,T.jsxs)(vi,{children:[(0,T.jsx)(Xi,{onClick:()=>ke(e=>!e),title:d(`choose_the_icon`),type:`button`,children:(0,T.jsx)(or,{source:Te})}),Oe&&(0,T.jsx)(sn,{allowDefault:!1,onClose:()=>ke(!1),onPick:e=>{De(e??`file`),ke(!1)},value:Te})]}),(0,T.jsx)(Xi,{onClick:()=>void os(),title:d(`add_the_rule`),type:`button`,children:(0,T.jsx)(v,{size:13})})]})]})]})]}),(0,T.jsxs)(j,{ref:Q(`folder-index`),children:[(0,T.jsx)(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>q({id:`folder-index`,label:`folder_index`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,T.jsx)(B,{children:d(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,T.jsx)(U,{$on:m?.writeDirectoryIndex??y().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`folder_size_lifetime`)}),(0,T.jsx)(B,{children:d(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(pi,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??y().directoryIndexSizeDays})})]}),(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:d(`directory_index_blacklist`)}),(0,T.jsx)(B,{children:d(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,T.jsx)(ji,{children:(m?.directoryIndexBlacklist??[]).map(e=>(0,T.jsxs)(Mi,{children:[(0,T.jsx)(Ni,{"aria-label":d(`directory_index_blacklist_rule`),onBlur:mo,onChange:t=>lr({from:e,value:t.target.value}),onFocus:()=>lr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),mo()):e.key===`Escape`&&lr(null)},spellCheck:!1,value:(tr?.from===e?tr.value:e)??``}),(0,T.jsx)(rn,{onClick:()=>_o(e),title:d(`remove`),type:`button`,children:(0,T.jsx)(u,{size:10})})]},e))}),(0,T.jsxs)(Fi,{children:[(0,T.jsx)(Ii,{"aria-label":d(`directory_index_blacklist_rule`),onChange:e=>ei(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ho())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:$r}),(0,T.jsxs)(x,{onClick:ho,type:`button`,children:[(0,T.jsx)(v,{size:13}),d(`add_the_rule`)]})]}),(0,T.jsxs)(Pi,{children:[(0,T.jsxs)(x,{onClick:vo,type:`button`,children:[(0,T.jsx)(o,{size:13}),d(`restore_defaults`)]}),(0,T.jsxs)(x,{onClick:()=>void go(),type:`button`,children:[(0,T.jsx)(le,{size:13}),d(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??y().writeDirectoryIndex)&&(0,T.jsx)(an,{lineHeight:1.6,padding:`9px 11px`,size:11,children:ir(d,t?.platform)})]}),(0,T.jsxs)(j,{ref:Q(`files`),children:[(0,T.jsx)(A,{note:`what_the_listings_include`,title:`files`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`show_hidden_files`)}),(0,T.jsxs)(B,{children:[d(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),f?.overridden&&(0,T.jsx)(ci,{disabled:fe,onClick:()=>void Lo(null),type:`button`,children:d(`follow_system`)})]})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:f?.showHidden??!1,children:f?.overridden?rr(d,f.showHidden):d(`follow_system`)}),(0,T.jsx)(U,{$on:f?.showHidden??!1,disabled:!f||fe,onClick:()=>void Lo(!(f?.showHidden??!1)),title:d(`show_hidden_files`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:d(`treat_dotfiles_as_hidden`)}),(0,T.jsx)(B,{children:d(`hide_files_and_folders_whose_names_start_with_a_dot`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:m?.hideDotfiles??y().hideDotfiles,disabled:!m,onClick:()=>void $({hideDotfiles:!(m?.hideDotfiles??y().hideDotfiles)}),title:d(`treat_dotfiles_as_hidden`),type:`button`,children:(0,T.jsx)(W,{})})})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:d(`protected_operating_system_files`)}),(0,T.jsx)(H,{children:rr(d,f?.showSystem)})]})]}),Z&&(0,T.jsx)(Qi,{children:d(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,T.jsxs)(jr,{onClick:()=>kn(!0),type:`button`,children:[(0,T.jsx)(he,{size:13}),d(`open_source_attribution`)]})]}),(0,T.jsxs)(Mr,{"aria-label":d(`settings_sections`),onWheel:Za,ref:La,children:[(0,T.jsx)(Nr,{children:d(`sections`)}),(0,T.jsx)(Pr,{children:k.map(({id:e,label:t})=>(0,T.jsxs)(Fr,{$active:sa===e,"data-section":e,onClick:()=>Ya(e),type:`button`,children:[(0,T.jsx)(mr,{children:$n[t]}),(0,T.jsx)(`span`,{children:d(t)})]},e))}),(0,T.jsx)(Ir,{children:d(`changes_are_saved_as_you_make_them`)})]}),Dn&&(0,T.jsx)(w.Suspense,{fallback:null,children:(0,T.jsx)(Vn,{onClose:()=>kn(!1)})}),aa&&(0,T.jsx)(Qt,{confirmLabel:d(`restore_defaults`),message:d(`restore_section_to_its_defaults`,{section:d(aa.label)}),onCancel:()=>q(null),onConfirm:()=>{let e=aa;q(null),Qa(e.id)},open:!0,title:d(`restore_defaults`)}),G&&(0,gn.createPortal)((0,T.jsx)(Br,{children:(0,T.jsxs)(Vr,{"aria-modal":`true`,role:`dialog`,children:[(0,T.jsxs)(Hr,{children:[(0,T.jsx)(`h2`,{children:d(`software_update`)}),(0,T.jsx)(`p`,{children:P?.latest?d(`version_version`,{version:P.latest}):d(`preparing_the_update`)})]}),(0,T.jsx)(Ur,{children:d(`changelog`)}),G.changelog?(0,T.jsx)(Wr,{onClick:Kr,children:(0,T.jsx)(l,{source:G.changelog})}):(0,T.jsx)(Gr,{children:G.phase===`changelog`?d(`loading_the_changelog`):d(`the_changelog_could_not_be_loaded`)}),(0,T.jsxs)(qr,{children:[(0,T.jsx)(`span`,{children:Rr(G,d)}),(0,T.jsx)(`span`,{children:zr(G)})]}),(0,T.jsx)(Jr,{children:(0,T.jsx)(Yr,{$percent:Math.max(0,Math.min(100,G.percent))})}),G.error&&(0,T.jsx)(V,{children:G.error}),(0,T.jsxs)(Xr,{children:[(G.phase===`changelog`||G.phase===`downloading`)&&(0,T.jsxs)(K,{onClick:()=>void Eo(),type:`button`,children:[(0,T.jsx)(u,{size:13}),d(`cancel`)]}),G.phase===`ready`&&(0,T.jsxs)(K,{onClick:()=>void Do(),type:`button`,children:[(0,T.jsx)(r,{size:13}),d(`install_update`)]}),G.phase===`installing`&&(0,T.jsxs)(K,{disabled:!0,type:`button`,children:[(0,T.jsx)(o,{size:13}),d(`installing`)]}),(G.phase===`ready`||G.phase===`error`||G.phase===`cancelled`||G.phase===`installing`)&&(0,T.jsxs)(K,{onClick:()=>Zi(null),type:`button`,children:[(0,T.jsx)(u,{size:13}),d(`close`)]})]})]})}),document.body)]}):null}function nr({approvalMinutes:e,denialSeconds:t}){let n=xe(),[r,i]=(0,w.useState)([]),[a,o]=(0,w.useState)(!1),[s,c]=(0,w.useState)(()=>Date.now());(0,w.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||c(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,w.useEffect)(()=>{let e=()=>void Kt().then(i,()=>i([]));if(e(),g.available)return g.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,w.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&Kt().then(i,()=>void 0)},[s,r]);let l=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await Jt(e,t,n))}finally{o(!1)}},ee=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await qt())}finally{o(!1)}}},d=async e=>{o(!0);try{i(await Ut(e))}finally{o(!1)}},te=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ne=r.filter(e=>e.state===`allowed`||e.state===`denied`),re=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,T.jsxs)($r,{children:[ne.length>0&&(0,T.jsxs)(ti,{children:[(0,T.jsxs)(P,{children:[n(`devices`),` · `,ne.length]}),(0,T.jsx)(ii,{disabled:a,onClick:()=>void ee(),title:n(`share_access_clear_devices`),type:`button`,children:(0,T.jsx)(ae,{size:13})})]}),ne.length===0&&(0,T.jsx)(ei,{children:n(`share_access_no_devices`)}),ne.map(r=>(0,T.jsxs)(ni,{children:[(0,T.jsxs)(N,{children:[(0,T.jsx)(ai,{children:r.name||r.address||r.id}),(0,T.jsxs)(P,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,T.jsxs)(P,{title:re(r),children:[te(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:l(r.expiresAt)})]})]}),(0,T.jsxs)(ri,{children:[(0,T.jsx)(Zt,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,T.jsx)(ii,{disabled:a,onClick:()=>void d(r.id),title:n(`remove`),type:`button`,children:(0,T.jsx)(ae,{size:13})})]})]},r.id))]})}function rr(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function ir(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function ar(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function or({source:e}){let t=$e(e.startsWith(`file:`)?e.slice(5):null);return(0,T.jsx)(Zi,{children:t?(0,T.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,T.jsx)(fn,{name:e,size:16})})}function sr({path:e,active:t,onSelect:r,onRemove:i}){let a=xe(),o=Ie(e),s=pt(o?null:e),c=o?e:s,l=Re(e.split(/[?#]/)[0]);return(0,T.jsxs)(Di,{children:[(0,T.jsxs)(Ei,{$active:t,onClick:r,title:e,type:`button`,children:[c&&(l?(0,T.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,T.jsx)(`img`,{alt:``,src:c})),l&&(0,T.jsx)(Oi,{children:(0,T.jsx)(n,{size:11})})]}),(0,T.jsx)(G,{onClick:i,title:a(`remove`),type:`button`,children:(0,T.jsx)(u,{size:9})})]})}function cr({value:e,options:t,onChange:n,disabled:r}){let i=xe(),[a,o]=(0,w.useState)(null),s=(0,w.useRef)(null);return(0,w.useEffect)(()=>{if(!a)return;let e=()=>o(null),t=t=>{let n=t.target;n instanceof Node&&s.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[a]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(mi,{"aria-expanded":a!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(a){o(null);return}let e=s.current?.getBoundingClientRect();e&&o({left:e.left,top:e.bottom+4,width:e.width})},ref:s,type:`button`,children:[(0,T.jsx)(`span`,{children:lr(i,e)}),(0,T.jsx)(hi,{children:(0,T.jsx)(be,{size:11})})]}),a&&(0,gn.createPortal)((0,T.jsx)(gi,{"data-language-menu":`true`,role:`listbox`,style:{left:a.left,minWidth:a.width,top:a.top},children:t.map(t=>(0,T.jsxs)(_i,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),o(null)},role:`option`,type:`button`,children:[(0,T.jsx)(`span`,{children:lr(i,t)}),t===e&&(0,T.jsx)(te,{size:11})]},t))}),document.body)]})}function lr(e,t){return t===Xn?e(`system_default`):Zn[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let i=xe();return(0,T.jsxs)(fr,{children:[(0,T.jsxs)(`h2`,{children:[(0,T.jsx)(mr,{children:$n[e]}),i(e),n&&(0,T.jsx)(C,{})]}),t&&(0,T.jsx)(`p`,{children:i(t)}),r&&(0,T.jsx)(pr,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,T.jsx)(o,{size:12})})]})}var ur=p.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,dr=p.div`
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
`,fr=p.header`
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
`,pr=p.button`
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
`,mr=p.i`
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
    ${ke}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,hr=p.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,gr=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,_r=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,vr=p.button`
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
`,yr=p.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,br=p.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,xr=p.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,Sr=p.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,Cr=p.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,wr=p.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,Tr=p.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Er=p.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,Dr=p(rn)`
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
`,Or=p.button`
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
`,kr=p.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Ar=p(b)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,jr=p.button`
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
`,Mr=p.nav`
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
`,Nr=p.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${S}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Pr=p.div`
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
`,Fr=p.button`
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
`,Ir=p.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Lr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Rr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function zr(e){return e.total>0?`${ze(e.downloaded)} / ${ze(e.total)}`:e.downloaded>0?ze(e.downloaded):``}var Br=p.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Vr=p.div`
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
`,Hr=p.div`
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
`,Ur=p.span`
    margin-top: 4px;
    ${S}
`,Wr=p.div`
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
`,Gr=p.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Kr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),Ee(t.href))}var qr=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Jr=p.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Yr=p.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Xr=p.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Zr=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Qr=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,$r=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,ei=p.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,ti=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,ni=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ri=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,ii=p(rn)`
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
`,ai=p.span`
    color: var(--text-primary);
    font-size: 12px;
`,P=p.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,oi=p(b)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,si=p(b)`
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
`,ci=p.button`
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
`,li=p(b)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ui=p(x)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,di=p.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,fi=p.span`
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
`,pi=p(b)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,mi=p.button`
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
`,hi=p.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,gi=p.div`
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
`,_i=p.button`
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
`,vi=p.span`
    position: relative;
    display: inline-flex;
`,yi=p.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,bi=p.button`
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
`,xi=p(en)`
    width: 150px;
`,Si=p.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,Ci=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,wi=p.span`
    ${S}
    letter-spacing: 0.1em;
`,Ti=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ei=p.button`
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
`,Di=p.div`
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
`,Oi=p.span`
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
`,ki=p.button`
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
`,Ai=p.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,ji=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Mi=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Ni=p.input`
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
`,Pi=p.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Fi=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Ii=p(tn)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Li=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ri=p.button`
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
`,zi=p(b)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Bi=p.div`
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
`,Vi=p.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Hi=p.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Ui=p.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Wi=p.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Gi=p.button`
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
`,Ki=p.button`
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
`,qi=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Ji=p.button`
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
`,Yi=p.span`
    font-size: 10px;
    color: #fbbf24;
`,K=p(x)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Xi=p.button`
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
`,Zi=p.span`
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
`,Qi=p.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,$i=p.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,ea=p.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,ta=p.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${Te}
`,na=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,ra=p.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,ia=p.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{tr as SettingsView};