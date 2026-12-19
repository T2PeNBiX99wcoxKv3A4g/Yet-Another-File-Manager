const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-CUNBCVd9.js","assets/buttons-Dfz650f-.js","assets/dialog-DbCYEBfP.js"])))=>i.map(i=>d[i]);
import{$ as e,At as t,Ct as n,Dt as r,En as i,F as a,G as o,Gt as s,Ht as c,I as l,It as u,L as ee,N as te,Nt as d,Ot as f,Pt as ne,St as re,T as ie,Tn as ae,U as p,Y as oe,Yt as se,Zt as ce,_n as le,_t as m,a as ue,an as de,at as fe,bn as h,c as pe,cn as me,dn as he,ft as ge,gn as _e,gt as ve,hn as ye,ht as be,in as xe,jt as g,kn as Se,ln as Ce,m as we,mt as Te,nn as Ee,nt as De,o as _,on as Oe,qt as ke,rn as Ae,rt as je,sn as Me,tt as v,u as Ne,un as Pe,vt as Fe,wn as y,xt as Ie}from"./buttons-Dfz650f-.js";import{F as Le,G as Re,L as ze,O as Be,S as Ve,T as He,U as Ue,_ as We,c as Ge,d as Ke,i as qe,j as Je,q as Ye,r as Xe,rt as Ze,s as Qe,u as $e}from"./scrollbars-C8Mm-Bs4.js";import{Dt as et,Et as tt,J as nt,K as b,V as rt,X as it,Y as at,Z as ot,bt as st,c as ct,it as lt,q as ut,rt as dt,st as ft,t as pt,tt as mt,y as ht}from"./ConfirmDialog-DwLZAU7x.js";import{A as gt,C as _t,D as vt,E as yt,O as bt,S as xt,T as St,i as Ct,k as wt,o as Tt,t as Et,w as Dt,x as Ot,y as kt}from"./main-DVWtc7CB.js";import{A as At,B as jt,D as Mt,E as Nt,G as Pt,H as Ft,I as It,K as Lt,L as Rt,M as zt,O as Bt,W as Vt,a as Ht,b as Ut,c as Wt,g as Gt,h as Kt,i as qt,j as Jt,l as Yt,n as Xt,v as Zt,x as Qt}from"./share-JKi9rqYX.js";import{c as $t,r as en,s as tn,t as nn,u as rn}from"./SelectMenu-Cp3865hu.js";import{t as an}from"./textSearch-DaiZ2QJJ.js";import{a as on,i as x,n as sn,o as cn}from"./inputs-CT2x_gAu.js";import{t as ln}from"./IconPicker-CQEEfK9r.js";import{a as un,i as dn,o as fn,t as pn}from"./TagPicker-lBZY0Z7Q.js";import{n as mn,o as hn,t as gn}from"./concepts-CWJ2Eqdw.js";import{t as S}from"./GlobalTag-DdQcYjdB.js";var C=Se(i(),1),_n=Ze();async function vn(){return h.available?(await h.request(`app.tags`)).tags:[]}async function yn(e){return!h.available||!e?!1:(await h.request(`app.tags.delete`,{name:e})).ok}async function bn(e,t){return!h.available||!e?[]:(await h.request(`app.tags.create`,{name:e,color:t})).tags}async function xn(e,t){return!h.available||!e?!1:(await h.request(`app.tags.color`,{name:e,color:t})).ok}async function Sn(e,t){return!h.available||!e||!t?!1:(await h.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var w=le(),T=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],Cn=5256e3,E=1;function wn({minutes:e,disabled:t,onChange:n}){let r=_e(),[i,a]=(0,C.useState)(()=>Tn(e)),[o,s]=(0,C.useState)(()=>En(e,Tn(e))),[c,l]=(0,C.useState)(!1);(0,C.useEffect)(()=>{if(c)return;let t=Tn(e);a(t),s(En(e,t))},[e,c]);let u=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(Cn,Math.max(E,r*e.minutes)))};return(0,w.jsxs)(Dn,{children:[(0,w.jsx)(On,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(Cn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),u(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,w.jsx)(nn,{disabled:t,onChange:e=>{let t=T.find(t=>t.id===e)??T[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),u(t,r)},options:T.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function Tn(e){for(let t=T.length-1;t>=0;t--)if(e%T[t].minutes===0)return T[t];return T[0]}function En(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var Dn=y.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,On=y(x)`
    width: 72px;
    font-size: 12px;
`;function kn({value:e,fonts:t,defaultLabel:n,sample:r,disabled:i,onChange:o}){let s=_e(),[c,l]=(0,C.useState)(null),[u,ee]=(0,C.useState)(``),te=(0,C.useRef)(null),d=(0,C.useRef)(null),f=(0,C.useMemo)(()=>{let e=u.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,u]);rn(te,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,C.useEffect)(()=>{c&&d.current?.focus()},[c]);let re=()=>{if(c){l(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;ee(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ie=e=>{o(e),l(null)};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(An,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:i,onClick:re,ref:te,type:`button`,children:[(0,w.jsx)(jn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),(0,w.jsx)(Mn,{children:`▾`})]}),c&&(0,_n.createPortal)((0,w.jsxs)(Nn,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,w.jsxs)(Pn,{children:[(0,w.jsx)(ne,{size:12}),(0,w.jsx)(D,{onChange:e=>ee(e.target.value),placeholder:s(`filter_fonts`),ref:d,value:u})]}),(0,w.jsxs)(Fn,{children:[(0,w.jsxs)(In,{$active:!e,"aria-selected":!e,onClick:()=>ie(null),role:`option`,type:`button`,children:[(0,w.jsxs)(Ln,{children:[n,` `,(0,w.jsx)(zn,{children:s(`default_2`)})]}),!e&&(0,w.jsx)(a,{size:11})]}),f.map(t=>(0,w.jsxs)(In,{$active:e===t,"aria-selected":e===t,onClick:()=>ie(t),role:`option`,type:`button`,children:[(0,w.jsxs)(O,{children:[(0,w.jsx)(Ln,{children:t}),(0,w.jsx)(Rn,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&(0,w.jsx)(a,{size:11})]},t)),f.length===0&&(0,w.jsx)(Bn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var An=y.button`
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
`,jn=y.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mn=y.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,Nn=y.div`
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
`,Pn=y.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,D=y.input`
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
`,Fn=y.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,In=y.button`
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
`,O=y.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ln=y.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rn=y.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zn=y.span`
    color: var(--text-muted);
    font-size: 10px;
`,Bn=y.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Vn=(0,C.lazy)(()=>fn(()=>import(`./AttributionDialog-CUNBCVd9.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2]))),Hn=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),Un=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Wn=`globalHotkey`,Gn=[...Un,{id:Wn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Kn=`en`,qn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Jn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Yn=new Date(2026,10,5,16,8).getTime(),Xn=`system`,Zn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Qn=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),$n={application:(0,w.jsx)(fe,{size:13}),share_access:(0,w.jsx)(u,{size:13}),startup:(0,w.jsx)(t,{size:13}),fonts:(0,w.jsx)(je,{size:13}),time_format:(0,w.jsx)(ee,{size:13}),updates:(0,w.jsx)(d,{size:13}),colors:(0,w.jsx)(n,{size:13}),background:(0,w.jsx)(f,{size:13}),safety:(0,w.jsx)(m,{size:13}),tags:(0,w.jsx)(c,{size:13}),files_view:(0,w.jsx)(ve,{size:13}),context_menu:(0,w.jsx)(Fe,{size:13}),shortcuts:(0,w.jsx)(Te,{size:13}),memory:(0,w.jsx)(o,{size:13}),overview:(0,w.jsx)(Ie,{size:13}),gallery:(0,w.jsx)(te,{size:13}),icons:(0,w.jsx)(ge,{size:13}),icons_by_extension:(0,w.jsx)(v,{size:13}),folder_index:(0,w.jsx)(re,{size:13}),files:(0,w.jsx)(e,{size:13})},er={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function tr({appInfo:e,focusSection:n,onSettingsChanged:i,find:o,onSearchMatches:c}){let u=_e(),[ee,te]=(0,C.useState)([]),[f,ne]=(0,C.useState)(null),[ae,le]=(0,C.useState)(!1),[m,h]=(0,C.useState)(null),pe=ce(Ke(m?.themeMode)),[ge,ve]=(0,C.useState)(``),[Se,we]=(0,C.useState)(`file`),[Te,je]=(0,C.useState)(!1),[v,Ne]=(0,C.useState)(null),[Fe,y]=(0,C.useState)(!1),[Ie,ze]=(0,C.useState)(kt),[Ze,et]=(0,C.useState)(!1),[tt,zt]=(0,C.useState)(null),[Kt,Yt]=(0,C.useState)(null),[Xt,Zt]=(0,C.useState)(null),[$t,rn]=(0,C.useState)(!1),[on,x]=(0,C.useState)(null),[sn,fn]=(0,C.useState)(!1),[T,Cn]=(0,C.useState)(null),[E,Tn]=(0,C.useState)(null),[En,Dn]=(0,C.useState)(``),[On,An]=(0,C.useState)(!1),[jn,Mn]=(0,C.useState)([]),[Nn,Pn]=(0,C.useState)(null),[D,Fn]=(0,C.useState)(!1),[In,O]=(0,C.useState)(null),[Ln,Rn]=(0,C.useState)(``),[zn,Bn]=(0,C.useState)(pn),[Un,Zn]=(0,C.useState)(null),[tr,lr]=(0,C.useState)(null),[fr,pr]=(0,C.useState)(``),[$r,ei]=(0,C.useState)(``),[ti,ni]=(0,C.useState)(null),[ri,ii]=(0,C.useState)({}),[N,ai]=(0,C.useState)(null),[P,mi]=(0,C.useState)(null),[hi,gi]=(0,C.useState)(!1),[_i,Di]=(0,C.useState)(null),[G,Zi]=(0,C.useState)(null),[aa,q]=(0,C.useState)(null),oa=(0,C.useRef)(!1),[sa,ca]=(0,C.useState)(k[0].id),[la,ua]=(0,C.useState)([]),[da,fa]=(0,C.useState)(null),[pa,ma]=(0,C.useState)(``),[ha,ga]=(0,C.useState)(!1),[_a,va]=(0,C.useState)(null),[ya,ba]=(0,C.useState)(null),[xa,Sa]=(0,C.useState)(``),[Ca,wa]=(0,C.useState)(null),[Ta,Ea]=(0,C.useState)(null),[Da,Oa]=(0,C.useState)(null),[ka,Aa]=(0,C.useState)(!1),[ja,Ma]=(0,C.useState)(!1),[Na,Pa]=(0,C.useState)(``),Fa=(0,C.useRef)(null),Ia=(0,C.useRef)({}),La=(0,C.useRef)(null),Ra=m!==null,J=(0,C.useRef)(null),Y=(0,C.useRef)(0),za=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=m?.defaultView??ct(),Ba=m?.themePresets??[],Z=e?.platform===`windows`,Va=new Set(m?.contextMenuHidden??[]),Ha=Mt(Z),Ua=Ha.filter(e=>e.scope!==`folder`&&!Va.has(e.id)),Wa=Z?Kt?Kt.registered&&Kt.pathMatches:!1:m?.archiveHandler??b().archiveHandler,Ga=Kt?.registered??m?.archiveHandler??b().archiveHandler,Ka=Z?Xt?Xt.registered&&Xt.pathMatches:!1:m?.defaultFileManager??b().defaultFileManager,qa=Z?Ie.registered&&Ie.pathMatches:m?.linksEnabled??b().linksEnabled;an(Fa,o??null,`section`,c??(()=>void 0),[m]),(0,C.useEffect)(()=>{if(!Ra)return;let e=Fa.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=k[0].id,a=i;for(let{id:e}of k){let t=Ia.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?ca(a):ca(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of k){let t=Ia.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[Ra]);let Q=e=>t=>{Ia.current[e]=t},Ja=()=>{if(Y.current!==0)return;let e=()=>{let t=Fa.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?k[n.index]?.id:void 0,i=r?Ia.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let u=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*u,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},Ya=e=>{let t=Fa.current,n=Ia.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(za(),qe(t),ca(e)):(qe(t),J.current={index:k.findIndex(t=>t.id===e),top:r},ca(e),Ja())};(0,C.useEffect)(()=>{if(!Ra)return;let e=La.current,t=e?.querySelector(`[data-section="${sa}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[sa,Ra]),(0,C.useEffect)(()=>{if(!Ra)return;let e=Fa.current;if(!e)return;let t=()=>{za(),qe(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&La.current?.contains(t)||za()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||La.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||La.current?.contains(r))||Qn.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),za(),qe(e)}},[Ra]);let Xa=(0,C.useRef)(0),Za=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Xa.current)return;Xa.current=r+220;let i=J.current?.index??k.findIndex(e=>e.id===sa),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&Ya(k[a].id)};(0,C.useEffect)(()=>{Ra&&n&&Ya(n)},[n,Ra]),(0,C.useEffect)(()=>{let e=Et();e?te(e):ye().then(e=>te(e.available),()=>te([]))},[]),(0,C.useEffect)(()=>{Tt().then(ua,()=>ua([]))},[]),(0,C.useEffect)(()=>{_t().then(Ea,()=>Ea(null))},[]),(0,C.useEffect)(()=>{let e=e=>Ma(e.available);return Dt().then(e,()=>Ma(!1)),St(e)},[]),(0,C.useEffect)(()=>{xe().then(mi,()=>void 0)},[]),(0,C.useEffect)(()=>{ht().then(ne,()=>ne(null)),ot().then(h,()=>h(null)),xt().then(ze,()=>ze(kt)),ut().then(Yt,()=>Yt(null)),nt().then(Zt,()=>Zt(null)),vn().then(Mn,()=>Mn([]))},[]),(0,C.useEffect)(()=>{let e=()=>{document.hidden||Ot().then(Ne,()=>Ne(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e},n=Object.keys(e);n.every(e=>t[e]===m[e])||(h(t),n.some(e=>Hn.has(e)&&t[e]!==m[e])&&st(),h(await dt(t)),i())},Qa=async e=>{if(!m)return;if(e===`startup`){await rs(`none`),await $({startHidden:!1});return}let t=er[e];if(!t?.length)return;let n=await it(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},$a=e=>e?m?.backgroundLooks[e]??null:null,eo=e=>{let t=$a(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},to=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},no=e=>{m&&$({backgroundSource:e,backgroundLooks:to(m),...eo(e)})},ro=e=>{m&&$({...e,backgroundLooks:to({...m,...e})})},io=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},ao=async e=>{let t=await At(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:to(m),...eo(r)})},oo=async()=>{let e=Na.trim();if(!m||!Le(e))return;let t=m.backgroundCustom,n=`url:${e}`;Pa(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:to(m),...eo(n)})},so=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:to(m),...eo(null)}:{}})},co=async()=>{if(!m)return;let t=await Jt();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},lo=()=>{let e=fr.trim();m&&e&&!m.protectedPaths.includes(e)&&(pr(``),$({protectedPaths:[...m.protectedPaths,e]}))},uo=()=>{if(!m||!Un)return;let e=Un.value.trim(),t=Un.from;Zn(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},fo=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},po=async()=>{let e=await at();e.length>0&&await $({protectedPaths:e})},mo=()=>{if(!m||!tr)return;let e=tr.value.trim(),t=tr.from;lr(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},ho=()=>{let e=$r.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(ei(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},go=async()=>{if(!m)return;let t=await Jt();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},_o=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},vo=async()=>{let e=await it();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},yo=()=>{if(!m||ti===null)return;let e=ti.trim()||b().timeFormatPattern;ni(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},bo=$e(m?.accentColor,Qe),xo=$e(m?.secondaryColor,Ge),So=(e,t)=>{m&&(un(e),un(t),$({accentColor:e,secondaryColor:t}))},Co=async()=>{gi(!0),Di(null);try{mi(await Ae())}catch{Di(u(`could_not_check_for_updates`))}finally{gi(!1)}},wo=async()=>{if(Z){oa.current=!1,Di(null),Zi({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await he();e.ok||To(e.error??``)}catch(e){To(He(e))}}},To=e=>Zi(t=>t&&{...t,phase:`error`,error:e}),Eo=()=>{Zi(null),Ee().catch(e=>Di(He(e)))},Do=async()=>{Zi(e=>e&&{...e,phase:`installing`});try{let e=await de();e.ok||To(e.error??u(`the_update_failed`))}catch(e){To(He(e))}};(0,C.useEffect)(()=>Me(e=>Zi(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,C.useEffect)(()=>Oe(e=>Zi(t=>t&&{...t,changelog:e.text})),[]),(0,C.useEffect)(()=>{G?.phase!==`ready`||oa.current||(oa.current=!0,Do())},[G?.phase]);let Oo=async()=>{if(!m||!N)return;let e=N.name.trim()||`${N.accent.toUpperCase()} / ${N.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:N.accent,secondary:N.secondary}];ai(null),await $({themePresets:t})},ko=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},Ao=async()=>{let e=Ln.trim();if(e&&!D){Fn(!0),O(null);try{Mn(await bn(e,zn)),Rn(``)}catch{O(u(`could_not_add_the_tag`))}finally{Fn(!1)}}},jo=async(e,t)=>{Mn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await xn(e,t)||O(u(`could_not_change_the_tag_s_color`))},Mo=async e=>{if(D)return;Fn(!0),O(null);let t=await yn(e);Mn(await vn()),t||O(`"${e}" is still used by a folder whose index could not be updated.`),Fn(!1)},No=async()=>{let e=Nn;if(!e||D)return;let t=e.value.trim();t.length===0||t===e.name?Pn(null):(Fn(!0),O(null),await Sn(e.name,t)?(Mn(await vn()),Pn(null)):O(`Could not rename "${e.name}".`),Fn(!1))},Po=async e=>{let t=new Set(X.columns??ct().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Xe.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},Fo=async e=>{if(!m)return;let t=m.contextMenuHidden.includes(e)?m.contextMenuHidden.filter(t=>t!==e):[...m.contextMenuHidden,e];await $({contextMenuHidden:t})},Io=async()=>{if(Ze)return;let e=!qa;et(!0),zt(null);try{let t=await bt(e),n=t.registered&&t.pathMatches;ze(t),h(e=>e&&{...e,linksEnabled:n}),i(),n!==e&&zt(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{zt(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{et(!1)}},Lo=async e=>{if(!ae){le(!0);try{ne(await rt(e)),i()}finally{le(!1)}}},Ro=async()=>{if(sn||!m)return;let e=!Ka;fn(!0),Cn(null);try{let t=await lt(e);Zt(t);let n=Z?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:n}),i(),Z&&n!==e&&Cn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Cn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{fn(!1)}},zo=async()=>{if(!$t){rn(!0),x(null);try{let e=await mt();Yt(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),i(),t||x(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{x(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{rn(!1)}}},Bo=async()=>{if(!$t){rn(!0),x(null);try{let e=await ft();Yt(e),h(e=>e&&{...e,archiveHandler:!1}),i(),e.registered&&x(`The registration is still there. Try turning it off again.`)}catch{x(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{rn(!1)}}},Vo=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,C.useEffect)(()=>{qt().then(va,()=>void 0)},[]);let Ho=Ft(m?.shortcuts),Uo=e=>e===Wn?Vt(m?.globalHotkey):Ho[e],Wo=(0,C.useMemo)(()=>{let e=new Map;for(let{id:t}of Gn)for(let n of t===Wn?Vt(m?.globalHotkey):Ho[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[Ho,m?.globalHotkey]),Go=e=>{let t=new Set;for(let n of Uo(e))for(let r of Wo.get(n)??[]){if(r===e)continue;let n=Gn.find(e=>e.id===r);n&&t.add(u(n.label))}return[...t]},Ko=(e,t)=>{$(e===Wn?{globalHotkey:t.length>0?Pt(t):null}:{shortcuts:{...m?.shortcuts,[e]:Pt(t)}})},qo=(e,t)=>{let n=[...Uo(e)];n.splice(t,1),Ko(e,n)};(0,C.useEffect)(()=>{if(!E)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Uo(E.action)];E.index>=0?t[E.index]=e:t.includes(e)||t.push(e),Tn(null),Dn(``),Ko(E.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){Tn(null),Dn(``);return}if(e(n.key)){E.action===`openInNewTab`?t(It(n)):Dn(It(n));return}let r=It(n);r&&t(r)},r=t=>{e(t.key)&&Dn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[E,m]);let Jo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},Yo=(e,t)=>{let n=t??ri[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};ii(t=>({...t,[e]:void 0})),$(i)},Xo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;fa(null),await $({sharePortMode:`custom`,sharePort:n}),await Qt(n,`custom`)},Zo=async e=>{let t=e===`custom`,n=t?m?.sharePort??b().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await Qt(n,t?`custom`:`random`)};(0,C.useEffect)(()=>{Ht().then(ga,()=>void 0)},[]);let Qo=async()=>{pa.length!==0&&(ga(await Ut(pa)),ma(``))},$o=async()=>{ga(await Ut(null))},es=async()=>{let e=await At([`.pfx`,`.p12`]);e&&(ba(e),Sa(``),wa(null))},ts=async()=>{if(ya)try{va(await Wt(ya,xa.length>0?xa:null)),ba(null),Sa(``),wa(null)}catch(e){wa(He(e))}},ns=async()=>{try{va(await Gt()),wa(null)}catch(e){wa(He(e))}},rs=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;Aa(!0),Oa(null);try{let e=await wt(t);Ea(e),Oa(e.error),e.error||await $({startupMode:t})}finally{Aa(!1)}},is=async e=>{await $({galleryRoots:e.length>0?e:null})},as=async()=>{let e=await Jt(),t=m?.galleryRoots??[];e&&!t.some(t=>Re(t,e))&&await is([...t,e])},os=async()=>{let e=ge.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await Vo(e,Se),ve(``))},ss=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return m?(0,w.jsxs)(ur,{children:[(0,w.jsxs)(dr,{ref:Fa,children:[(0,w.jsxs)(j,{ref:Q(`application`),children:[(0,w.jsx)(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>q({id:`application`,label:`application`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:u(`version`)}),(0,w.jsx)(H,{children:e?`v${e.version}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:u(`platform`)}),(0,w.jsx)(H,{children:e?.platform??`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`language`)}),(0,w.jsx)(B,{children:u(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(cr,{disabled:!m,onChange:e=>void $({language:e}),options:[Xn,...ee.length>0?ee:[Kn]],value:m?.language??Kn})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`picker_window_size`)}),(0,w.jsx)(B,{children:u(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(pi,{inputMode:`numeric`,onBlur:e=>Yo(`width`,e.currentTarget.value),onChange:e=>ii(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ri.width??String(m?.pickerWindowWidth??b().pickerWindowWidth)}),(0,w.jsx)(H,{children:`×`}),(0,w.jsx)(pi,{inputMode:`numeric`,onBlur:e=>Yo(`height`,e.currentTarget.value),onChange:e=>ii(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ri.height??String(m?.pickerWindowHeight??b().pickerWindowHeight)})]})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`windows_properties`)}),(0,w.jsx)(B,{children:u(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.systemPropertiesSheet??b().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`web_server_port`)}),(0,w.jsx)(B,{children:u(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(nn,{disabled:!m,onChange:e=>void Zo(e),options:[{value:`random`,label:u(`random`)},{value:`custom`,label:u(`custom_port`)}],value:m?.sharePortMode??b().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`custom_port`)}),(0,w.jsx)(B,{children:u(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(pi,{inputMode:`numeric`,onBlur:e=>void Xo(e.currentTarget.value),onChange:e=>fa(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:da??(m?.sharePort?String(m.sharePort):``)})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`link_paths`)}),(0,w.jsx)(B,{children:u(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(nn,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:u(`relative`)},{value:`absolute`,label:u(`absolute`)}],value:m?.linkPathMode??b().linkPathMode,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`open_yafm_links`)}),(0,w.jsx)(B,{children:u(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Ie.registered&&!Ie.pathMatches&&(0,w.jsx)(V,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Ie.registeredPath??`?`})}),tt&&(0,w.jsx)(V,{children:tt})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(fi,{$on:qa,children:u(qa?`active`:`off`)}),(0,w.jsx)(U,{$on:qa,disabled:Ze,onClick:()=>void Io(),title:u(qa?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`use_as_the_default_file_manager`)}),(0,w.jsx)(B,{children:u(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Xt?.registered&&!Xt.pathMatches&&(0,w.jsx)(V,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Xt.registeredPath??`?`})}),T&&(0,w.jsx)(V,{children:T})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(fi,{$on:Ka,children:u(Ka?`active`:`off`)}),(0,w.jsx)(U,{$on:Ka,disabled:!m||sn,onClick:()=>void Ro(),title:u(Ka?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`open_archives_with_this_app`)}),(0,w.jsx)(B,{children:u(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,w.jsx)(B,{children:u(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),Kt?.registered&&!Kt.pathMatches&&(0,w.jsx)(V,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Kt.registeredPath??`?`})}),on&&(0,w.jsx)(V,{children:on})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(fi,{$on:Wa,children:u(Wa?`active`:`off`)}),(0,w.jsxs)(K,{disabled:!m||$t||Wa,onClick:()=>void zo(),type:`button`,children:[(0,w.jsx)(ie,{size:13}),u(`register`)]}),e?.platform===`windows`&&(0,w.jsxs)(K,{onClick:()=>void Pe(`ms-settings:defaultapps`),type:`button`,children:[(0,w.jsx)(fe,{size:13}),u(`default_apps`)]}),(0,w.jsxs)(ui,{disabled:!m||$t||!Ga,onClick:()=>void Bo(),type:`button`,children:[(0,w.jsx)(p,{size:13}),u(`unregister`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`reopen_the_tabs_that_were_open`)}),(0,w.jsx)(B,{children:u(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,w.jsx)(U,{$on:m?.restoreTabs??b().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:(0,w.jsx)(W,{})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`share-access`),children:[(0,w.jsx)(A,{note:`share_access_note`,title:`share_access`,onReset:()=>q({id:`share-access`,label:`share_access`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`share_access_require_approval`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`share_access_note`)})]}),(0,w.jsx)(U,{$on:m?.shareAccessEnabled??b().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??b().shareAccessEnabled)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(I,{children:(0,w.jsx)(R,{children:u(`share_access_approval_minutes`)})}),(0,w.jsx)(L,{children:(0,w.jsx)(oi,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??b().shareApprovalMinutes})})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(I,{children:(0,w.jsx)(R,{children:u(`share_access_denial_seconds`)})}),(0,w.jsx)(L,{children:(0,w.jsx)(oi,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??b().shareDenialSeconds})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(z,{children:(0,w.jsx)(R,{children:u(`password`)})}),(0,w.jsx)(B,{children:u(`share_access_password_note`)}),ha&&(0,w.jsx)(B,{children:u(`share_access_password_is_set`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(si,{autoComplete:`new-password`,onChange:e=>ma(e.target.value),placeholder:u(`password`),type:`password`,value:pa}),(0,w.jsxs)(K,{disabled:pa.length===0,onClick:()=>void Qo(),type:`button`,children:[(0,w.jsx)(a,{size:13}),u(`save`)]}),ha&&(0,w.jsxs)(ui,{onClick:()=>void $o(),type:`button`,children:[(0,w.jsx)(p,{size:13}),u(`clear`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`share_access_https`)}),(0,w.jsx)(B,{children:u(`share_access_https_note`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(fi,{$on:m?.shareHttps??b().shareHttps,children:m?.shareHttps?u(`active`):u(`off`)}),(0,w.jsx)(U,{$on:m?.shareHttps??b().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??b().shareHttps)}),title:m?.shareHttps?u(`share_access_https_off`):u(`share_access_https_on`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`share_access_certificate`)}),(0,w.jsx)(B,{children:_a?`${_a.subject} · ${u(`share_access_expires`)}: ${new Date(_a.expiresAt).toLocaleString()}`:u(`share_access_certificate_self_signed`)}),_a&&(0,w.jsx)(B,{children:_a.selfSigned?u(`share_access_certificate_self_signed`):u(`share_access_certificate_imported`)}),Ca&&(0,w.jsx)(V,{children:Ca})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(_,{onClick:()=>void es(),type:`button`,children:u(`share_access_import_certificate`)}),(0,w.jsx)(_,{onClick:()=>void ns(),type:`button`,children:u(`share_access_reset_certificate`)})]})]}),ya&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`password`)}),(0,w.jsx)(B,{children:ya})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(si,{autoComplete:`off`,onChange:e=>Sa(e.target.value),placeholder:u(`password`),type:`password`,value:xa}),(0,w.jsx)(_,{onClick:()=>void ts(),type:`button`,children:u(`ok`)}),(0,w.jsx)(_,{onClick:()=>ba(null),type:`button`,children:u(`cancel`)})]})]}),(0,w.jsx)(F,{children:(0,w.jsxs)(I,{children:[(0,w.jsx)(z,{children:(0,w.jsx)(R,{children:u(`devices`)})}),(0,w.jsx)(B,{children:u(`share_access_devices_note`)})]})}),(0,w.jsx)(nr,{approvalMinutes:m?.shareApprovalMinutes??b().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??b().shareDenialSeconds})]})]}),(0,w.jsxs)(j,{ref:Q(`startup`),children:[(0,w.jsx)(A,{note:ja?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>q({id:`startup`,label:`startup`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`start_with_the_computer`)}),(0,w.jsx)(B,{children:u(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),Da&&(0,w.jsx)(V,{children:Da}),Ta&&!Ta.supported&&(0,w.jsx)(V,{children:u(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(nn,{disabled:!m||ka||Ta!==null&&!Ta.supported,onChange:e=>void rs(e),options:[{value:`none`,label:u(`none`)},{value:`shortcut`,label:u(`shortcut`)},{value:`task`,label:u(`scheduled_task`)}],value:Ta?.mode??m?.startupMode??b().startupMode,width:170})})]}),ja&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`start_hidden_in_the_tray`)}),(0,w.jsx)(B,{children:u(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.startHidden??b().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:(0,w.jsx)(W,{})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`fonts`),children:[(0,w.jsx)(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>q({id:`fonts`,label:`fonts`})}),(0,w.jsxs)(M,{children:[Ct.map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(e.label)}),(0,w.jsx)(B,{children:u(`falls_back_to_font_until_another_family_is_chosen`,{font:u(e.fallback)})})]}),(0,w.jsx)(L,{children:(0,w.jsx)(kn,{defaultLabel:u(e.fallback),disabled:!m,fonts:la,onChange:t=>void ss(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`reset`)}),(0,w.jsx)(B,{children:u(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,w.jsx)(d,{size:13}),u(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`time`),children:[(0,w.jsx)(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>q({id:`time`,label:`time_format`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(hr,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsx)(R,{children:u(`format`)}),(0,w.jsx)(B,{children:u(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,w.jsx)(Li,{children:Jn.map(e=>(0,w.jsx)(Ri,{$active:(m?.timeFormat??b().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:u(e.label)},e.id))}),(m?.timeFormat??b().timeFormat)===`custom`&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(zi,{"aria-label":u(`pattern`),onBlur:yo,onChange:e=>ni(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),yo()):e.key===`Escape`&&ni(null)},spellCheck:!1,value:ti??m?.timeFormatPattern??b().timeFormatPattern}),(0,w.jsx)(B,{children:u(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,w.jsxs)(Bi,{children:[(0,w.jsx)(`span`,{children:u(`preview`)}),(0,w.jsx)(`code`,{children:Je(Yn,m?.timeFormat,ti??m?.timeFormatPattern)})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`relative_times`)}),(0,w.jsx)(B,{children:u(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(fi,{$on:m?.relativeTime??b().relativeTime,children:m?.relativeTime??b().relativeTime?u(`active`):u(`off`)}),(0,w.jsx)(U,{$on:m?.relativeTime??b().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??b().relativeTime)}),title:u(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`switch_to_the_full_time_after`)}),(0,w.jsx)(B,{children:u(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(wn,{disabled:!(m?.relativeTime??b().relativeTime),minutes:m?.relativeTimeWindowMinutes??b().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`updates`),children:[(0,w.jsx)(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:u(`current_version`)}),(0,w.jsx)(H,{children:e?`v${e.version}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:u(`latest_version`)}),(0,w.jsx)(H,{children:P?`v${P.latest}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:P?P.available?u(`version_version_is_available`,{version:P.latest}):u(`you_are_on_the_latest_version`):u(`not_checked_yet`)}),(0,w.jsx)(B,{children:P?.available?u(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):u(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,w.jsxs)(L,{children:[P?.available&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(K,{onClick:()=>void Ce(),type:`button`,children:[(0,w.jsx)(be,{size:13}),u(`open_release_page`)]}),Z&&(0,w.jsxs)(K,{disabled:G!==null,onClick:()=>void wo(),type:`button`,children:[(0,w.jsx)(oe,{size:13}),u(`download_and_install`)]})]}),(0,w.jsxs)(K,{disabled:hi||G!==null,onClick:()=>void Co(),type:`button`,children:[(0,w.jsx)(d,{size:13}),u(hi?`checking`:`check_for_updates`)]}),(0,w.jsxs)(K,{onClick:()=>void me(),type:`button`,children:[(0,w.jsx)(De,{size:13}),u(`open_log_folder`)]}),(0,w.jsxs)(K,{onClick:()=>void yt(),type:`button`,children:[(0,w.jsx)(De,{size:13}),u(`open_crash_dumps`)]})]})]}),_i&&(0,w.jsx)(F,{children:(0,w.jsx)(V,{children:_i})})]})]}),(0,w.jsxs)(j,{ref:Q(`colors`),children:[(0,w.jsx)(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>q({id:`colors`,label:`colors`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(hr,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsx)(R,{children:u(`theme`)}),(0,w.jsx)(B,{children:u(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,w.jsx)(Li,{children:qn.map(e=>(0,w.jsx)(Ri,{$active:(m?.themeMode??b().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:u(e.label)},e.id))})]}),(0,w.jsxs)(hr,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsx)(R,{children:u(`presets`)}),(0,w.jsx)(B,{children:u(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,w.jsxs)(_r,{children:[hn.map(e=>(0,w.jsxs)(vr,{$on:bo.toLowerCase()===e.accent&&xo.toLowerCase()===e.secondary,onClick:()=>So(e.accent,e.secondary),title:`${u(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(yr,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(br,{}),(0,w.jsx)(xr,{}),(0,w.jsx)(Sr,{style:{background:e.accent}}),(0,w.jsx)(Cr,{style:{background:e.secondary}}),(0,w.jsx)(wr,{})]}),(0,w.jsx)(Tr,{children:u(e.name)})]},e.name)),Ba.map((e,t)=>(0,w.jsxs)(Er,{children:[(0,w.jsxs)(vr,{$on:bo.toLowerCase()===e.accent.toLowerCase()&&xo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>So(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(yr,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(br,{}),(0,w.jsx)(xr,{}),(0,w.jsx)(Sr,{style:{background:e.accent}}),(0,w.jsx)(Cr,{style:{background:e.secondary}}),(0,w.jsx)(wr,{})]}),(0,w.jsx)(Tr,{children:e.name})]}),(0,w.jsx)(Dr,{onClick:()=>void ko(t),title:u(`remove_preset`),type:`button`,children:(0,w.jsx)(p,{size:9})})]},`${e.name}-${t}`)),N?(0,w.jsxs)(kr,{children:[(0,w.jsxs)(yr,{$accent:N.accent,$secondary:N.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,w.jsx)(br,{}),(0,w.jsx)(xr,{}),(0,w.jsx)(Sr,{style:{background:N.accent}}),(0,w.jsx)(Cr,{style:{background:N.secondary}}),(0,w.jsx)(wr,{})]}),(0,w.jsx)(Ar,{autoFocus:!0,maxLength:24,onChange:e=>ai({...N,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Oo()):e.key===`Escape`&&(e.preventDefault(),ai(null))},placeholder:u(`preset_name`),spellCheck:!1,value:N.name}),(0,w.jsxs)(_,{onClick:()=>void Oo(),type:`button`,children:[(0,w.jsx)(a,{size:13}),u(`save`)]}),(0,w.jsxs)(_,{onClick:()=>ai(null),type:`button`,children:[(0,w.jsx)(p,{size:13}),u(`cancel`)]})]}):(0,w.jsxs)(Or,{disabled:!m,onClick:()=>ai({name:``,accent:bo,secondary:xo}),title:u(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,w.jsx)(g,{size:12}),u(`add_preset`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`accent_color`)}),(0,w.jsx)(B,{children:u(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(dn,{ariaLabel:u(`accent_color`),disabled:!m,variant:`well`,value:bo,onChange:e=>void $({accentColor:e})}),(0,w.jsx)(di,{children:bo.toUpperCase()})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`secondary_color`)}),(0,w.jsx)(B,{children:u(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(dn,{ariaLabel:u(`secondary_color`),disabled:!m,variant:`well`,value:xo,onChange:e=>void $({secondaryColor:e})}),(0,w.jsx)(di,{children:xo.toUpperCase()})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`reset_colors`)}),(0,w.jsx)(B,{children:u(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(_,{disabled:!m,onClick:()=>{un(bo),un(xo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,w.jsx)(d,{size:13}),u(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`background`),children:[(0,w.jsx)(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>q({id:`background`,label:`background`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(hr,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsx)(R,{children:u(`wallpaper`)}),(0,w.jsx)(B,{children:u(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,w.jsx)(Ti,{children:(0,w.jsx)(Ei,{$active:!m?.backgroundSource,onClick:()=>no(null),title:u(`none`),type:`button`,children:(0,w.jsx)(Ai,{children:u(`none`)})})}),(0,w.jsxs)(Si,{children:[gn.map(e=>(0,w.jsxs)(Ci,{children:[(0,w.jsx)(wi,{children:u(e.name)}),(0,w.jsx)(Ti,{children:e.variants.map(t=>(0,w.jsx)(Ei,{$active:m?.backgroundSource===t.id,onClick:()=>no(t.id),title:`${u(e.name)} · ${u(t.preset)}`,type:`button`,children:(0,w.jsx)(`img`,{alt:``,src:pe===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,w.jsxs)(Ci,{children:[(0,w.jsx)(wi,{children:u(`motion`)}),(0,w.jsx)(Ti,{children:mn.map(e=>(0,w.jsxs)(Ei,{$active:m?.backgroundSource===e.id,onClick:()=>no(e.id),title:u(e.name),type:`button`,children:[(0,w.jsx)(`img`,{alt:``,src:e.poster}),(0,w.jsx)(Oi,{children:(0,w.jsx)(ke,{size:11})})]},e.id))})]}),(0,w.jsxs)(Ci,{children:[(0,w.jsx)(wi,{children:u(`custom`)}),(0,w.jsxs)(Ti,{children:[(m?.backgroundCustom??[]).map(e=>(0,w.jsx)(sr,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>so(e),onSelect:()=>no(Le(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,w.jsxs)(ki,{onClick:()=>void ao(We),type:`button`,children:[(0,w.jsx)(g,{size:12}),u(`image_2`)]}),(0,w.jsxs)(ki,{onClick:()=>void ao([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,w.jsx)(g,{size:12}),u(`video`)]})]})]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`image_or_video_url`)}),(0,w.jsx)(B,{children:u(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(pi,{onChange:e=>Pa(e.target.value),onKeyDown:e=>{e.key===`Enter`&&oo()},placeholder:`https://…`,value:Na}),(0,w.jsxs)(_,{disabled:!Le(Na),onClick:()=>void oo(),type:`button`,children:[(0,w.jsx)(g,{size:13}),u(`add`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:u(`blur`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(xi,{$fill:cn(m?.backgroundBlur??b().backgroundBlur,0,40),max:40,min:0,onChange:e=>ro({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??b().backgroundBlur}),(0,w.jsxs)(H,{children:[m?.backgroundBlur??b().backgroundBlur,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:u(`saturation`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(xi,{$fill:cn(m?.backgroundSaturation??b().backgroundSaturation,0,200),max:200,min:0,onChange:e=>ro({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??b().backgroundSaturation}),(0,w.jsxs)(H,{children:[m?.backgroundSaturation??b().backgroundSaturation,`%`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:u(`brightness`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(xi,{$fill:cn(m?.backgroundBrightness??b().backgroundBrightness,40,150),max:150,min:40,onChange:e=>ro({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??b().backgroundBrightness}),(0,w.jsxs)(H,{children:[m?.backgroundBrightness??b().backgroundBrightness,`%`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`reset_the_look`)}),(0,w.jsx)(B,{children:u(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(_,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!$a(m.backgroundSource),onClick:io,type:`button`,children:[(0,w.jsx)(d,{size:13}),u(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`safety`),children:[(0,w.jsx)(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>q({id:`safety`,label:`safety`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(hr,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsx)(R,{children:u(`protected_folders`)}),(0,w.jsx)(B,{children:u(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,w.jsx)(ji,{children:(m?.protectedPaths??[]).map(e=>(0,w.jsxs)(Mi,{children:[(0,w.jsx)(Ni,{"aria-label":u(`protected_path`),onBlur:uo,onChange:t=>Zn({from:e,value:t.target.value}),onFocus:()=>Zn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),uo()):e.key===`Escape`&&Zn(null)},spellCheck:!1,value:(Un?.from===e?Un.value:e)??``}),(0,w.jsx)(ue,{onClick:()=>fo(e),title:u(`remove`),type:`button`,children:(0,w.jsx)(p,{size:10})})]},e))}),(0,w.jsxs)(Fi,{children:[(0,w.jsx)(Ii,{"aria-label":u(`new_protected_rule`),onChange:e=>pr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),lo())},placeholder:`*.log`,spellCheck:!1,value:fr}),(0,w.jsxs)(_,{onClick:lo,type:`button`,children:[(0,w.jsx)(g,{size:13}),u(`add_the_rule`)]})]}),(0,w.jsxs)(Pi,{children:[(0,w.jsxs)(_,{onClick:()=>void po(),type:`button`,children:[(0,w.jsx)(d,{size:13}),u(`restore_defaults`)]}),(0,w.jsxs)(_,{onClick:()=>void co(),type:`button`,children:[(0,w.jsx)(De,{size:13}),u(`add_folder_2`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`confirmation_delay`)}),(0,w.jsx)(B,{children:u(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(xi,{$fill:cn(m?.deleteDelaySeconds??b().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??b().deleteDelaySeconds}),(0,w.jsxs)(H,{children:[m?.deleteDelaySeconds??b().deleteDelaySeconds,`s`]})]})]})]})]}),(0,w.jsxs)(j,{ref:Q(`tags`),children:[(0,w.jsx)(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(dn,{ariaLabel:u(`color_of_the_new_tag`),value:zn,onChange:Bn}),(0,w.jsx)(pi,{onChange:e=>Rn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Ao())},placeholder:u(`new_tag`),spellCheck:!1,value:Ln})]}),(0,w.jsx)(B,{children:u(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(_,{disabled:D||Ln.trim().length===0,onClick:()=>void Ao(),type:`button`,children:[(0,w.jsx)(g,{size:13}),u(`add`)]})})]}),In&&(0,w.jsx)(F,{children:(0,w.jsx)(V,{children:In})}),jn.length===0&&(0,w.jsx)(F,{children:(0,w.jsx)(B,{children:u(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),jn.map(e=>(0,w.jsx)(F,{children:Nn?.name===e.name?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(dn,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:D,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void jo(e.name,t)}),(0,w.jsx)(li,{autoFocus:!0,disabled:D,onChange:t=>Pn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),No()):e.key===`Escape`&&(e.preventDefault(),Pn(null))},value:Nn.value})]}),(0,w.jsx)(B,{children:u(`press_enter_to_save_escape_to_cancel`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsxs)(_,{disabled:D,onClick:()=>void No(),type:`button`,children:[(0,w.jsx)(a,{size:13}),u(`save`)]}),(0,w.jsxs)(_,{disabled:D,onClick:()=>Pn(null),type:`button`,children:[(0,w.jsx)(p,{size:13}),u(`cancel`)]})]})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(dn,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:D,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void jo(e.name,t)}),(0,w.jsx)(R,{children:e.name})]}),(0,w.jsx)(B,{children:Ue(u,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsxs)(_,{disabled:D,onClick:()=>Pn({name:e.name,value:e.name}),type:`button`,children:[(0,w.jsx)(r,{size:13}),u(`edit`)]}),(0,w.jsxs)(ui,{disabled:D,onClick:()=>void Mo(e.name),type:`button`,children:[(0,w.jsx)(s,{size:13}),u(`remove`)]})]})]})},e.name))]})]}),(0,w.jsxs)(j,{ref:Q(`files-view`),children:[(0,w.jsx)(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>q({id:`files-view`,label:`files_view`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`default_view`)}),(0,w.jsx)(B,{children:u(`the_mode_every_folder_starts_with_auto_list_or_grid_a_folder_can_still_remember_its_own_from_the_title_bar`)}),X.mode===`auto`&&(0,w.jsx)(B,{children:u(`auto_view_note`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(yi,{children:[(0,w.jsx)(bi,{$on:X.mode===`auto`,onClick:()=>void $({defaultView:{...X,mode:`auto`}}),type:`button`,children:u(`auto`)}),(0,w.jsx)(bi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:u(`list`)}),(0,w.jsx)(bi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:u(`grid`)})]})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`show_categories_in_list_view`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`show_categories_in_list_view_note`)})]}),(0,w.jsx)(U,{$on:X.showListCategories??!1,onClick:()=>void $({defaultView:{...X,showListCategories:!(X.showListCategories??!1)}}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`show_categories_in_grid_view`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`show_categories_in_grid_view_note`)})]}),(0,w.jsx)(U,{$on:X.showGridCategories??!0,onClick:()=>void $({defaultView:{...X,showGridCategories:!(X.showGridCategories??!0)}}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`list_icon_size`)}),(0,w.jsx)(B,{children:u(`the_icon_in_the_list_rows`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(xi,{$fill:cn(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,w.jsxs)(H,{children:[X.iconSize,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`grid_size`)}),(0,w.jsx)(B,{children:u(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(xi,{$fill:cn(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,w.jsxs)(H,{children:[X.gridSize,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`selection_checkboxes`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,w.jsx)(U,{$on:m?.showCheckboxes??b().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??b().showCheckboxes)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`open_with_a_single_click`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,w.jsx)(U,{$on:m?.openOnSingleClick??b().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??b().openOnSingleClick)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`open_the_file_tray_while_dragging`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,w.jsx)(U,{$on:m?.trayAutoShow??b().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??b().trayAutoShow)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`confirm_before_deleting`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,w.jsx)(U,{$on:m?.confirmDelete??b().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??b().confirmDelete)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`automatic_rename_suffix`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(nn,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??b().conflictNameStyle,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`default_conflict_handling`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(nn,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:u(`no_action_selected`)},{value:`overwrite`,label:u(`overwrite`)},{value:`rename`,label:u(`rename`)},{value:`skip`,label:u(`skip`)}],value:m?.conflictDefaultAction??b().conflictDefaultAction,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`remember_the_last_conflict_choice`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.conflictRememberChoice??b().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??b().conflictRememberChoice)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`play_audio_in_video_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,w.jsx)(U,{$on:m?.previewVideoAudio??b().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??b().previewVideoAudio)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`autoplay_video_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(U,{$on:m?.previewVideoAutoplay??b().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??b().previewVideoAutoplay)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`autoplay_audio_previews`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(U,{$on:m?.previewAudioAutoplay??b().previewAudioAutoplay,disabled:!m,onClick:()=>void $({previewAudioAutoplay:!(m?.previewAudioAutoplay??b().previewAudioAutoplay)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`preview_panel_under_the_list`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,w.jsx)(U,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsx)(F,{children:(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`columns`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,w.jsx)(F,{children:(0,w.jsxs)(Vi,{children:[Xe.map(e=>(0,w.jsxs)(Hi,{children:[(0,w.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Po(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:u(e.label)})]},e.id)),(0,w.jsxs)(Hi,{children:[(0,w.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Po(`linkTarget`),type:`checkbox`}),(0,w.jsx)(`span`,{children:u(`link_target_after_the_name`)})]})]})}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`extract_nested_archives`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,w.jsx)(U,{$on:m?.extractNestedArchives??b().extractNestedArchives,disabled:!m,onClick:()=>void $({extractNestedArchives:!(m?.extractNestedArchives??b().extractNestedArchives)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`delete_nested_archives`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,w.jsx)(U,{$on:m?.deleteNestedArchives??b().deleteNestedArchives,disabled:!m||!(m?.extractNestedArchives??b().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(m?.deleteNestedArchives??b().deleteNestedArchives)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:u(`free_the_archive_s_space_while_extracting`)}),(0,w.jsx)(S,{})]}),(0,w.jsx)(B,{children:u(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,w.jsx)(U,{$on:m?.extractInPlace??b().extractInPlace,disabled:!m,onClick:()=>void $({extractInPlace:!(m?.extractInPlace??b().extractInPlace)}),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(Qi,{children:[u(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,w.jsx)(S,{}),` `,u(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,w.jsxs)(j,{ref:Q(`context-menu`),children:[(0,w.jsx)(A,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>q({id:`context-menu`,label:`context_menu`})}),(0,w.jsxs)(M,{children:[Nt.map(e=>{let t=Ha.filter(t=>t.scope===e.id);return t.length===0?null:(0,w.jsx)(F,{children:(0,w.jsxs)($i,{children:[(0,w.jsx)(ea,{children:u(e.label)}),(0,w.jsx)(Vi,{children:t.map(e=>(0,w.jsxs)(Hi,{children:[(0,w.jsx)(`input`,{checked:!Va.has(e.id),disabled:!m,onChange:()=>void Fo(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:u(Bt(e,Z))})]},e.id))})]})},e.id)}),(0,w.jsx)(F,{children:(0,w.jsxs)($i,{children:[(0,w.jsx)(ea,{children:u(`preview`)}),(0,w.jsx)(ta,{children:Ua.map(e=>(0,w.jsxs)(na,{children:[(0,w.jsx)(ra,{children:e.icon}),(0,w.jsx)(ia,{children:u(Bt(e,Z))}),e.submenu&&(0,w.jsx)(l,{size:12})]},e.id))})]})})]})]}),(0,w.jsxs)(j,{ref:Q(`shortcuts`),children:[(0,w.jsx)(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>q({id:`shortcuts`,label:`shortcuts`})}),(0,w.jsxs)(M,{children:[Gn.map(({id:e,label:t,note:n})=>{let r=Uo(e),i=E?.action===e,a=Go(e);return(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(t)}),(0,w.jsx)(B,{children:u(n)}),a.length>0&&(0,w.jsx)(Yi,{children:u(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(Ui,{children:[r.map((t,n)=>(0,w.jsxs)(Wi,{$conflict:(Wo.get(t)?.length??0)>1,$listening:i&&E.index===n,children:[(0,w.jsx)(Gi,{onClick:()=>Tn({action:e,index:n}),title:u(`click_to_record_this_shortcut_again`),type:`button`,children:i&&E.index===n?En.length>0?`${jt(En)} + …`:u(`press_a_key`):jt(t)}),(0,w.jsx)(Ki,{onClick:()=>qo(e,n),title:u(`remove`),type:`button`,children:(0,w.jsx)(p,{size:9})})]},t+`-`+n)),r.length===0&&(0,w.jsx)(qi,{children:u(`none`)}),(0,w.jsx)(Ji,{$listening:i&&E.index<0,onClick:()=>Tn({action:e,index:-1}),title:u(`add`),type:`button`,children:i&&E.index<0?En.length>0?`${jt(En)} + …`:u(`press_a_key`):(0,w.jsx)(g,{size:11})})]})})]},e)}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`reset`)}),(0,w.jsx)(B,{children:u(`back_to_the_default_combination_for_every_action`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void $({shortcuts:Lt(Rt()),globalHotkey:null}),type:`button`,children:[(0,w.jsx)(d,{size:13}),u(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`memory`),children:[(0,w.jsx)(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(Zr,{children:[(0,w.jsxs)(Qr,{children:[(0,w.jsx)(R,{children:u(`process_memory`)}),(0,w.jsx)(H,{children:v?`${Be(v.private)} · ${Lr(v.private,v.available)}`:`—`})]}),(0,w.jsx)(tn,{duration:220,floor:2,height:6,radius:3,ratio:v?v.private/Math.max(v.available,1):0,tone:Ye(v?v.private/Math.max(v.available,1):0)}),(0,w.jsx)(B,{children:v?u(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:Be(v.available),resident:Be(v.workingSet)}):u(`reading_the_current_usage`)})]}),(0,w.jsxs)(Zr,{children:[(0,w.jsxs)(Qr,{children:[(0,w.jsx)(R,{children:u(`managed_heap`)}),(0,w.jsx)(H,{children:v?`${Be(v.managed)} · ${Lr(v.managed,v.private)}`:`—`})]}),(0,w.jsx)(tn,{duration:220,floor:2,height:6,radius:3,ratio:v?v.managed/Math.max(v.private,1):0,tone:`var(--accent-secondary)`}),(0,w.jsx)(B,{children:u(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,w.jsxs)(Zr,{children:[(0,w.jsxs)(Qr,{children:[(0,w.jsx)(R,{children:u(`native_and_runtime`)}),(0,w.jsx)(H,{children:v?`${Be(Math.max(0,v.private-v.managed))} · ${Lr(Math.max(0,v.private-v.managed),v.private)}`:`—`})]}),(0,w.jsx)(tn,{duration:220,floor:2,height:6,radius:3,ratio:v?Math.max(0,v.private-v.managed)/Math.max(v.private,1):0,tone:`var(--accent-primary)`}),(0,w.jsx)(B,{children:u(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`free_memory`)}),(0,w.jsx)(B,{children:u(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void gt().then(Ne),type:`button`,children:[(0,w.jsx)(re,{size:13}),u(`trim_now`)]})})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`release_webview_memory`)}),(0,w.jsx)(B,{children:u(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{disabled:Fe,onClick:()=>{y(!0),vt().finally(()=>y(!1))},type:`button`,children:[(0,w.jsx)(re,{size:13}),u(`release_now`)]})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`reduce_usage_in_background`)}),(0,w.jsx)(B,{children:u(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.reduceUsageInBackground??b().reduceUsageInBackground,disabled:!m,onClick:()=>void $({reduceUsageInBackground:!(m?.reduceUsageInBackground??b().reduceUsageInBackground)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`automatic_trim`)}),(0,w.jsx)(B,{children:u(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.memoryAutoTrim??b().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??b().memoryAutoTrim)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`heap_threshold_mb`)}),(0,w.jsx)(B,{children:u(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(oi,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??b().memoryTrimThresholdMb})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`check_every_seconds`)}),(0,w.jsx)(B,{children:u(`seconds_between_background_memory_checks`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(oi,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??b().memoryTrimIntervalSeconds})})]}),ja&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`trim_when_hidden_to_the_tray`)}),(0,w.jsx)(B,{children:u(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.memoryTrimOnTray??b().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??b().memoryTrimOnTray)}),type:`button`,children:(0,w.jsx)(W,{})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`overview`),children:[(0,w.jsx)(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>q({id:`overview`,label:`overview`})}),(0,w.jsx)(M,{children:(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`recent_items`)}),(0,w.jsx)(B,{children:u(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(pi,{max:50,min:0,onChange:e=>void Jo(Number(e.target.value)),type:`number`,value:m?.recentLimit??b().recentLimit})})]})})]}),(0,w.jsxs)(j,{ref:Q(`gallery`),children:[(0,w.jsx)(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>q({id:`gallery`,label:`gallery`})}),(0,w.jsxs)(M,{children:[(m?.galleryRoots??[]).map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:Ve(e)}),(0,w.jsx)(B,{children:e})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Xi,{onClick:()=>void is((m?.galleryRoots??[]).filter(t=>t!==e)),title:u(`stop_scanning_this_folder`),type:`button`,children:(0,w.jsx)(p,{size:12})})})]},e)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`scan_folders`)}),(0,w.jsx)(B,{children:(m?.galleryRoots??[]).length===0?u(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):u(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void as(),type:`button`,children:[(0,w.jsx)(De,{size:13}),u(`choose_folder`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`icons`),children:[(0,w.jsx)(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>q({id:`icons`,label:`icons`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`use_system_file_icons`)}),(0,w.jsx)(B,{children:u(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,w.jsx)(U,{$on:m?.systemIcons??b().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:(0,w.jsx)(W,{})})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`use_custom_folder_icons`)}),(0,w.jsx)(B,{children:u(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,w.jsx)(U,{$on:m?.customFolderIcons??b().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:(0,w.jsx)(W,{})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`extension-icons`),children:[(0,w.jsx)(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>q({id:`extension-icons`,label:`icons_by_extension`})}),(0,w.jsxs)(M,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:e}),(0,w.jsx)(B,{children:ar(u,t)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(or,{source:t}),(0,w.jsx)(Xi,{onClick:()=>void Vo(e,null),title:u(`remove_this_rule`),type:`button`,children:(0,w.jsx)(p,{size:12})})]})]},e)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`add_a_rule`)}),(0,w.jsx)(B,{children:u(`extension_and_the_icon_to_draw_for_it`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(pi,{onChange:e=>ve(e.target.value),placeholder:`.psd`,spellCheck:!1,value:ge}),(0,w.jsxs)(vi,{children:[(0,w.jsx)(Xi,{onClick:()=>je(e=>!e),title:u(`choose_the_icon`),type:`button`,children:(0,w.jsx)(or,{source:Se})}),Te&&(0,w.jsx)(ln,{allowDefault:!1,onClose:()=>je(!1),onPick:e=>{we(e??`file`),je(!1)},value:Se})]}),(0,w.jsx)(Xi,{onClick:()=>void os(),title:u(`add_the_rule`),type:`button`,children:(0,w.jsx)(g,{size:13})})]})]})]})]}),(0,w.jsxs)(j,{ref:Q(`folder-index`),children:[(0,w.jsx)(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>q({id:`folder-index`,label:`folder_index`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,w.jsx)(B,{children:u(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,w.jsx)(U,{$on:m?.writeDirectoryIndex??b().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`folder_size_lifetime`)}),(0,w.jsx)(B,{children:u(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(pi,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??b().directoryIndexSizeDays})})]}),(0,w.jsxs)(hr,{children:[(0,w.jsxs)(gr,{children:[(0,w.jsx)(R,{children:u(`directory_index_blacklist`)}),(0,w.jsx)(B,{children:u(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,w.jsx)(ji,{children:(m?.directoryIndexBlacklist??[]).map(e=>(0,w.jsxs)(Mi,{children:[(0,w.jsx)(Ni,{"aria-label":u(`directory_index_blacklist_rule`),onBlur:mo,onChange:t=>lr({from:e,value:t.target.value}),onFocus:()=>lr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),mo()):e.key===`Escape`&&lr(null)},spellCheck:!1,value:(tr?.from===e?tr.value:e)??``}),(0,w.jsx)(ue,{onClick:()=>_o(e),title:u(`remove`),type:`button`,children:(0,w.jsx)(p,{size:10})})]},e))}),(0,w.jsxs)(Fi,{children:[(0,w.jsx)(Ii,{"aria-label":u(`directory_index_blacklist_rule`),onChange:e=>ei(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ho())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:$r}),(0,w.jsxs)(_,{onClick:ho,type:`button`,children:[(0,w.jsx)(g,{size:13}),u(`add_the_rule`)]})]}),(0,w.jsxs)(Pi,{children:[(0,w.jsxs)(_,{onClick:vo,type:`button`,children:[(0,w.jsx)(d,{size:13}),u(`restore_defaults`)]}),(0,w.jsxs)(_,{onClick:()=>void go(),type:`button`,children:[(0,w.jsx)(De,{size:13}),u(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??b().writeDirectoryIndex)&&(0,w.jsx)(en,{lineHeight:1.6,padding:`9px 11px`,size:11,children:ir(u,e?.platform)})]}),(0,w.jsxs)(j,{ref:Q(`files`),children:[(0,w.jsx)(A,{note:`what_the_listings_include`,title:`files`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`show_hidden_files`)}),(0,w.jsxs)(B,{children:[u(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),f?.overridden&&(0,w.jsx)(ci,{disabled:ae,onClick:()=>void Lo(null),type:`button`,children:u(`follow_system`)})]})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(fi,{$on:f?.showHidden??!1,children:f?.overridden?rr(u,f.showHidden):u(`follow_system`)}),(0,w.jsx)(U,{$on:f?.showHidden??!1,disabled:!f||ae,onClick:()=>void Lo(!(f?.showHidden??!1)),title:u(`show_hidden_files`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:u(`treat_dotfiles_as_hidden`)}),(0,w.jsx)(B,{children:u(`hide_files_and_folders_whose_names_start_with_a_dot`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:m?.hideDotfiles??b().hideDotfiles,disabled:!m,onClick:()=>void $({hideDotfiles:!(m?.hideDotfiles??b().hideDotfiles)}),title:u(`treat_dotfiles_as_hidden`),type:`button`,children:(0,w.jsx)(W,{})})})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:u(`protected_operating_system_files`)}),(0,w.jsx)(H,{children:rr(u,f?.showSystem)})]})]}),Z&&(0,w.jsx)(Qi,{children:u(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,w.jsxs)(jr,{onClick:()=>An(!0),type:`button`,children:[(0,w.jsx)(be,{size:13}),u(`open_source_attribution`)]})]}),(0,w.jsxs)(Mr,{"aria-label":u(`settings_sections`),onWheel:Za,ref:La,children:[(0,w.jsx)(Nr,{children:u(`sections`)}),(0,w.jsx)(Pr,{children:k.map(({id:e,label:t})=>(0,w.jsxs)(Fr,{$active:sa===e,"data-section":e,onClick:()=>Ya(e),type:`button`,children:[(0,w.jsx)(mr,{children:$n[t]}),(0,w.jsx)(`span`,{children:u(t)})]},e))}),(0,w.jsx)(Ir,{children:u(`changes_are_saved_as_you_make_them`)})]}),On&&(0,w.jsx)(C.Suspense,{fallback:null,children:(0,w.jsx)(Vn,{onClose:()=>An(!1)})}),aa&&(0,w.jsx)(pt,{confirmLabel:u(`restore_defaults`),message:u(`restore_section_to_its_defaults`,{section:u(aa.label)}),onCancel:()=>q(null),onConfirm:()=>{let e=aa;q(null),Qa(e.id)},open:!0,title:u(`restore_defaults`)}),G&&(0,_n.createPortal)((0,w.jsx)(Br,{children:(0,w.jsxs)(Vr,{"aria-modal":`true`,role:`dialog`,children:[(0,w.jsxs)(Hr,{children:[(0,w.jsx)(`h2`,{children:u(`software_update`)}),(0,w.jsx)(`p`,{children:P?.latest?u(`version_version`,{version:P.latest}):u(`preparing_the_update`)})]}),(0,w.jsx)(Ur,{children:u(`changelog`)}),G.changelog?(0,w.jsx)(Wr,{onClick:Kr,children:(0,w.jsx)(se,{source:G.changelog})}):(0,w.jsx)(Gr,{children:G.phase===`changelog`?u(`loading_the_changelog`):u(`the_changelog_could_not_be_loaded`)}),(0,w.jsxs)(qr,{children:[(0,w.jsx)(`span`,{children:Rr(G,u)}),(0,w.jsx)(`span`,{children:zr(G)})]}),(0,w.jsx)(Jr,{children:(0,w.jsx)(Yr,{$percent:Math.max(0,Math.min(100,G.percent))})}),G.error&&(0,w.jsx)(V,{children:G.error}),(0,w.jsxs)(Xr,{children:[(G.phase===`changelog`||G.phase===`downloading`)&&(0,w.jsxs)(K,{onClick:()=>void Eo(),type:`button`,children:[(0,w.jsx)(p,{size:13}),u(`cancel`)]}),G.phase===`ready`&&(0,w.jsxs)(K,{onClick:()=>void Do(),type:`button`,children:[(0,w.jsx)(t,{size:13}),u(`install_update`)]}),G.phase===`installing`&&(0,w.jsxs)(K,{disabled:!0,type:`button`,children:[(0,w.jsx)(d,{size:13}),u(`installing`)]}),(G.phase===`ready`||G.phase===`error`||G.phase===`cancelled`||G.phase===`installing`)&&(0,w.jsxs)(K,{onClick:()=>Zi(null),type:`button`,children:[(0,w.jsx)(p,{size:13}),u(`close`)]})]})]})}),document.body)]}):null}function nr({approvalMinutes:e,denialSeconds:t}){let n=_e(),[r,i]=(0,C.useState)([]),[a,o]=(0,C.useState)(!1),[c,l]=(0,C.useState)(()=>Date.now());(0,C.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||l(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,C.useEffect)(()=>{let e=()=>void Yt().then(i,()=>i([]));if(e(),h.available)return h.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,C.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=c)&&Yt().then(i,()=>void 0)},[c,r]);let u=e=>{let t=Math.max(0,Math.ceil((e-c)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},ee=async(e,t,n)=>{o(!0);try{i(await Zt(e,t,n))}finally{o(!1)}},te=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await Xt())}finally{o(!1)}}},d=async e=>{o(!0);try{i(await Kt(e))}finally{o(!1)}},f=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ne=r.filter(e=>e.state===`allowed`||e.state===`denied`),re=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,w.jsxs)($r,{children:[ne.length>0&&(0,w.jsxs)(ti,{children:[(0,w.jsxs)(P,{children:[n(`devices`),` · `,ne.length]}),(0,w.jsx)(ii,{disabled:a,onClick:()=>void te(),title:n(`share_access_clear_devices`),type:`button`,children:(0,w.jsx)(s,{size:13})})]}),ne.length===0&&(0,w.jsx)(ei,{children:n(`share_access_no_devices`)}),ne.map(r=>(0,w.jsxs)(ni,{children:[(0,w.jsxs)(N,{children:[(0,w.jsx)(ai,{children:r.name||r.address||r.id}),(0,w.jsxs)(P,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,w.jsxs)(P,{title:re(r),children:[f(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:u(r.expiresAt)})]})]}),(0,w.jsxs)(ri,{children:[(0,w.jsx)(nn,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);ee(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,w.jsx)(ii,{disabled:a,onClick:()=>void d(r.id),title:n(`remove`),type:`button`,children:(0,w.jsx)(s,{size:13})})]})]},r.id))]})}function rr(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function ir(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function ar(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function or({source:e}){let t=tt(e.startsWith(`file:`)?e.slice(5):null);return(0,w.jsx)(Zi,{children:t?(0,w.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,w.jsx)(zt,{name:e,size:16})})}function sr({path:e,active:t,onSelect:n,onRemove:r}){let i=_e(),a=Le(e),o=et(a?null:e),s=a?e:o,c=ze(e.split(/[?#]/)[0]);return(0,w.jsxs)(Di,{children:[(0,w.jsxs)(Ei,{$active:t,onClick:n,title:e,type:`button`,children:[s&&(c?(0,w.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${s}#t=0.5`}):(0,w.jsx)(`img`,{alt:``,src:s})),c&&(0,w.jsx)(Oi,{children:(0,w.jsx)(ke,{size:11})})]}),(0,w.jsx)(G,{onClick:r,title:i(`remove`),type:`button`,children:(0,w.jsx)(p,{size:9})})]})}function cr({value:e,options:t,onChange:n,disabled:r}){let i=_e(),[o,s]=(0,C.useState)(null),c=(0,C.useRef)(null);return(0,C.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(mi,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,w.jsx)(`span`,{children:lr(i,e)}),(0,w.jsx)(hi,{children:(0,w.jsx)(l,{size:11})})]}),o&&(0,_n.createPortal)((0,w.jsx)(gi,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,w.jsxs)(_i,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),s(null)},role:`option`,type:`button`,children:[(0,w.jsx)(`span`,{children:lr(i,t)}),t===e&&(0,w.jsx)(a,{size:11})]},t))}),document.body)]})}function lr(e,t){return t===Xn?e(`system_default`):Zn[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let i=_e();return(0,w.jsxs)(fr,{children:[(0,w.jsxs)(`h2`,{children:[(0,w.jsx)(mr,{children:$n[e]}),i(e),n&&(0,w.jsx)(S,{})]}),t&&(0,w.jsx)(`p`,{children:i(t)}),r&&(0,w.jsx)(pr,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,w.jsx)(d,{size:12})})]})}var ur=y.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,dr=y.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,j=y.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,fr=y.header`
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
`,pr=y.button`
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
`,mr=y.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,M=y.div`
    display: flex;
    flex-direction: column;
    ${pe}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,hr=y.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,gr=y.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,_r=y.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,vr=y.button`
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
`,yr=y.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,br=y.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,xr=y.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,Sr=y.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,Cr=y.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,wr=y.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,Tr=y.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Er=y.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,Dr=y(ue)`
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
`,Or=y.button`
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
`,kr=y.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Ar=y(x)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,jr=y.button`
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
`,Mr=y.nav`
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
`,Nr=y.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${$t}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Pr=y.div`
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
`,Fr=y.button`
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

    ${({$active:e})=>e&&ae`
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
`,Ir=y.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Lr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Rr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function zr(e){return e.total>0?`${Be(e.downloaded)} / ${Be(e.total)}`:e.downloaded>0?Be(e.downloaded):``}var Br=y.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Vr=y.div`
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
`,Hr=y.div`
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
`,Ur=y.span`
    margin-top: 4px;
    ${$t}
`,Wr=y.div`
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
`,Gr=y.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Kr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),Pe(t.href))}var qr=y.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Jr=y.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Yr=y.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Xr=y.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Zr=y.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Qr=y.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,$r=y.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,ei=y.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,ti=y.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,ni=y.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ri=y.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,ii=y(ue)`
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
`,N=y.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ai=y.span`
    color: var(--text-primary);
    font-size: 12px;
`,P=y.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,oi=y(x)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,si=y(x)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,F=y.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,I=y.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,L=y.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,R=y.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,z=y.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,B=y.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,V=y.span`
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
`,H=y.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ci=y.button`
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
`,li=y(x)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ui=y(_)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,di=y.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,fi=y.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,U=y.button`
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
`,W=y.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,pi=y(x)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,mi=y.button`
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
`,hi=y.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,gi=y.div`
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
`,_i=y.button`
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
`,vi=y.span`
    position: relative;
    display: inline-flex;
`,yi=y.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,bi=y.button`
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
`,xi=y(on)`
    width: 150px;
`,Si=y.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,Ci=y.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,wi=y.span`
    ${$t}
    letter-spacing: 0.1em;
`,Ti=y.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ei=y.button`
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
`,Di=y.div`
    position: relative;
    width: 102px;
    height: 58px;
`,G=y.button`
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
`,Oi=y.span`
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
`,ki=y.button`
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
`,Ai=y.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,ji=y.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Mi=y.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Ni=y.input`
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
`,Pi=y.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Fi=y.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Ii=y(sn)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Li=y.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ri=y.button`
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
`,zi=y(x)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Bi=y.div`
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
`,Vi=y.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Hi=y.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Ui=y.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Wi=y.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Gi=y.button`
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
`,Ki=y.button`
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
`,qi=y.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Ji=y.button`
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
`,Yi=y.span`
    font-size: 10px;
    color: #fbbf24;
`,K=y(_)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Xi=y.button`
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
`,Zi=y.span`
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
`,Qi=y.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,$i=y.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,ea=y.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,ta=y.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${Ne}
`,na=y.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,ra=y.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,ia=y.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{tr as SettingsView};