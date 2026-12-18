const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-RXuNlwBX.js","assets/panel-DHniPmvt.js","assets/buttons-xH7fMa9M.js","assets/dialog-Cn8f14U1.js"])))=>i.map(i=>d[i]);
import{$t as e,Ct as t,D as n,Et as r,F as i,G as a,Gt as o,Ht as s,J as c,Jt as l,Kt as u,L as d,Lt as ee,O as te,Ot as ne,Pt as re,St as ie,T as f,Tt as p,Ut as ae,V as oe,Vt as se,Wt as ce,Xt as le,Y as ue,Yt as de,Z as fe,Zt as pe,_n as me,bt as m,cn as he,ct as ge,fn as h,gn as g,ht as _,it as v,k as _e,ln as ve,lt as ye,mt as be,ot as xe,pt as Se,q as Ce,qt as we,r as Te,s as y,sn as Ee,st as De,t as Oe,ut as ke,v as Ae,vn as je,xn as Me,yt as Ne,zt as Pe}from"./panel-DHniPmvt.js";import{B as Fe,G as Ie,L as Le,S as Re,T as ze,a as Be,d as Ve,g as He,i as Ue,j as We,k as Ge,n as Ke,t as qe,y as Je,z as Ye}from"./theme-g_Z5L8NQ.js";import{Ct as Xe,G as Ze,J as Qe,K as $e,Q as et,R as tt,U as b,W as nt,_t as rt,et as it,g as at,it as ot,o as st,q as ct,tt as lt,wt as ut}from"./files-xvOp7v2F.js";import{_ as dt,c as ft,d as pt,i as mt,l as ht,o as gt,p as _t,r as vt,s as yt,t as bt,u as xt,v as St,y as Ct}from"./fonts-Ce1pRD9y.js";import{A as wt,B as Tt,F as Et,I as Dt,J as Ot,K as kt,M as At,P as jt,V as Mt,W as Nt,X as Pt,Y as Ft,a as It,b as Lt,c as Rt,g as zt,h as Bt,i as Vt,j as Ht,l as Ut,n as Wt,v as Gt,x as Kt}from"./share-BDIwL7Fr.js";import{t as qt}from"./main-Bx54TodG.js";import{n as Jt,r as Yt,s as Xt}from"./viewColumns-BA4lPF6Z.js";import{t as Zt}from"./ConfirmDialog-aTi6f6t5.js";import{t as Qt}from"./textSearch-BlJwp2LO.js";import{a as $t,i as x,n as en,o as tn}from"./inputs-BtFQAFmC.js";import{a as nn,o as S}from"./buttons-xH7fMa9M.js";import{l as rn,n as an,o as on,s as sn}from"./atoms-CS9JKiP_.js";import{t as cn}from"./IconPicker-BNhhYWte.js";import{a as ln,i as un,o as dn,t as fn}from"./TagPicker-J6x-5_gT.js";import{n as pn,o as mn,t as hn}from"./concepts-CWJ2Eqdw.js";import{t as C}from"./GlobalTag-DIKQe8O2.js";var w=Me(je(),1),gn=Ie();async function _n(){return h.available?(await h.request(`app.tags`)).tags:[]}async function vn(e){return!h.available||!e?!1:(await h.request(`app.tags.delete`,{name:e})).ok}async function yn(e,t){return!h.available||!e?[]:(await h.request(`app.tags.create`,{name:e,color:t})).tags}async function bn(e,t){return!h.available||!e?!1:(await h.request(`app.tags.color`,{name:e,color:t})).ok}async function xn(e,t){return!h.available||!e||!t?!1:(await h.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var T=ve(),E=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],Sn=5256e3,D=1;function Cn({minutes:e,disabled:t,onChange:n}){let r=he(),[i,a]=(0,w.useState)(()=>wn(e)),[o,s]=(0,w.useState)(()=>Tn(e,wn(e))),[c,l]=(0,w.useState)(!1);(0,w.useEffect)(()=>{if(c)return;let t=wn(e);a(t),s(Tn(e,t))},[e,c]);let u=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(Sn,Math.max(D,r*e.minutes)))};return(0,T.jsxs)(En,{children:[(0,T.jsx)(Dn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(Sn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),u(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,T.jsx)(Xt,{disabled:t,onChange:e=>{let t=E.find(t=>t.id===e)??E[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),u(t,r)},options:E.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function wn(e){for(let t=E.length-1;t>=0;t--)if(e%E[t].minutes===0)return E[t];return E[0]}function Tn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var En=g.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,Dn=g(x)`
    width: 72px;
    font-size: 12px;
`;function On({value:e,fonts:t,defaultLabel:i,sample:a,disabled:o,onChange:s}){let c=he(),[l,u]=(0,w.useState)(null),[d,ee]=(0,w.useState)(``),te=(0,w.useRef)(null),ne=(0,w.useRef)(null),re=(0,w.useMemo)(()=>{let e=d.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,d]);rn(te,()=>u(null),{enabled:l!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,w.useEffect)(()=>{l&&ne.current?.focus()},[l]);let ie=()=>{if(l){u(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;ee(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;u({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},f=e=>{s(e),u(null)};return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(kn,{"aria-expanded":l!==null,"aria-haspopup":`listbox`,disabled:o,onClick:ie,ref:te,type:`button`,children:[(0,T.jsx)(An,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??i}),(0,T.jsx)(jn,{children:`▾`})]}),l&&(0,gn.createPortal)((0,T.jsxs)(Mn,{"data-font-menu":`true`,role:`listbox`,style:{left:l.left,maxHeight:l.maxHeight,top:l.top,width:l.width},children:[(0,T.jsxs)(Nn,{children:[(0,T.jsx)(r,{size:12}),(0,T.jsx)(O,{onChange:e=>ee(e.target.value),placeholder:c(`filter_fonts`),ref:ne,value:d})]}),(0,T.jsxs)(Pn,{children:[(0,T.jsxs)(Fn,{$active:!e,"aria-selected":!e,onClick:()=>f(null),role:`option`,type:`button`,children:[(0,T.jsxs)(Ln,{children:[i,` `,(0,T.jsx)(zn,{children:c(`default_2`)})]}),!e&&(0,T.jsx)(n,{size:11})]}),re.map(t=>(0,T.jsxs)(Fn,{$active:e===t,"aria-selected":e===t,onClick:()=>f(t),role:`option`,type:`button`,children:[(0,T.jsxs)(In,{children:[(0,T.jsx)(Ln,{children:t}),(0,T.jsx)(Rn,{style:{fontFamily:`"${t}"`},children:a})]}),e===t&&(0,T.jsx)(n,{size:11})]},t)),re.length===0&&(0,T.jsx)(Bn,{children:c(`no_matching_font`)})]})]}),document.body)]})}var kn=g.button`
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
`,An=g.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jn=g.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,Mn=g.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${y}
`,Nn=g.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,O=g.input`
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
`,Pn=g.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,Fn=g.button`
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
`,In=g.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ln=g.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Rn=g.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,zn=g.span`
    color: var(--text-muted);
    font-size: 10px;
`,Bn=g.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Vn=(0,w.lazy)(()=>dn(()=>import(`./AttributionDialog-RXuNlwBX.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3]))),Hn=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),Un=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Wn=`globalHotkey`,Gn=[...Un,{id:Wn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Kn=`en`,qn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Jn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Yn=new Date(2026,10,5,16,8).getTime(),Xn=`system`,Zn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Qn=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),$n={application:(0,T.jsx)(fe,{size:13}),share_access:(0,T.jsx)(ne,{size:13}),startup:(0,T.jsx)(ie,{size:13}),fonts:(0,T.jsx)(ue,{size:13}),time_format:(0,T.jsx)(_e,{size:13}),updates:(0,T.jsx)(p,{size:13}),colors:(0,T.jsx)(_,{size:13}),background:(0,T.jsx)(m,{size:13}),safety:(0,T.jsx)(ye,{size:13}),tags:(0,T.jsx)(re,{size:13}),files_view:(0,T.jsx)(ge,{size:13}),context_menu:(0,T.jsx)(ke,{size:13}),shortcuts:(0,T.jsx)(xe,{size:13}),memory:(0,T.jsx)(d,{size:13}),overview:(0,T.jsx)(Se,{size:13}),gallery:(0,T.jsx)(f,{size:13}),icons:(0,T.jsx)(v,{size:13}),icons_by_extension:(0,T.jsx)(Ce,{size:13}),folder_index:(0,T.jsx)(be,{size:13}),files:(0,T.jsx)(a,{size:13})},er={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function tr({appInfo:r,focusSection:a,onSettingsChanged:d,find:ne,onSearchMatches:re}){let f=he(),[ue,me]=(0,w.useState)([]),[m,ge]=(0,w.useState)(null),[h,g]=(0,w.useState)(!1),[_,v]=(0,w.useState)(null),_e=e(Be(_?.themeMode)),[ve,ye]=(0,w.useState)(``),[xe,Se]=(0,w.useState)(`file`),[Ce,Te]=(0,w.useState)(!1),[y,Oe]=(0,w.useState)(null),[ke,je]=(0,w.useState)(!1),[Me,Ie]=(0,w.useState)(mt),[We,Xe]=(0,w.useState)(!1),[ut,Dt]=(0,w.useState)(null),[Bt,Ut]=(0,w.useState)(null),[Wt,Gt]=(0,w.useState)(null),[$t,x]=(0,w.useState)(!1),[en,rn]=(0,w.useState)(null),[sn,dn]=(0,w.useState)(!1),[E,Sn]=(0,w.useState)(null),[D,wn]=(0,w.useState)(null),[Tn,En]=(0,w.useState)(``),[Dn,kn]=(0,w.useState)(!1),[An,jn]=(0,w.useState)([]),[Mn,Nn]=(0,w.useState)(null),[O,Pn]=(0,w.useState)(!1),[Fn,In]=(0,w.useState)(null),[Ln,Rn]=(0,w.useState)(``),[zn,Bn]=(0,w.useState)(fn),[Un,Zn]=(0,w.useState)(null),[tr,lr]=(0,w.useState)(null),[fr,pr]=(0,w.useState)(``),[$r,ei]=(0,w.useState)(``),[ti,ni]=(0,w.useState)(null),[ri,ii]=(0,w.useState)({}),[N,ai]=(0,w.useState)(null),[P,mi]=(0,w.useState)(null),[hi,gi]=(0,w.useState)(!1),[_i,Di]=(0,w.useState)(null),[G,Zi]=(0,w.useState)(null),[aa,q]=(0,w.useState)(null),oa=(0,w.useRef)(!1),[sa,ca]=(0,w.useState)(k[0].id),[la,ua]=(0,w.useState)([]),[da,fa]=(0,w.useState)(null),[pa,ma]=(0,w.useState)(``),[ha,ga]=(0,w.useState)(!1),[_a,va]=(0,w.useState)(null),[ya,ba]=(0,w.useState)(null),[xa,Sa]=(0,w.useState)(``),[Ca,wa]=(0,w.useState)(null),[Ta,Ea]=(0,w.useState)(null),[Da,Oa]=(0,w.useState)(null),[ka,Aa]=(0,w.useState)(!1),[ja,Ma]=(0,w.useState)(!1),[Na,Pa]=(0,w.useState)(``),Fa=(0,w.useRef)(null),Ia=(0,w.useRef)({}),La=(0,w.useRef)(null),Ra=_!==null,J=(0,w.useRef)(null),Y=(0,w.useRef)(0),za=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=_?.defaultView??st(),Ba=_?.themePresets??[],Z=r?.platform===`windows`,Va=new Set(_?.contextMenuHidden??[]),Ha=Ht(Z),Ua=Ha.filter(e=>e.scope!==`folder`&&!Va.has(e.id)),Wa=Z?Bt?Bt.registered&&Bt.pathMatches:!1:_?.archiveHandler??b().archiveHandler,Ga=Bt?.registered??_?.archiveHandler??b().archiveHandler,Ka=Z?Wt?Wt.registered&&Wt.pathMatches:!1:_?.defaultFileManager??b().defaultFileManager,qa=Z?Me.registered&&Me.pathMatches:_?.linksEnabled??b().linksEnabled;Qt(Fa,ne??null,`section`,re??(()=>void 0),[_]),(0,w.useEffect)(()=>{if(!Ra)return;let e=Fa.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=k[0].id,a=i;for(let{id:e}of k){let t=Ia.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?ca(a):ca(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of k){let t=Ia.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[Ra]);let Q=e=>t=>{Ia.current[e]=t},Ja=()=>{if(Y.current!==0)return;let e=()=>{let t=Fa.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?k[n.index]?.id:void 0,i=r?Ia.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let u=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*u,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},Ya=e=>{let t=Fa.current,n=Ia.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(za(),Yt(t),ca(e)):(Yt(t),J.current={index:k.findIndex(t=>t.id===e),top:r},ca(e),Ja())};(0,w.useEffect)(()=>{if(!Ra)return;let e=La.current,t=e?.querySelector(`[data-section="${sa}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[sa,Ra]),(0,w.useEffect)(()=>{if(!Ra)return;let e=Fa.current;if(!e)return;let t=()=>{za(),Yt(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&La.current?.contains(t)||za()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||La.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||La.current?.contains(r))||Qn.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),za(),Yt(e)}},[Ra]);let Xa=(0,w.useRef)(0),Za=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Xa.current)return;Xa.current=r+220;let i=J.current?.index??k.findIndex(e=>e.id===sa),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&Ya(k[a].id)};(0,w.useEffect)(()=>{Ra&&a&&Ya(a)},[a,Ra]),(0,w.useEffect)(()=>{let e=qt();e?me(e):Ee().then(e=>me(e.available),()=>me([]))},[]),(0,w.useEffect)(()=>{vt().then(ua,()=>ua([]))},[]),(0,w.useEffect)(()=>{ft().then(Ea,()=>Ea(null))},[]),(0,w.useEffect)(()=>{let e=e=>Ma(e.available);return ht().then(e,()=>Ma(!1)),xt(e)},[]),(0,w.useEffect)(()=>{ae().then(mi,()=>void 0)},[]),(0,w.useEffect)(()=>{at().then(ge,()=>ge(null)),Qe().then(v,()=>v(null)),yt().then(Ie,()=>Ie(mt)),nt().then(Ut,()=>Ut(null)),Ze().then(Gt,()=>Gt(null)),_n().then(jn,()=>jn([]))},[]),(0,w.useEffect)(()=>{let e=()=>{document.hidden||gt().then(Oe,()=>Oe(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!_)return;let t={..._,...e},n=Object.keys(e);n.every(e=>t[e]===_[e])||(v(t),n.some(e=>Hn.has(e)&&t[e]!==_[e])&&rt(),v(await it(t)),d())},Qa=async e=>{if(!_)return;if(e===`startup`){await rs(`none`),await $({startHidden:!1});return}let t=er[e];if(!t?.length)return;let n=await ct(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},$a=e=>e?_?.backgroundLooks[e]??null:null,eo=e=>{let t=$a(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},to=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},no=e=>{_&&$({backgroundSource:e,backgroundLooks:to(_),...eo(e)})},ro=e=>{_&&$({...e,backgroundLooks:to({..._,...e})})},io=()=>{if(!_)return;let e={..._.backgroundLooks};_.backgroundSource&&delete e[_.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},ao=async e=>{let t=await jt(e);if(!t||!_)return;let n=_.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:to(_),...eo(r)})},oo=async()=>{let e=Na.trim();if(!_||!Ge(e))return;let t=_.backgroundCustom,n=`url:${e}`;Pa(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:to(_),...eo(n)})},so=e=>{if(!_)return;let t=_.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:_.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:to(_),...eo(null)}:{}})},co=async()=>{if(!_)return;let e=await Et();if(!e)return;let t=r?.platform===`windows`?`\\`:`/`,n=`${e.replace(/[\\/]+$/,``)}${t}**`;_.protectedPaths.includes(n)||await $({protectedPaths:[..._.protectedPaths,n]})},lo=()=>{let e=fr.trim();_&&e&&!_.protectedPaths.includes(e)&&(pr(``),$({protectedPaths:[..._.protectedPaths,e]}))},uo=()=>{if(!_||!Un)return;let e=Un.value.trim(),t=Un.from;Zn(null),e.length!==0&&e!==t&&$({protectedPaths:_.protectedPaths.map(n=>n===t?e:n)})},fo=e=>{_&&$({protectedPaths:_.protectedPaths.filter(t=>t!==e)})},po=async()=>{let e=await $e();e.length>0&&await $({protectedPaths:e})},mo=()=>{if(!_||!tr)return;let e=tr.value.trim(),t=tr.from;lr(null),e&&e!==t&&$({directoryIndexBlacklist:_.directoryIndexBlacklist.map(n=>n===t?e:n)})},ho=()=>{let e=$r.trim();_&&e&&!_.directoryIndexBlacklist.includes(e)&&(ei(``),$({directoryIndexBlacklist:[..._.directoryIndexBlacklist,e]}))},go=async()=>{if(!_)return;let e=await Et();if(!e)return;let t=r?.platform===`windows`?`\\`:`/`,n=`${e.replace(/[\\/]+$/,``)}${t}**`;_.directoryIndexBlacklist.includes(n)||await $({directoryIndexBlacklist:[..._.directoryIndexBlacklist,n]})},_o=e=>{_&&$({directoryIndexBlacklist:_.directoryIndexBlacklist.filter(t=>t!==e)})},vo=async()=>{let e=await ct();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},yo=()=>{if(!_||ti===null)return;let e=ti.trim()||b().timeFormatPattern;ni(null),e!==_.timeFormatPattern&&$({timeFormatPattern:e})},bo=Ue(_?.accentColor,qe),xo=Ue(_?.secondaryColor,Ke),So=(e,t)=>{_&&(ln(e),ln(t),$({accentColor:e,secondaryColor:t}))},Co=async()=>{gi(!0),Di(null);try{mi(await s())}catch{Di(f(`could_not_check_for_updates`))}finally{gi(!1)}},wo=async()=>{if(Z){oa.current=!1,Di(null),Zi({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await le();e.ok||To(e.error??``)}catch(e){To(Je(e))}}},To=e=>Zi(t=>t&&{...t,phase:`error`,error:e}),Eo=()=>{Zi(null),se().catch(e=>Di(Je(e)))},Do=async()=>{Zi(e=>e&&{...e,phase:`installing`});try{let e=await ce();e.ok||To(e.error??f(`the_update_failed`))}catch(e){To(Je(e))}};(0,w.useEffect)(()=>u(e=>Zi(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,w.useEffect)(()=>o(e=>Zi(t=>t&&{...t,changelog:e.text})),[]),(0,w.useEffect)(()=>{G?.phase!==`ready`||oa.current||(oa.current=!0,Do())},[G?.phase]);let Oo=async()=>{if(!_||!N)return;let e=N.name.trim()||`${N.accent.toUpperCase()} / ${N.secondary.toUpperCase()}`,t=[..._.themePresets,{name:e,accent:N.accent,secondary:N.secondary}];ai(null),await $({themePresets:t})},ko=async e=>{_&&await $({themePresets:_.themePresets.filter((t,n)=>n!==e)})},Ao=async()=>{let e=Ln.trim();if(e&&!O){Pn(!0),In(null);try{jn(await yn(e,zn)),Rn(``)}catch{In(f(`could_not_add_the_tag`))}finally{Pn(!1)}}},jo=async(e,t)=>{jn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await bn(e,t)||In(f(`could_not_change_the_tag_s_color`))},Mo=async e=>{if(O)return;Pn(!0),In(null);let t=await vn(e);jn(await _n()),t||In(`"${e}" is still used by a folder whose index could not be updated.`),Pn(!1)},No=async()=>{let e=Mn;if(!e||O)return;let t=e.value.trim();t.length===0||t===e.name?Nn(null):(Pn(!0),In(null),await xn(e.name,t)?(jn(await _n()),Nn(null)):In(`Could not rename "${e.name}".`),Pn(!1))},Po=async e=>{let t=new Set(X.columns??st().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Jt.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},Fo=async e=>{if(!_)return;let t=_.contextMenuHidden.includes(e)?_.contextMenuHidden.filter(t=>t!==e):[..._.contextMenuHidden,e];await $({contextMenuHidden:t})},Io=async()=>{if(We)return;let e=!qa;Xe(!0),Dt(null);try{let t=await dt(e),n=t.registered&&t.pathMatches;Ie(t),v(e=>e&&{...e,linksEnabled:n}),d(),n!==e&&Dt(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Dt(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{Xe(!1)}},Lo=async e=>{if(!h){g(!0);try{ge(await tt(e)),d()}finally{g(!1)}}},Ro=async()=>{if(sn||!_)return;let e=!Ka;dn(!0),Sn(null);try{let t=await lt(e);Gt(t);let n=Z?t.registered&&t.pathMatches:e;v(e=>e&&{...e,defaultFileManager:n}),d(),Z&&n!==e&&Sn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Sn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{dn(!1)}},zo=async()=>{if(!$t){x(!0),rn(null);try{let e=await et();Ut(e);let t=e.registered&&e.pathMatches;v(e=>e&&{...e,archiveHandler:t}),d(),t||rn(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{rn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{x(!1)}}},Bo=async()=>{if(!$t){x(!0),rn(null);try{let e=await ot();Ut(e),v(e=>e&&{...e,archiveHandler:!1}),d(),e.registered&&rn(`The registration is still there. Try turning it off again.`)}catch{rn(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{x(!1)}}},Vo=async(e,t)=>{if(!_)return;let n={..._.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,w.useEffect)(()=>{Vt().then(va,()=>void 0)},[]);let Ho=kt(_?.shortcuts),Uo=e=>e===Wn?Ot(_?.globalHotkey):Ho[e],Wo=(0,w.useMemo)(()=>{let e=new Map;for(let{id:t}of Gn)for(let n of t===Wn?Ot(_?.globalHotkey):Ho[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[Ho,_?.globalHotkey]),Go=e=>{let t=new Set;for(let n of Uo(e))for(let r of Wo.get(n)??[]){if(r===e)continue;let n=Gn.find(e=>e.id===r);n&&t.add(f(n.label))}return[...t]},Ko=(e,t)=>{$(e===Wn?{globalHotkey:t.length>0?Ft(t):null}:{shortcuts:{..._?.shortcuts,[e]:Ft(t)}})},qo=(e,t)=>{let n=[...Uo(e)];n.splice(t,1),Ko(e,n)};(0,w.useEffect)(()=>{if(!D)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Uo(D.action)];D.index>=0?t[D.index]=e:t.includes(e)||t.push(e),wn(null),En(``),Ko(D.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){wn(null),En(``);return}if(e(n.key)){D.action===`openInNewTab`?t(Tt(n)):En(Tt(n));return}let r=Tt(n);r&&t(r)},r=t=>{e(t.key)&&En(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[D,_]);let Jo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},Yo=(e,t)=>{let n=t??ri[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};ii(t=>({...t,[e]:void 0})),$(i)},Xo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;fa(null),await $({sharePortMode:`custom`,sharePort:n}),await Kt(n,`custom`)},Zo=async e=>{let t=e===`custom`,n=t?_?.sharePort??b().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await Kt(n,t?`custom`:`random`)};(0,w.useEffect)(()=>{It().then(ga,()=>void 0)},[]);let Qo=async()=>{pa.length!==0&&(ga(await Lt(pa)),ma(``))},$o=async()=>{ga(await Lt(null))},es=async()=>{let e=await jt([`.pfx`,`.p12`]);e&&(ba(e),Sa(``),wa(null))},ts=async()=>{if(ya)try{va(await Rt(ya,xa.length>0?xa:null)),ba(null),Sa(``),wa(null)}catch(e){wa(Je(e))}},ns=async()=>{try{va(await zt()),wa(null)}catch(e){wa(Je(e))}},rs=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;Aa(!0),Oa(null);try{let e=await St(t);Ea(e),Oa(e.error),e.error||await $({startupMode:t})}finally{Aa(!1)}},is=async e=>{await $({galleryRoots:e.length>0?e:null})},as=async()=>{let e=await Et(),t=_?.galleryRoots??[];e&&!t.some(t=>Ye(t,e))&&await is([...t,e])},os=async()=>{let e=ve.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await Vo(e,xe),ye(``))},ss=async(e,t)=>{let n={..._?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return _?(0,T.jsxs)(ur,{children:[(0,T.jsxs)(dr,{ref:Fa,children:[(0,T.jsxs)(j,{ref:Q(`application`),children:[(0,T.jsx)(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>q({id:`application`,label:`application`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`version`)}),(0,T.jsx)(H,{children:r?`v${r.version}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`platform`)}),(0,T.jsx)(H,{children:r?.platform??`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`language`)}),(0,T.jsx)(B,{children:f(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(cr,{disabled:!_,onChange:e=>void $({language:e}),options:[Xn,...ue.length>0?ue:[Kn]],value:_?.language??Kn})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`picker_window_size`)}),(0,T.jsx)(B,{children:f(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(pi,{inputMode:`numeric`,onBlur:e=>Yo(`width`,e.currentTarget.value),onChange:e=>ii(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ri.width??String(_?.pickerWindowWidth??b().pickerWindowWidth)}),(0,T.jsx)(H,{children:`×`}),(0,T.jsx)(pi,{inputMode:`numeric`,onBlur:e=>Yo(`height`,e.currentTarget.value),onChange:e=>ii(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:ri.height??String(_?.pickerWindowHeight??b().pickerWindowHeight)})]})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`windows_properties`)}),(0,T.jsx)(B,{children:f(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:_?.systemPropertiesSheet??b().systemPropertiesSheet,disabled:!_,onClick:()=>void $({systemPropertiesSheet:!_?.systemPropertiesSheet}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`web_server_port`)}),(0,T.jsx)(B,{children:f(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Xt,{disabled:!_,onChange:e=>void Zo(e),options:[{value:`random`,label:f(`random`)},{value:`custom`,label:f(`custom_port`)}],value:_?.sharePortMode??b().sharePortMode,width:160})})]}),_?.sharePortMode===`custom`&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`custom_port`)}),(0,T.jsx)(B,{children:f(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(pi,{inputMode:`numeric`,onBlur:e=>void Xo(e.currentTarget.value),onChange:e=>fa(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:da??(_?.sharePort?String(_.sharePort):``)})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`link_paths`)}),(0,T.jsx)(B,{children:f(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Xt,{disabled:!_,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:f(`relative`)},{value:`absolute`,label:f(`absolute`)}],value:_?.linkPathMode??b().linkPathMode,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`open_yafm_links`)}),(0,T.jsx)(B,{children:f(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Me.registered&&!Me.pathMatches&&(0,T.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Me.registeredPath??`?`})}),ut&&(0,T.jsx)(V,{children:ut})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:qa,children:f(qa?`active`:`off`)}),(0,T.jsx)(U,{$on:qa,disabled:We,onClick:()=>void Io(),title:f(qa?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`use_as_the_default_file_manager`)}),(0,T.jsx)(B,{children:f(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Wt?.registered&&!Wt.pathMatches&&(0,T.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Wt.registeredPath??`?`})}),E&&(0,T.jsx)(V,{children:E})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:Ka,children:f(Ka?`active`:`off`)}),(0,T.jsx)(U,{$on:Ka,disabled:!_||sn,onClick:()=>void Ro(),title:f(Ka?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`open_archives_with_this_app`)}),(0,T.jsx)(B,{children:f(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,T.jsx)(B,{children:f(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),Bt?.registered&&!Bt.pathMatches&&(0,T.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Bt.registeredPath??`?`})}),en&&(0,T.jsx)(V,{children:en})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:Wa,children:f(Wa?`active`:`off`)}),(0,T.jsxs)(K,{disabled:!_||$t||Wa,onClick:()=>void zo(),type:`button`,children:[(0,T.jsx)(Ae,{size:13}),f(`register`)]}),r?.platform===`windows`&&(0,T.jsxs)(K,{onClick:()=>void de(`ms-settings:defaultapps`),type:`button`,children:[(0,T.jsx)(fe,{size:13}),f(`default_apps`)]}),(0,T.jsxs)(ui,{disabled:!_||$t||!Ga,onClick:()=>void Bo(),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`unregister`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reopen_the_tabs_that_were_open`)}),(0,T.jsx)(B,{children:f(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,T.jsx)(U,{$on:_?.restoreTabs??b().restoreTabs,disabled:!_,onClick:()=>void $({restoreTabs:!_?.restoreTabs}),type:`button`,children:(0,T.jsx)(W,{})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`share-access`),children:[(0,T.jsx)(A,{note:`share_access_note`,title:`share_access`,onReset:()=>q({id:`share-access`,label:`share_access`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`share_access_require_approval`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`share_access_note`)})]}),(0,T.jsx)(U,{$on:_?.shareAccessEnabled??b().shareAccessEnabled,disabled:!_,onClick:()=>void $({shareAccessEnabled:!(_?.shareAccessEnabled??b().shareAccessEnabled)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(I,{children:(0,T.jsx)(R,{children:f(`share_access_approval_minutes`)})}),(0,T.jsx)(L,{children:(0,T.jsx)(oi,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:_?.shareApprovalMinutes??b().shareApprovalMinutes})})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(I,{children:(0,T.jsx)(R,{children:f(`share_access_denial_seconds`)})}),(0,T.jsx)(L,{children:(0,T.jsx)(oi,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:_?.shareDenialSeconds??b().shareDenialSeconds})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:(0,T.jsx)(R,{children:f(`password`)})}),(0,T.jsx)(B,{children:f(`share_access_password_note`)}),ha&&(0,T.jsx)(B,{children:f(`share_access_password_is_set`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(si,{autoComplete:`new-password`,onChange:e=>ma(e.target.value),placeholder:f(`password`),type:`password`,value:pa}),(0,T.jsxs)(K,{disabled:pa.length===0,onClick:()=>void Qo(),type:`button`,children:[(0,T.jsx)(n,{size:13}),f(`save`)]}),ha&&(0,T.jsxs)(ui,{onClick:()=>void $o(),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`clear`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`share_access_https`)}),(0,T.jsx)(B,{children:f(`share_access_https_note`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:_?.shareHttps??b().shareHttps,children:_?.shareHttps?f(`active`):f(`off`)}),(0,T.jsx)(U,{$on:_?.shareHttps??b().shareHttps,disabled:!_,onClick:()=>void $({shareHttps:!(_?.shareHttps??b().shareHttps)}),title:_?.shareHttps?f(`share_access_https_off`):f(`share_access_https_on`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`share_access_certificate`)}),(0,T.jsx)(B,{children:_a?`${_a.subject} · ${f(`share_access_expires`)}: ${new Date(_a.expiresAt).toLocaleString()}`:f(`share_access_certificate_self_signed`)}),_a&&(0,T.jsx)(B,{children:_a.selfSigned?f(`share_access_certificate_self_signed`):f(`share_access_certificate_imported`)}),Ca&&(0,T.jsx)(V,{children:Ca})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(S,{onClick:()=>void es(),type:`button`,children:f(`share_access_import_certificate`)}),(0,T.jsx)(S,{onClick:()=>void ns(),type:`button`,children:f(`share_access_reset_certificate`)})]})]}),ya&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`password`)}),(0,T.jsx)(B,{children:ya})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(si,{autoComplete:`off`,onChange:e=>Sa(e.target.value),placeholder:f(`password`),type:`password`,value:xa}),(0,T.jsx)(S,{onClick:()=>void ts(),type:`button`,children:f(`ok`)}),(0,T.jsx)(S,{onClick:()=>ba(null),type:`button`,children:f(`cancel`)})]})]}),(0,T.jsx)(F,{children:(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:(0,T.jsx)(R,{children:f(`devices`)})}),(0,T.jsx)(B,{children:f(`share_access_devices_note`)})]})}),(0,T.jsx)(nr,{approvalMinutes:_?.shareApprovalMinutes??b().shareApprovalMinutes,denialSeconds:_?.shareDenialSeconds??b().shareDenialSeconds})]})]}),(0,T.jsxs)(j,{ref:Q(`startup`),children:[(0,T.jsx)(A,{note:ja?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>q({id:`startup`,label:`startup`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`start_with_the_computer`)}),(0,T.jsx)(B,{children:f(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),Da&&(0,T.jsx)(V,{children:Da}),Ta&&!Ta.supported&&(0,T.jsx)(V,{children:f(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Xt,{disabled:!_||ka||Ta!==null&&!Ta.supported,onChange:e=>void rs(e),options:[{value:`none`,label:f(`none`)},{value:`shortcut`,label:f(`shortcut`)},{value:`task`,label:f(`scheduled_task`)}],value:Ta?.mode??_?.startupMode??b().startupMode,width:170})})]}),ja&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`start_hidden_in_the_tray`)}),(0,T.jsx)(B,{children:f(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:_?.startHidden??b().startHidden,disabled:!_,onClick:()=>void $({startHidden:!_?.startHidden}),type:`button`,children:(0,T.jsx)(W,{})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`fonts`),children:[(0,T.jsx)(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>q({id:`fonts`,label:`fonts`})}),(0,T.jsxs)(M,{children:[bt.map(e=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(e.label)}),(0,T.jsx)(B,{children:f(`falls_back_to_font_until_another_family_is_chosen`,{font:f(e.fallback)})})]}),(0,T.jsx)(L,{children:(0,T.jsx)(On,{defaultLabel:f(e.fallback),disabled:!_,fonts:la,onChange:t=>void ss(e.id,t),sample:e.sample,value:_?.fonts?.[e.id]??null})})]},e.id)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reset`)}),(0,T.jsx)(B,{children:f(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,T.jsx)(p,{size:13}),f(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`time`),children:[(0,T.jsx)(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>q({id:`time`,label:`time_format`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:f(`format`)}),(0,T.jsx)(B,{children:f(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,T.jsx)(Li,{children:Jn.map(e=>(0,T.jsx)(Ri,{$active:(_?.timeFormat??b().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:f(e.label)},e.id))}),(_?.timeFormat??b().timeFormat)===`custom`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(zi,{"aria-label":f(`pattern`),onBlur:yo,onChange:e=>ni(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),yo()):e.key===`Escape`&&ni(null)},spellCheck:!1,value:ti??_?.timeFormatPattern??b().timeFormatPattern}),(0,T.jsx)(B,{children:f(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,T.jsxs)(Bi,{children:[(0,T.jsx)(`span`,{children:f(`preview`)}),(0,T.jsx)(`code`,{children:ze(Yn,_?.timeFormat,ti??_?.timeFormatPattern)})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`relative_times`)}),(0,T.jsx)(B,{children:f(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:_?.relativeTime??b().relativeTime,children:_?.relativeTime??b().relativeTime?f(`active`):f(`off`)}),(0,T.jsx)(U,{$on:_?.relativeTime??b().relativeTime,disabled:!_,onClick:()=>void $({relativeTime:!(_?.relativeTime??b().relativeTime)}),title:f(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`switch_to_the_full_time_after`)}),(0,T.jsx)(B,{children:f(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Cn,{disabled:!(_?.relativeTime??b().relativeTime),minutes:_?.relativeTimeWindowMinutes??b().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`updates`),children:[(0,T.jsx)(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`current_version`)}),(0,T.jsx)(H,{children:r?`v${r.version}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`latest_version`)}),(0,T.jsx)(H,{children:P?`v${P.latest}`:`—`})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:P?P.available?f(`version_version_is_available`,{version:P.latest}):f(`you_are_on_the_latest_version`):f(`not_checked_yet`)}),(0,T.jsx)(B,{children:P?.available?f(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):f(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,T.jsxs)(L,{children:[P?.available&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(K,{onClick:()=>void l(),type:`button`,children:[(0,T.jsx)(De,{size:13}),f(`open_release_page`)]}),Z&&(0,T.jsxs)(K,{disabled:G!==null,onClick:()=>void wo(),type:`button`,children:[(0,T.jsx)(oe,{size:13}),f(`download_and_install`)]})]}),(0,T.jsxs)(K,{disabled:hi||G!==null,onClick:()=>void Co(),type:`button`,children:[(0,T.jsx)(p,{size:13}),f(hi?`checking`:`check_for_updates`)]}),(0,T.jsxs)(K,{onClick:()=>void we(),type:`button`,children:[(0,T.jsx)(c,{size:13}),f(`open_log_folder`)]}),(0,T.jsxs)(K,{onClick:()=>void pt(),type:`button`,children:[(0,T.jsx)(c,{size:13}),f(`open_crash_dumps`)]})]})]}),_i&&(0,T.jsx)(F,{children:(0,T.jsx)(V,{children:_i})})]})]}),(0,T.jsxs)(j,{ref:Q(`colors`),children:[(0,T.jsx)(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>q({id:`colors`,label:`colors`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:f(`theme`)}),(0,T.jsx)(B,{children:f(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,T.jsx)(Li,{children:qn.map(e=>(0,T.jsx)(Ri,{$active:(_?.themeMode??b().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:f(e.label)},e.id))})]}),(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:f(`presets`)}),(0,T.jsx)(B,{children:f(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,T.jsxs)(_r,{children:[mn.map(e=>(0,T.jsxs)(vr,{$on:bo.toLowerCase()===e.accent&&xo.toLowerCase()===e.secondary,onClick:()=>So(e.accent,e.secondary),title:`${f(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,T.jsxs)(yr,{$accent:e.accent,$secondary:e.secondary,children:[(0,T.jsx)(br,{}),(0,T.jsx)(xr,{}),(0,T.jsx)(Sr,{style:{background:e.accent}}),(0,T.jsx)(Cr,{style:{background:e.secondary}}),(0,T.jsx)(wr,{})]}),(0,T.jsx)(Tr,{children:f(e.name)})]},e.name)),Ba.map((e,t)=>(0,T.jsxs)(Er,{children:[(0,T.jsxs)(vr,{$on:bo.toLowerCase()===e.accent.toLowerCase()&&xo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>So(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,T.jsxs)(yr,{$accent:e.accent,$secondary:e.secondary,children:[(0,T.jsx)(br,{}),(0,T.jsx)(xr,{}),(0,T.jsx)(Sr,{style:{background:e.accent}}),(0,T.jsx)(Cr,{style:{background:e.secondary}}),(0,T.jsx)(wr,{})]}),(0,T.jsx)(Tr,{children:e.name})]}),(0,T.jsx)(Dr,{onClick:()=>void ko(t),title:f(`remove_preset`),type:`button`,children:(0,T.jsx)(i,{size:9})})]},`${e.name}-${t}`)),N?(0,T.jsxs)(kr,{children:[(0,T.jsxs)(yr,{$accent:N.accent,$secondary:N.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,T.jsx)(br,{}),(0,T.jsx)(xr,{}),(0,T.jsx)(Sr,{style:{background:N.accent}}),(0,T.jsx)(Cr,{style:{background:N.secondary}}),(0,T.jsx)(wr,{})]}),(0,T.jsx)(Ar,{autoFocus:!0,maxLength:24,onChange:e=>ai({...N,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Oo()):e.key===`Escape`&&(e.preventDefault(),ai(null))},placeholder:f(`preset_name`),spellCheck:!1,value:N.name}),(0,T.jsxs)(S,{onClick:()=>void Oo(),type:`button`,children:[(0,T.jsx)(n,{size:13}),f(`save`)]}),(0,T.jsxs)(S,{onClick:()=>ai(null),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`cancel`)]})]}):(0,T.jsxs)(Or,{disabled:!_,onClick:()=>ai({name:``,accent:bo,secondary:xo}),title:f(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,T.jsx)(t,{size:12}),f(`add_preset`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`accent_color`)}),(0,T.jsx)(B,{children:f(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(un,{ariaLabel:f(`accent_color`),disabled:!_,variant:`well`,value:bo,onChange:e=>void $({accentColor:e})}),(0,T.jsx)(di,{children:bo.toUpperCase()})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`secondary_color`)}),(0,T.jsx)(B,{children:f(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(un,{ariaLabel:f(`secondary_color`),disabled:!_,variant:`well`,value:xo,onChange:e=>void $({secondaryColor:e})}),(0,T.jsx)(di,{children:xo.toUpperCase()})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reset_colors`)}),(0,T.jsx)(B,{children:f(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(S,{disabled:!_,onClick:()=>{ln(bo),ln(xo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,T.jsx)(p,{size:13}),f(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`background`),children:[(0,T.jsx)(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>q({id:`background`,label:`background`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:f(`wallpaper`)}),(0,T.jsx)(B,{children:f(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,T.jsx)(Ti,{children:(0,T.jsx)(Ei,{$active:!_?.backgroundSource,onClick:()=>no(null),title:f(`none`),type:`button`,children:(0,T.jsx)(Ai,{children:f(`none`)})})}),(0,T.jsxs)(Si,{children:[hn.map(e=>(0,T.jsxs)(Ci,{children:[(0,T.jsx)(wi,{children:f(e.name)}),(0,T.jsx)(Ti,{children:e.variants.map(t=>(0,T.jsx)(Ei,{$active:_?.backgroundSource===t.id,onClick:()=>no(t.id),title:`${f(e.name)} · ${f(t.preset)}`,type:`button`,children:(0,T.jsx)(`img`,{alt:``,src:_e===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,T.jsxs)(Ci,{children:[(0,T.jsx)(wi,{children:f(`motion`)}),(0,T.jsx)(Ti,{children:pn.map(e=>(0,T.jsxs)(Ei,{$active:_?.backgroundSource===e.id,onClick:()=>no(e.id),title:f(e.name),type:`button`,children:[(0,T.jsx)(`img`,{alt:``,src:e.poster}),(0,T.jsx)(Oi,{children:(0,T.jsx)(Pe,{size:11})})]},e.id))})]}),(0,T.jsxs)(Ci,{children:[(0,T.jsx)(wi,{children:f(`custom`)}),(0,T.jsxs)(Ti,{children:[(_?.backgroundCustom??[]).map(e=>(0,T.jsx)(sr,{active:_?.backgroundSource===`file:${e}`||_?.backgroundSource===`url:${e}`||_?.backgroundSource===e,onRemove:()=>so(e),onSelect:()=>no(Ge(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,T.jsxs)(ki,{onClick:()=>void ao(Ve),type:`button`,children:[(0,T.jsx)(t,{size:12}),f(`image_2`)]}),(0,T.jsxs)(ki,{onClick:()=>void ao([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,T.jsx)(t,{size:12}),f(`video`)]})]})]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`image_or_video_url`)}),(0,T.jsx)(B,{children:f(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(pi,{onChange:e=>Pa(e.target.value),onKeyDown:e=>{e.key===`Enter`&&oo()},placeholder:`https://…`,value:Na}),(0,T.jsxs)(S,{disabled:!Ge(Na),onClick:()=>void oo(),type:`button`,children:[(0,T.jsx)(t,{size:13}),f(`add`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`blur`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:tn(_?.backgroundBlur??b().backgroundBlur,0,40),max:40,min:0,onChange:e=>ro({backgroundBlur:Number(e.target.value)}),type:`range`,value:_?.backgroundBlur??b().backgroundBlur}),(0,T.jsxs)(H,{children:[_?.backgroundBlur??b().backgroundBlur,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`saturation`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:tn(_?.backgroundSaturation??b().backgroundSaturation,0,200),max:200,min:0,onChange:e=>ro({backgroundSaturation:Number(e.target.value)}),type:`range`,value:_?.backgroundSaturation??b().backgroundSaturation}),(0,T.jsxs)(H,{children:[_?.backgroundSaturation??b().backgroundSaturation,`%`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`brightness`)}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:tn(_?.backgroundBrightness??b().backgroundBrightness,40,150),max:150,min:40,onChange:e=>ro({backgroundBrightness:Number(e.target.value)}),type:`range`,value:_?.backgroundBrightness??b().backgroundBrightness}),(0,T.jsxs)(H,{children:[_?.backgroundBrightness??b().backgroundBrightness,`%`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reset_the_look`)}),(0,T.jsx)(B,{children:f(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(S,{disabled:!_||_.backgroundBlur===0&&_.backgroundSaturation===100&&_.backgroundBrightness===100&&!$a(_.backgroundSource),onClick:io,type:`button`,children:[(0,T.jsx)(p,{size:13}),f(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`safety`),children:[(0,T.jsx)(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>q({id:`safety`,label:`safety`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:f(`protected_folders`)}),(0,T.jsx)(B,{children:f(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,T.jsx)(ji,{children:(_?.protectedPaths??[]).map(e=>(0,T.jsxs)(Mi,{children:[(0,T.jsx)(Ni,{"aria-label":f(`protected_path`),onBlur:uo,onChange:t=>Zn({from:e,value:t.target.value}),onFocus:()=>Zn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),uo()):e.key===`Escape`&&Zn(null)},spellCheck:!1,value:(Un?.from===e?Un.value:e)??``}),(0,T.jsx)(nn,{onClick:()=>fo(e),title:f(`remove`),type:`button`,children:(0,T.jsx)(i,{size:10})})]},e))}),(0,T.jsxs)(Fi,{children:[(0,T.jsx)(Ii,{"aria-label":f(`new_protected_rule`),onChange:e=>pr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),lo())},placeholder:`*.log`,spellCheck:!1,value:fr}),(0,T.jsxs)(S,{onClick:lo,type:`button`,children:[(0,T.jsx)(t,{size:13}),f(`add_the_rule`)]})]}),(0,T.jsxs)(Pi,{children:[(0,T.jsxs)(S,{onClick:()=>void po(),type:`button`,children:[(0,T.jsx)(p,{size:13}),f(`restore_defaults`)]}),(0,T.jsxs)(S,{onClick:()=>void co(),type:`button`,children:[(0,T.jsx)(c,{size:13}),f(`add_folder_2`)]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`confirmation_delay`)}),(0,T.jsx)(B,{children:f(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:tn(_?.deleteDelaySeconds??b().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:_?.deleteDelaySeconds??b().deleteDelaySeconds}),(0,T.jsxs)(H,{children:[_?.deleteDelaySeconds??b().deleteDelaySeconds,`s`]})]})]})]})]}),(0,T.jsxs)(j,{ref:Q(`tags`),children:[(0,T.jsx)(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(un,{ariaLabel:f(`color_of_the_new_tag`),value:zn,onChange:Bn}),(0,T.jsx)(pi,{onChange:e=>Rn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Ao())},placeholder:f(`new_tag`),spellCheck:!1,value:Ln})]}),(0,T.jsx)(B,{children:f(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(S,{disabled:O||Ln.trim().length===0,onClick:()=>void Ao(),type:`button`,children:[(0,T.jsx)(t,{size:13}),f(`add`)]})})]}),Fn&&(0,T.jsx)(F,{children:(0,T.jsx)(V,{children:Fn})}),An.length===0&&(0,T.jsx)(F,{children:(0,T.jsx)(B,{children:f(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),An.map(e=>(0,T.jsx)(F,{children:Mn?.name===e.name?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(un,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:O,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void jo(e.name,t)}),(0,T.jsx)(li,{autoFocus:!0,disabled:O,onChange:t=>Nn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),No()):e.key===`Escape`&&(e.preventDefault(),Nn(null))},value:Mn.value})]}),(0,T.jsx)(B,{children:f(`press_enter_to_save_escape_to_cancel`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsxs)(S,{disabled:O,onClick:()=>void No(),type:`button`,children:[(0,T.jsx)(n,{size:13}),f(`save`)]}),(0,T.jsxs)(S,{disabled:O,onClick:()=>Nn(null),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`cancel`)]})]})]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(un,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:O,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void jo(e.name,t)}),(0,T.jsx)(R,{children:e.name})]}),(0,T.jsx)(B,{children:Le(f,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsxs)(S,{disabled:O,onClick:()=>Nn({name:e.name,value:e.name}),type:`button`,children:[(0,T.jsx)(Ne,{size:13}),f(`edit`)]}),(0,T.jsxs)(ui,{disabled:O,onClick:()=>void Mo(e.name),type:`button`,children:[(0,T.jsx)(ee,{size:13}),f(`remove`)]})]})]})},e.name))]})]}),(0,T.jsxs)(j,{ref:Q(`files-view`),children:[(0,T.jsx)(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>q({id:`files-view`,label:`files_view`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`default_view`)}),(0,T.jsx)(B,{children:f(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(yi,{children:[(0,T.jsx)(bi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:f(`list`)}),(0,T.jsx)(bi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:f(`grid`)})]})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`list_icon_size`)}),(0,T.jsx)(B,{children:f(`the_icon_in_the_list_rows`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:tn(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,T.jsxs)(H,{children:[X.iconSize,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`grid_size`)}),(0,T.jsx)(B,{children:f(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(xi,{$fill:tn(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,T.jsxs)(H,{children:[X.gridSize,`px`]})]})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`selection_checkboxes`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,T.jsx)(U,{$on:_?.showCheckboxes??b().showCheckboxes,disabled:!_,onClick:()=>void $({showCheckboxes:!(_?.showCheckboxes??b().showCheckboxes)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`open_with_a_single_click`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,T.jsx)(U,{$on:_?.openOnSingleClick??b().openOnSingleClick,disabled:!_,onClick:()=>void $({openOnSingleClick:!(_?.openOnSingleClick??b().openOnSingleClick)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`open_the_file_tray_while_dragging`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,T.jsx)(U,{$on:_?.trayAutoShow??b().trayAutoShow,disabled:!_,onClick:()=>void $({trayAutoShow:!(_?.trayAutoShow??b().trayAutoShow)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`confirm_before_deleting`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,T.jsx)(U,{$on:_?.confirmDelete??b().confirmDelete,disabled:!_,onClick:()=>void $({confirmDelete:!(_?.confirmDelete??b().confirmDelete)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`automatic_rename_suffix`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Xt,{disabled:!_,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:_?.conflictNameStyle??b().conflictNameStyle,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`default_conflict_handling`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Xt,{disabled:!_,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:f(`no_action_selected`)},{value:`overwrite`,label:f(`overwrite`)},{value:`rename`,label:f(`rename`)},{value:`skip`,label:f(`skip`)}],value:_?.conflictDefaultAction??b().conflictDefaultAction,width:160})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`remember_the_last_conflict_choice`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:_?.conflictRememberChoice??b().conflictRememberChoice,disabled:!_,onClick:()=>void $({conflictRememberChoice:!(_?.conflictRememberChoice??b().conflictRememberChoice)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`play_audio_in_video_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,T.jsx)(U,{$on:_?.previewVideoAudio??b().previewVideoAudio,disabled:!_,onClick:()=>void $({previewVideoAudio:!(_?.previewVideoAudio??b().previewVideoAudio)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`autoplay_video_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,T.jsx)(U,{$on:_?.previewVideoAutoplay??b().previewVideoAutoplay,disabled:!_,onClick:()=>void $({previewVideoAutoplay:!(_?.previewVideoAutoplay??b().previewVideoAutoplay)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`autoplay_audio_previews`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,T.jsx)(U,{$on:_?.previewAudioAutoplay??b().previewAudioAutoplay,disabled:!_,onClick:()=>void $({previewAudioAutoplay:!(_?.previewAudioAutoplay??b().previewAudioAutoplay)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`preview_panel_under_the_list`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,T.jsx)(U,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsx)(F,{children:(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`columns`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,T.jsx)(F,{children:(0,T.jsxs)(Vi,{children:[Jt.map(e=>(0,T.jsxs)(Hi,{children:[(0,T.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Po(e.id),type:`checkbox`}),(0,T.jsx)(`span`,{children:f(e.label)})]},e.id)),(0,T.jsxs)(Hi,{children:[(0,T.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Po(`linkTarget`),type:`checkbox`}),(0,T.jsx)(`span`,{children:f(`link_target_after_the_name`)})]})]})}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`extract_nested_archives`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,T.jsx)(U,{$on:_?.extractNestedArchives??b().extractNestedArchives,disabled:!_,onClick:()=>void $({extractNestedArchives:!(_?.extractNestedArchives??b().extractNestedArchives)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`delete_nested_archives`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,T.jsx)(U,{$on:_?.deleteNestedArchives??b().deleteNestedArchives,disabled:!_||!(_?.extractNestedArchives??b().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(_?.deleteNestedArchives??b().deleteNestedArchives)}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(z,{children:[(0,T.jsx)(R,{children:f(`free_the_archive_s_space_while_extracting`)}),(0,T.jsx)(C,{})]}),(0,T.jsx)(B,{children:f(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,T.jsx)(U,{$on:_?.extractInPlace??b().extractInPlace,disabled:!_,onClick:()=>void $({extractInPlace:!(_?.extractInPlace??b().extractInPlace)}),type:`button`,children:(0,T.jsx)(W,{})})]})]}),(0,T.jsxs)(Qi,{children:[f(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,T.jsx)(C,{}),` `,f(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,T.jsxs)(j,{ref:Q(`context-menu`),children:[(0,T.jsx)(A,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>q({id:`context-menu`,label:`context_menu`})}),(0,T.jsxs)(M,{children:[wt.map(e=>{let t=Ha.filter(t=>t.scope===e.id);return t.length===0?null:(0,T.jsx)(F,{children:(0,T.jsxs)($i,{children:[(0,T.jsx)(ea,{children:f(e.label)}),(0,T.jsx)(Vi,{children:t.map(e=>(0,T.jsxs)(Hi,{children:[(0,T.jsx)(`input`,{checked:!Va.has(e.id),disabled:!_,onChange:()=>void Fo(e.id),type:`checkbox`}),(0,T.jsx)(`span`,{children:f(At(e,Z))})]},e.id))})]})},e.id)}),(0,T.jsx)(F,{children:(0,T.jsxs)($i,{children:[(0,T.jsx)(ea,{children:f(`preview`)}),(0,T.jsx)(ta,{children:Ua.map(e=>(0,T.jsxs)(na,{children:[(0,T.jsx)(ra,{children:e.icon}),(0,T.jsx)(ia,{children:f(At(e,Z))}),e.submenu&&(0,T.jsx)(te,{size:12})]},e.id))})]})})]})]}),(0,T.jsxs)(j,{ref:Q(`shortcuts`),children:[(0,T.jsx)(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>q({id:`shortcuts`,label:`shortcuts`})}),(0,T.jsxs)(M,{children:[Gn.map(({id:e,label:n,note:r})=>{let a=Uo(e),o=D?.action===e,s=Go(e);return(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(n)}),(0,T.jsx)(B,{children:f(r)}),s.length>0&&(0,T.jsx)(Yi,{children:f(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:s.join(`, `)})})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(Ui,{children:[a.map((t,n)=>(0,T.jsxs)(Wi,{$conflict:(Wo.get(t)?.length??0)>1,$listening:o&&D.index===n,children:[(0,T.jsx)(Gi,{onClick:()=>wn({action:e,index:n}),title:f(`click_to_record_this_shortcut_again`),type:`button`,children:o&&D.index===n?Tn.length>0?`${Nt(Tn)} + …`:f(`press_a_key`):Nt(t)}),(0,T.jsx)(Ki,{onClick:()=>qo(e,n),title:f(`remove`),type:`button`,children:(0,T.jsx)(i,{size:9})})]},t+`-`+n)),a.length===0&&(0,T.jsx)(qi,{children:f(`none`)}),(0,T.jsx)(Ji,{$listening:o&&D.index<0,onClick:()=>wn({action:e,index:-1}),title:f(`add`),type:`button`,children:o&&D.index<0?Tn.length>0?`${Nt(Tn)} + …`:f(`press_a_key`):(0,T.jsx)(t,{size:11})})]})})]},e)}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reset`)}),(0,T.jsx)(B,{children:f(`back_to_the_default_combination_for_every_action`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void $({shortcuts:Pt(Mt()),globalHotkey:null}),type:`button`,children:[(0,T.jsx)(p,{size:13}),f(`reset`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`memory`),children:[(0,T.jsx)(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(Zr,{children:[(0,T.jsxs)(Qr,{children:[(0,T.jsx)(R,{children:f(`process_memory`)}),(0,T.jsx)(H,{children:y?`${Re(y.private)} · ${Lr(y.private,y.available)}`:`—`})]}),(0,T.jsx)(on,{duration:220,floor:2,height:6,radius:3,ratio:y?y.private/Math.max(y.available,1):0,tone:Fe(y?y.private/Math.max(y.available,1):0)}),(0,T.jsx)(B,{children:y?f(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:Re(y.available),resident:Re(y.workingSet)}):f(`reading_the_current_usage`)})]}),(0,T.jsxs)(Zr,{children:[(0,T.jsxs)(Qr,{children:[(0,T.jsx)(R,{children:f(`managed_heap`)}),(0,T.jsx)(H,{children:y?`${Re(y.managed)} · ${Lr(y.managed,y.private)}`:`—`})]}),(0,T.jsx)(on,{duration:220,floor:2,height:6,radius:3,ratio:y?y.managed/Math.max(y.private,1):0,tone:`var(--accent-secondary)`}),(0,T.jsx)(B,{children:f(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,T.jsxs)(Zr,{children:[(0,T.jsxs)(Qr,{children:[(0,T.jsx)(R,{children:f(`native_and_runtime`)}),(0,T.jsx)(H,{children:y?`${Re(Math.max(0,y.private-y.managed))} · ${Lr(Math.max(0,y.private-y.managed),y.private)}`:`—`})]}),(0,T.jsx)(on,{duration:220,floor:2,height:6,radius:3,ratio:y?Math.max(0,y.private-y.managed)/Math.max(y.private,1):0,tone:`var(--accent-primary)`}),(0,T.jsx)(B,{children:f(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`free_memory`)}),(0,T.jsx)(B,{children:f(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void Ct().then(Oe),type:`button`,children:[(0,T.jsx)(be,{size:13}),f(`trim_now`)]})})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`release_webview_memory`)}),(0,T.jsx)(B,{children:f(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{disabled:ke,onClick:()=>{je(!0),_t().finally(()=>je(!1))},type:`button`,children:[(0,T.jsx)(be,{size:13}),f(`release_now`)]})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`reduce_usage_in_background`)}),(0,T.jsx)(B,{children:f(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:_?.reduceUsageInBackground??b().reduceUsageInBackground,disabled:!_,onClick:()=>void $({reduceUsageInBackground:!(_?.reduceUsageInBackground??b().reduceUsageInBackground)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`automatic_trim`)}),(0,T.jsx)(B,{children:f(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:_?.memoryAutoTrim??b().memoryAutoTrim,disabled:!_,onClick:()=>void $({memoryAutoTrim:!(_?.memoryAutoTrim??b().memoryAutoTrim)}),type:`button`,children:(0,T.jsx)(W,{})})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`heap_threshold_mb`)}),(0,T.jsx)(B,{children:f(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(oi,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:_?.memoryTrimThresholdMb??b().memoryTrimThresholdMb})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`check_every_seconds`)}),(0,T.jsx)(B,{children:f(`seconds_between_background_memory_checks`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(oi,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:_?.memoryTrimIntervalSeconds??b().memoryTrimIntervalSeconds})})]}),ja&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`trim_when_hidden_to_the_tray`)}),(0,T.jsx)(B,{children:f(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(U,{$on:_?.memoryTrimOnTray??b().memoryTrimOnTray,disabled:!_,onClick:()=>void $({memoryTrimOnTray:!(_?.memoryTrimOnTray??b().memoryTrimOnTray)}),type:`button`,children:(0,T.jsx)(W,{})})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`overview`),children:[(0,T.jsx)(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>q({id:`overview`,label:`overview`})}),(0,T.jsx)(M,{children:(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`recent_items`)}),(0,T.jsx)(B,{children:f(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(pi,{max:50,min:0,onChange:e=>void Jo(Number(e.target.value)),type:`number`,value:_?.recentLimit??b().recentLimit})})]})})]}),(0,T.jsxs)(j,{ref:Q(`gallery`),children:[(0,T.jsx)(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>q({id:`gallery`,label:`gallery`})}),(0,T.jsxs)(M,{children:[(_?.galleryRoots??[]).map(e=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:He(e)}),(0,T.jsx)(B,{children:e})]}),(0,T.jsx)(L,{children:(0,T.jsx)(Xi,{onClick:()=>void is((_?.galleryRoots??[]).filter(t=>t!==e)),title:f(`stop_scanning_this_folder`),type:`button`,children:(0,T.jsx)(i,{size:12})})})]},e)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`scan_folders`)}),(0,T.jsx)(B,{children:(_?.galleryRoots??[]).length===0?f(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):f(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,T.jsx)(L,{children:(0,T.jsxs)(K,{onClick:()=>void as(),type:`button`,children:[(0,T.jsx)(c,{size:13}),f(`choose_folder`)]})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`icons`),children:[(0,T.jsx)(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>q({id:`icons`,label:`icons`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`use_system_file_icons`)}),(0,T.jsx)(B,{children:f(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,T.jsx)(U,{$on:_?.systemIcons??b().systemIcons,disabled:!_,onClick:()=>void $({systemIcons:!_?.systemIcons}),type:`button`,children:(0,T.jsx)(W,{})})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`use_custom_folder_icons`)}),(0,T.jsx)(B,{children:f(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,T.jsx)(U,{$on:_?.customFolderIcons??b().customFolderIcons,disabled:!_,onClick:()=>void $({customFolderIcons:!_?.customFolderIcons}),type:`button`,children:(0,T.jsx)(W,{})})]})]})]}),(0,T.jsxs)(j,{ref:Q(`extension-icons`),children:[(0,T.jsx)(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>q({id:`extension-icons`,label:`icons_by_extension`})}),(0,T.jsxs)(M,{children:[Object.entries(_?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:e}),(0,T.jsx)(B,{children:ar(f,t)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(or,{source:t}),(0,T.jsx)(Xi,{onClick:()=>void Vo(e,null),title:f(`remove_this_rule`),type:`button`,children:(0,T.jsx)(i,{size:12})})]})]},e)),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`add_a_rule`)}),(0,T.jsx)(B,{children:f(`extension_and_the_icon_to_draw_for_it`)})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(pi,{onChange:e=>ye(e.target.value),placeholder:`.psd`,spellCheck:!1,value:ve}),(0,T.jsxs)(vi,{children:[(0,T.jsx)(Xi,{onClick:()=>Te(e=>!e),title:f(`choose_the_icon`),type:`button`,children:(0,T.jsx)(or,{source:xe})}),Ce&&(0,T.jsx)(cn,{allowDefault:!1,onClose:()=>Te(!1),onPick:e=>{Se(e??`file`),Te(!1)},value:xe})]}),(0,T.jsx)(Xi,{onClick:()=>void os(),title:f(`add_the_rule`),type:`button`,children:(0,T.jsx)(t,{size:13})})]})]})]})]}),(0,T.jsxs)(j,{ref:Q(`folder-index`),children:[(0,T.jsx)(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>q({id:`folder-index`,label:`folder_index`})}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,T.jsx)(B,{children:f(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,T.jsx)(U,{$on:_?.writeDirectoryIndex??b().writeDirectoryIndex,disabled:!_,onClick:()=>void $({writeDirectoryIndex:!_?.writeDirectoryIndex}),type:`button`,children:(0,T.jsx)(W,{})})]}),(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`folder_size_lifetime`)}),(0,T.jsx)(B,{children:f(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,T.jsx)(L,{children:(0,T.jsx)(pi,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:_?.directoryIndexSizeDays??b().directoryIndexSizeDays})})]}),(0,T.jsxs)(hr,{children:[(0,T.jsxs)(gr,{children:[(0,T.jsx)(R,{children:f(`directory_index_blacklist`)}),(0,T.jsx)(B,{children:f(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,T.jsx)(ji,{children:(_?.directoryIndexBlacklist??[]).map(e=>(0,T.jsxs)(Mi,{children:[(0,T.jsx)(Ni,{"aria-label":f(`directory_index_blacklist_rule`),onBlur:mo,onChange:t=>lr({from:e,value:t.target.value}),onFocus:()=>lr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),mo()):e.key===`Escape`&&lr(null)},spellCheck:!1,value:(tr?.from===e?tr.value:e)??``}),(0,T.jsx)(nn,{onClick:()=>_o(e),title:f(`remove`),type:`button`,children:(0,T.jsx)(i,{size:10})})]},e))}),(0,T.jsxs)(Fi,{children:[(0,T.jsx)(Ii,{"aria-label":f(`directory_index_blacklist_rule`),onChange:e=>ei(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ho())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:$r}),(0,T.jsxs)(S,{onClick:ho,type:`button`,children:[(0,T.jsx)(t,{size:13}),f(`add_the_rule`)]})]}),(0,T.jsxs)(Pi,{children:[(0,T.jsxs)(S,{onClick:vo,type:`button`,children:[(0,T.jsx)(p,{size:13}),f(`restore_defaults`)]}),(0,T.jsxs)(S,{onClick:()=>void go(),type:`button`,children:[(0,T.jsx)(c,{size:13}),f(`add_folder_2`)]})]})]})]}),!(_?.writeDirectoryIndex??b().writeDirectoryIndex)&&(0,T.jsx)(an,{lineHeight:1.6,padding:`9px 11px`,size:11,children:ir(f,r?.platform)})]}),(0,T.jsxs)(j,{ref:Q(`files`),children:[(0,T.jsx)(A,{note:`what_the_listings_include`,title:`files`}),(0,T.jsxs)(M,{children:[(0,T.jsxs)(F,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(R,{children:f(`show_hidden_files`)}),(0,T.jsxs)(B,{children:[f(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),m?.overridden&&(0,T.jsx)(ci,{disabled:h,onClick:()=>void Lo(null),type:`button`,children:f(`follow_system`)})]})]}),(0,T.jsxs)(L,{children:[(0,T.jsx)(fi,{$on:m?.showHidden??!1,children:m?.overridden?rr(f,m.showHidden):f(`follow_system`)}),(0,T.jsx)(U,{$on:m?.showHidden??!1,disabled:!m||h,onClick:()=>void Lo(!(m?.showHidden??!1)),title:f(`show_hidden_files`),type:`button`,children:(0,T.jsx)(W,{})})]})]}),Z&&(0,T.jsxs)(F,{children:[(0,T.jsx)(R,{children:f(`protected_operating_system_files`)}),(0,T.jsx)(H,{children:rr(f,m?.showSystem)})]})]}),Z&&(0,T.jsx)(Qi,{children:f(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,T.jsxs)(jr,{onClick:()=>kn(!0),type:`button`,children:[(0,T.jsx)(De,{size:13}),f(`open_source_attribution`)]})]}),(0,T.jsxs)(Mr,{"aria-label":f(`settings_sections`),onWheel:Za,ref:La,children:[(0,T.jsx)(Nr,{children:f(`sections`)}),(0,T.jsx)(Pr,{children:k.map(({id:e,label:t})=>(0,T.jsxs)(Fr,{$active:sa===e,"data-section":e,onClick:()=>Ya(e),type:`button`,children:[(0,T.jsx)(mr,{children:$n[t]}),(0,T.jsx)(`span`,{children:f(t)})]},e))}),(0,T.jsx)(Ir,{children:f(`changes_are_saved_as_you_make_them`)})]}),Dn&&(0,T.jsx)(w.Suspense,{fallback:null,children:(0,T.jsx)(Vn,{onClose:()=>kn(!1)})}),aa&&(0,T.jsx)(Zt,{confirmLabel:f(`restore_defaults`),message:f(`restore_section_to_its_defaults`,{section:f(aa.label)}),onCancel:()=>q(null),onConfirm:()=>{let e=aa;q(null),Qa(e.id)},open:!0,title:f(`restore_defaults`)}),G&&(0,gn.createPortal)((0,T.jsx)(Br,{children:(0,T.jsxs)(Vr,{"aria-modal":`true`,role:`dialog`,children:[(0,T.jsxs)(Hr,{children:[(0,T.jsx)(`h2`,{children:f(`software_update`)}),(0,T.jsx)(`p`,{children:P?.latest?f(`version_version`,{version:P.latest}):f(`preparing_the_update`)})]}),(0,T.jsx)(Ur,{children:f(`changelog`)}),G.changelog?(0,T.jsx)(Wr,{onClick:Kr,children:(0,T.jsx)(pe,{source:G.changelog})}):(0,T.jsx)(Gr,{children:G.phase===`changelog`?f(`loading_the_changelog`):f(`the_changelog_could_not_be_loaded`)}),(0,T.jsxs)(qr,{children:[(0,T.jsx)(`span`,{children:Rr(G,f)}),(0,T.jsx)(`span`,{children:zr(G)})]}),(0,T.jsx)(Jr,{children:(0,T.jsx)(Yr,{$percent:Math.max(0,Math.min(100,G.percent))})}),G.error&&(0,T.jsx)(V,{children:G.error}),(0,T.jsxs)(Xr,{children:[(G.phase===`changelog`||G.phase===`downloading`)&&(0,T.jsxs)(K,{onClick:()=>void Eo(),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`cancel`)]}),G.phase===`ready`&&(0,T.jsxs)(K,{onClick:()=>void Do(),type:`button`,children:[(0,T.jsx)(ie,{size:13}),f(`install_update`)]}),G.phase===`installing`&&(0,T.jsxs)(K,{disabled:!0,type:`button`,children:[(0,T.jsx)(p,{size:13}),f(`installing`)]}),(G.phase===`ready`||G.phase===`error`||G.phase===`cancelled`||G.phase===`installing`)&&(0,T.jsxs)(K,{onClick:()=>Zi(null),type:`button`,children:[(0,T.jsx)(i,{size:13}),f(`close`)]})]})]})}),document.body)]}):null}function nr({approvalMinutes:e,denialSeconds:t}){let n=he(),[r,i]=(0,w.useState)([]),[a,o]=(0,w.useState)(!1),[s,c]=(0,w.useState)(()=>Date.now());(0,w.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||c(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,w.useEffect)(()=>{let e=()=>void Ut().then(i,()=>i([]));if(e(),h.available)return h.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,w.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&Ut().then(i,()=>void 0)},[s,r]);let l=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await Gt(e,t,n))}finally{o(!1)}},d=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await Wt())}finally{o(!1)}}},te=async e=>{o(!0);try{i(await Bt(e))}finally{o(!1)}},ne=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),re=r.filter(e=>e.state===`allowed`||e.state===`denied`),ie=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,T.jsxs)($r,{children:[re.length>0&&(0,T.jsxs)(ti,{children:[(0,T.jsxs)(P,{children:[n(`devices`),` · `,re.length]}),(0,T.jsx)(ii,{disabled:a,onClick:()=>void d(),title:n(`share_access_clear_devices`),type:`button`,children:(0,T.jsx)(ee,{size:13})})]}),re.length===0&&(0,T.jsx)(ei,{children:n(`share_access_no_devices`)}),re.map(r=>(0,T.jsxs)(ni,{children:[(0,T.jsxs)(N,{children:[(0,T.jsx)(ai,{children:r.name||r.address||r.id}),(0,T.jsxs)(P,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,T.jsxs)(P,{title:ie(r),children:[ne(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:l(r.expiresAt)})]})]}),(0,T.jsxs)(ri,{children:[(0,T.jsx)(Xt,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,T.jsx)(ii,{disabled:a,onClick:()=>void te(r.id),title:n(`remove`),type:`button`,children:(0,T.jsx)(ee,{size:13})})]})]},r.id))]})}function rr(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function ir(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function ar(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function or({source:e}){let t=Xe(e.startsWith(`file:`)?e.slice(5):null);return(0,T.jsx)(Zi,{children:t?(0,T.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,T.jsx)(Dt,{name:e,size:16})})}function sr({path:e,active:t,onSelect:n,onRemove:r}){let a=he(),o=Ge(e),s=ut(o?null:e),c=o?e:s,l=We(e.split(/[?#]/)[0]);return(0,T.jsxs)(Di,{children:[(0,T.jsxs)(Ei,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,T.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,T.jsx)(`img`,{alt:``,src:c})),l&&(0,T.jsx)(Oi,{children:(0,T.jsx)(Pe,{size:11})})]}),(0,T.jsx)(G,{onClick:r,title:a(`remove`),type:`button`,children:(0,T.jsx)(i,{size:9})})]})}function cr({value:e,options:t,onChange:r,disabled:i}){let a=he(),[o,s]=(0,w.useState)(null),c=(0,w.useRef)(null);return(0,w.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(mi,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:i,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,T.jsx)(`span`,{children:lr(a,e)}),(0,T.jsx)(hi,{children:(0,T.jsx)(te,{size:11})})]}),o&&(0,gn.createPortal)((0,T.jsx)(gi,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,T.jsxs)(_i,{$active:t===e,"aria-selected":t===e,onClick:()=>{r(t),s(null)},role:`option`,type:`button`,children:[(0,T.jsx)(`span`,{children:lr(a,t)}),t===e&&(0,T.jsx)(n,{size:11})]},t))}),document.body)]})}function lr(e,t){return t===Xn?e(`system_default`):Zn[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let i=he();return(0,T.jsxs)(fr,{children:[(0,T.jsxs)(`h2`,{children:[(0,T.jsx)(mr,{children:$n[e]}),i(e),n&&(0,T.jsx)(C,{})]}),t&&(0,T.jsx)(`p`,{children:i(t)}),r&&(0,T.jsx)(pr,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,T.jsx)(p,{size:12})})]})}var ur=g.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,dr=g.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,j=g.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,fr=g.header`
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
`,pr=g.button`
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
`,mr=g.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,M=g.div`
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
`,hr=g.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,gr=g.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,_r=g.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,vr=g.button`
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
`,yr=g.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,br=g.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,xr=g.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,Sr=g.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,Cr=g.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,wr=g.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,Tr=g.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Er=g.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,Dr=g(nn)`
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
`,Or=g.button`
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
`,kr=g.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Ar=g(x)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,jr=g.button`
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
`,Mr=g.nav`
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
`,Nr=g.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${sn}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Pr=g.div`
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
`,Fr=g.button`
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

    ${({$active:e})=>e&&me`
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
`,Ir=g.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Lr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Rr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function zr(e){return e.total>0?`${Re(e.downloaded)} / ${Re(e.total)}`:e.downloaded>0?Re(e.downloaded):``}var Br=g.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Vr=g.div`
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
`,Hr=g.div`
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
`,Ur=g.span`
    margin-top: 4px;
    ${sn}
`,Wr=g.div`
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
`,Gr=g.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Kr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),de(t.href))}var qr=g.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Jr=g.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Yr=g.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Xr=g.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Zr=g.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Qr=g.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,$r=g.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,ei=g.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,ti=g.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,ni=g.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ri=g.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,ii=g(nn)`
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
`,N=g.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ai=g.span`
    color: var(--text-primary);
    font-size: 12px;
`,P=g.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,oi=g(x)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,si=g(x)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,F=g.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,I=g.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,L=g.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,R=g.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,z=g.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,B=g.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,V=g.span`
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
`,H=g.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ci=g.button`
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
`,li=g(x)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ui=g(S)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,di=g.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,fi=g.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,U=g.button`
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
`,W=g.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,pi=g(x)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,mi=g.button`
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
`,hi=g.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,gi=g.div`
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
`,_i=g.button`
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
`,vi=g.span`
    position: relative;
    display: inline-flex;
`,yi=g.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,bi=g.button`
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
`,xi=g($t)`
    width: 150px;
`,Si=g.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,Ci=g.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,wi=g.span`
    ${sn}
    letter-spacing: 0.1em;
`,Ti=g.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ei=g.button`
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
`,Di=g.div`
    position: relative;
    width: 102px;
    height: 58px;
`,G=g.button`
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
`,Oi=g.span`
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
`,ki=g.button`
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
`,Ai=g.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,ji=g.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Mi=g.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Ni=g.input`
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
`,Pi=g.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Fi=g.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Ii=g(en)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Li=g.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ri=g.button`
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
`,zi=g(x)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Bi=g.div`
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
`,Vi=g.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Hi=g.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Ui=g.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Wi=g.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Gi=g.button`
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
`,Ki=g.button`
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
`,qi=g.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Ji=g.button`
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
`,Yi=g.span`
    font-size: 10px;
    color: #fbbf24;
`,K=g(S)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Xi=g.button`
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
`,Zi=g.span`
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
`,Qi=g.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,$i=g.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,ea=g.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,ta=g.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${Te}
`,na=g.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,ra=g.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,ia=g.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{tr as SettingsView};