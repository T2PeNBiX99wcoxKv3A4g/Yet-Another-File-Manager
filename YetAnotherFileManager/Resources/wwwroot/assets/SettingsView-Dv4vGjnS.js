const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-DBlFtW_C.js","assets/panel-BdA7hLwv.js","assets/scrollbars-Xjvn2h10.js","assets/scrollbars-BTXygTQ6.css","assets/dialog-BGutcUP4.js"])))=>i.map(i=>d[i]);
import{Bt as e,D as t,Dt as n,F as r,G as i,Gt as a,Ht as o,It as s,J as c,Jt as l,Kt as ee,L as u,Nt as te,O as ne,Qt as re,Rt as ie,St as d,T as ae,Tt as f,Ut as oe,V as se,Vt as ce,Wt as le,Xt as ue,Y as de,Yt as fe,Z as pe,_n as me,bn as p,cn as he,ct as ge,fn as m,ft as _e,gn as h,hn as g,it as ve,k as ye,ln as be,lt as xe,mt as Se,ot as Ce,pt as we,q as Te,qt as Ee,r as _,s as De,sn as Oe,st as ke,t as Ae,ut as je,v as Me,vt as Ne,wt as v,xt as Pe,yt as Fe}from"./panel-BdA7hLwv.js";import{Dt as Ie,G as Le,Gt as Re,Ht as ze,It as Be,Lt as Ve,Mt as He,X as Ue,Y as y,Z as We,Zt as Ge,_t as Ke,a as b,b as qe,c as Je,dt as Ye,f as Xe,ht as Ze,kt as Qe,mt as $e,n as et,nt as tt,ot as nt,pt as rt,q as it,rt as x,s as at,ut as ot,vt as st,wt as ct,yt as lt}from"./scrollbars-Xjvn2h10.js";import{B as ut,G as dt,H as ft,J as pt,P as mt,R as S,U as ht,V as gt,Z as _t,ct as vt,d as yt,i as bt,lt as xt,nt as St,q as Ct,z as wt}from"./files-VJ5wyr_b.js";import{A as Tt,C as Et,F as Dt,I as Ot,L as kt,M as At,N as jt,P as Mt,a as Nt,b as Pt,d as Ft,i as It,j as Lt,k as Rt,t as zt,x as Bt,y as Vt}from"./main-icr46b2h.js";import{A as Ht,B as Ut,F as Wt,I as Gt,J as Kt,K as qt,M as Jt,P as Yt,V as Xt,W as Zt,X as Qt,Y as $t,a as en,b as tn,c as nn,g as rn,h as an,i as on,j as sn,l as cn,n as ln,v as un,x as dn}from"./share-4RAmcWkW.js";import{t as fn}from"./textSearch-DRrkhTD1.js";var C=p(me(),1),pn=Ge();async function mn(){return m.available?(await m.request(`app.tags`)).tags:[]}async function hn(e){return!m.available||!e?!1:(await m.request(`app.tags.delete`,{name:e})).ok}async function gn(e,t){return!m.available||!e?[]:(await m.request(`app.tags.create`,{name:e,color:t})).tags}async function _n(e,t){return!m.available||!e?!1:(await m.request(`app.tags.color`,{name:e,color:t})).ok}async function vn(e,t){return!m.available||!e||!t?!1:(await m.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var w=be(),T=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],yn=5256e3,E=1;function bn({minutes:e,disabled:t,onChange:n}){let r=he(),[i,a]=(0,C.useState)(()=>xn(e)),[o,s]=(0,C.useState)(()=>Sn(e,xn(e))),[c,l]=(0,C.useState)(!1);(0,C.useEffect)(()=>{if(c)return;let t=xn(e);a(t),s(Sn(e,t))},[e,c]);let ee=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(yn,Math.max(E,r*e.minutes)))};return(0,w.jsxs)(Cn,{children:[(0,w.jsx)(wn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(yn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),ee(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,w.jsx)(Le,{disabled:t,onChange:e=>{let t=T.find(t=>t.id===e)??T[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),ee(t,r)},options:T.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function xn(e){for(let t=T.length-1;t>=0;t--)if(e%T[t].minutes===0)return T[t];return T[0]}function Sn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var Cn=h.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,wn=h(y)`
    width: 72px;
    font-size: 12px;
`;function Tn({value:e,fonts:n,defaultLabel:r,sample:i,disabled:a,onChange:o}){let s=he(),[c,l]=(0,C.useState)(null),[ee,u]=(0,C.useState)(``),te=(0,C.useRef)(null),ne=(0,C.useRef)(null),re=(0,C.useMemo)(()=>{let e=ee.trim().toLowerCase();return e.length===0?n:n.filter(t=>t.toLowerCase().includes(e))},[n,ee]);rt(te,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,C.useEffect)(()=>{c&&ne.current?.focus()},[c]);let ie=()=>{if(c){l(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;u(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},d=e=>{o(e),l(null)};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(En,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ie,ref:te,type:`button`,children:[(0,w.jsx)(Dn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??r}),(0,w.jsx)(On,{children:`▾`})]}),c&&(0,pn.createPortal)((0,w.jsxs)(kn,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,w.jsxs)(An,{children:[(0,w.jsx)(f,{size:12}),(0,w.jsx)(D,{onChange:e=>u(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:ee})]}),(0,w.jsxs)(jn,{children:[(0,w.jsxs)(Mn,{$active:!e,"aria-selected":!e,onClick:()=>d(null),role:`option`,type:`button`,children:[(0,w.jsxs)(Nn,{children:[r,` `,(0,w.jsx)(Fn,{children:s(`default_2`)})]}),!e&&(0,w.jsx)(t,{size:11})]}),re.map(n=>(0,w.jsxs)(Mn,{$active:e===n,"aria-selected":e===n,onClick:()=>d(n),role:`option`,type:`button`,children:[(0,w.jsxs)(O,{children:[(0,w.jsx)(Nn,{children:n}),(0,w.jsx)(Pn,{style:{fontFamily:`"${n}"`},children:i})]}),e===n&&(0,w.jsx)(t,{size:11})]},n)),re.length===0&&(0,w.jsx)(In,{children:s(`no_matching_font`)})]})]}),document.body)]})}var En=h.button`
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
`,Dn=h.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,On=h.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,kn=h.div`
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
`,An=h.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,D=h.input`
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
`,jn=h.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,Mn=h.button`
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
`,O=h.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Nn=h.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Pn=h.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Fn=h.span`
    color: var(--text-muted);
    font-size: 10px;
`,In=h.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Ln=(0,C.lazy)(()=>zt(()=>import(`./AttributionDialog-DBlFtW_C.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3,4]))),Rn=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),zn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Bn=`globalHotkey`,Vn=[...zn,{id:Bn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Hn=`en`,Un=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Wn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Gn=new Date(2026,10,5,16,8).getTime(),Kn=`system`,qn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Jn=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),Yn={application:(0,w.jsx)(pe,{size:13}),share_access:(0,w.jsx)(n,{size:13}),startup:(0,w.jsx)(Pe,{size:13}),fonts:(0,w.jsx)(de,{size:13}),time_format:(0,w.jsx)(ye,{size:13}),updates:(0,w.jsx)(v,{size:13}),colors:(0,w.jsx)(Se,{size:13}),background:(0,w.jsx)(Fe,{size:13}),safety:(0,w.jsx)(xe,{size:13}),tags:(0,w.jsx)(te,{size:13}),files_view:(0,w.jsx)(ge,{size:13}),context_menu:(0,w.jsx)(je,{size:13}),shortcuts:(0,w.jsx)(Ce,{size:13}),memory:(0,w.jsx)(u,{size:13}),overview:(0,w.jsx)(_e,{size:13}),gallery:(0,w.jsx)(ae,{size:13}),icons:(0,w.jsx)(ve,{size:13}),icons_by_extension:(0,w.jsx)(Te,{size:13}),folder_index:(0,w.jsx)(we,{size:13}),files:(0,w.jsx)(i,{size:13})},Xn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function Zn({appInfo:n,focusSection:i,onSettingsChanged:u,find:te,onSearchMatches:ae}){let f=he(),[de,me]=(0,C.useState)([]),[p,ge]=(0,C.useState)(null),[m,_e]=(0,C.useState)(!1),[h,g]=(0,C.useState)(null),ve=re(st(h?.themeMode)),[ye,be]=(0,C.useState)(``),[xe,Se]=(0,C.useState)(`file`),[Ce,Te]=(0,C.useState)(!1),[_,De]=(0,C.useState)(null),[Ae,je]=(0,C.useState)(!1),[Fe,Ve]=(0,C.useState)(Rt),[Ue,y]=(0,C.useState)(!1),[Ge,Ye]=(0,C.useState)(null),[rt,it]=(0,C.useState)(null),[vt,xt]=(0,C.useState)(null),[zt,Gt]=(0,C.useState)(!1),[an,cn]=(0,C.useState)(null),[ln,un]=(0,C.useState)(!1),[T,yn]=(0,C.useState)(null),[E,xn]=(0,C.useState)(null),[Sn,Cn]=(0,C.useState)(``),[wn,En]=(0,C.useState)(!1),[Dn,On]=(0,C.useState)([]),[kn,An]=(0,C.useState)(null),[D,jn]=(0,C.useState)(!1),[Mn,O]=(0,C.useState)(null),[Nn,Pn]=(0,C.useState)(``),[Fn,In]=(0,C.useState)(Vt),[zn,qn]=(0,C.useState)(null),[Zn,ar]=(0,C.useState)(null),[cr,lr]=(0,C.useState)(``),[Yr,Xr]=(0,C.useState)(``),[Zr,Qr]=(0,C.useState)(null),[$r,ei]=(0,C.useState)({}),[N,ti]=(0,C.useState)(null),[P,ui]=(0,C.useState)(null),[di,fi]=(0,C.useState)(!1),[pi,Ci]=(0,C.useState)(null),[G,qi]=(0,C.useState)(null),[ta,q]=(0,C.useState)(null),na=(0,C.useRef)(!1),[ra,ia]=(0,C.useState)(k[0].id),[aa,oa]=(0,C.useState)([]),[sa,ca]=(0,C.useState)(null),[la,ua]=(0,C.useState)(``),[da,fa]=(0,C.useState)(!1),[pa,ma]=(0,C.useState)(null),[ha,ga]=(0,C.useState)(null),[_a,va]=(0,C.useState)(``),[ya,ba]=(0,C.useState)(null),[xa,Sa]=(0,C.useState)(null),[Ca,wa]=(0,C.useState)(null),[Ta,Ea]=(0,C.useState)(!1),[Da,Oa]=(0,C.useState)(``),ka=(0,C.useRef)(null),Aa=(0,C.useRef)({}),ja=(0,C.useRef)(null),Ma=h!==null,J=(0,C.useRef)(null),Y=(0,C.useRef)(0),Na=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=h?.defaultView??bt(),Pa=h?.themePresets??[],Z=n?.platform===`windows`,Fa=new Set(h?.contextMenuHidden??[]),Ia=sn(Z),La=Ia.filter(e=>e.scope!==`folder`&&!Fa.has(e.id)),Ra=Z?rt?rt.registered&&rt.pathMatches:!1:h?.archiveHandler??S().archiveHandler,za=rt?.registered??h?.archiveHandler??S().archiveHandler,Ba=Z?vt?vt.registered&&vt.pathMatches:!1:h?.defaultFileManager??S().defaultFileManager,Va=Z?Fe.registered&&Fe.pathMatches:h?.linksEnabled??S().linksEnabled;fn(ka,te??null,`section`,ae??(()=>void 0),[h]),(0,C.useEffect)(()=>{if(!Ma)return;let e=ka.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=k[0].id,a=i;for(let{id:e}of k){let t=Aa.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?ia(a):ia(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of k){let t=Aa.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[Ma]);let Q=e=>t=>{Aa.current[e]=t},Ha=()=>{if(Y.current!==0)return;let e=()=>{let t=ka.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?k[n.index]?.id:void 0,i=r?Aa.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let ee=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*ee,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},Ua=e=>{let t=ka.current,n=Aa.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(Na(),et(t),ia(e)):(et(t),J.current={index:k.findIndex(t=>t.id===e),top:r},ia(e),Ha())};(0,C.useEffect)(()=>{if(!Ma)return;let e=ja.current,t=e?.querySelector(`[data-section="${ra}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[ra,Ma]),(0,C.useEffect)(()=>{if(!Ma)return;let e=ka.current;if(!e)return;let t=()=>{Na(),et(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&ja.current?.contains(t)||Na()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||ja.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||ja.current?.contains(r))||Jn.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),Na(),et(e)}},[Ma]);let Wa=(0,C.useRef)(0),Ga=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Wa.current)return;Wa.current=r+220;let i=J.current?.index??k.findIndex(e=>e.id===ra),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&Ua(k[a].id)};(0,C.useEffect)(()=>{Ma&&i&&Ua(i)},[i,Ma]),(0,C.useEffect)(()=>{Oe().then(e=>me(e.available),()=>me([]))},[]),(0,C.useEffect)(()=>{Nt().then(oa,()=>oa([]))},[]),(0,C.useEffect)(()=>{At().then(Sa,()=>Sa(null))},[]),(0,C.useEffect)(()=>{o().then(ui,()=>void 0)},[]),(0,C.useEffect)(()=>{yt().then(ge,()=>ge(null)),ht().then(g,()=>g(null)),Lt().then(Ve,()=>Ve(Rt)),wt().then(it,()=>it(null)),ut().then(xt,()=>xt(null)),mn().then(On,()=>On([]))},[]),(0,C.useEffect)(()=>{let e=()=>{document.hidden||Tt().then(De,()=>De(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!h)return;let t={...h,...e},n=Object.keys(e);n.every(e=>t[e]===h[e])||(g(t),n.some(e=>Rn.has(e)&&t[e]!==h[e])&&St(),g(await Ct(t)),u())},Ka=async e=>{if(!h)return;if(e===`startup`){await Zo(`none`),await $({startHidden:!1});return}let t=Xn[e];if(!t?.length)return;let n=await ft(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},qa=e=>e?h?.backgroundLooks[e]??null:null,Ja=e=>{let t=qa(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},Ya=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Xa=e=>{h&&$({backgroundSource:e,backgroundLooks:Ya(h),...Ja(e)})},Za=e=>{h&&$({...e,backgroundLooks:Ya({...h,...e})})},Qa=()=>{if(!h)return;let e={...h.backgroundLooks};h.backgroundSource&&delete e[h.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},$a=async e=>{let t=await Yt(e);if(!t||!h)return;let n=h.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:Ya(h),...Ja(r)})},eo=async()=>{let e=Da.trim();if(!h||!Be(e))return;let t=h.backgroundCustom,n=`url:${e}`;Oa(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:Ya(h),...Ja(n)})},to=e=>{if(!h)return;let t=h.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:h.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:Ya(h),...Ja(null)}:{}})},no=async()=>{if(!h)return;let e=await Wt();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;h.protectedPaths.includes(r)||await $({protectedPaths:[...h.protectedPaths,r]})},ro=()=>{let e=cr.trim();h&&e&&!h.protectedPaths.includes(e)&&(lr(``),$({protectedPaths:[...h.protectedPaths,e]}))},io=()=>{if(!h||!zn)return;let e=zn.value.trim(),t=zn.from;qn(null),e.length!==0&&e!==t&&$({protectedPaths:h.protectedPaths.map(n=>n===t?e:n)})},ao=e=>{h&&$({protectedPaths:h.protectedPaths.filter(t=>t!==e)})},oo=async()=>{let e=await gt();e.length>0&&await $({protectedPaths:e})},so=()=>{if(!h||!Zn)return;let e=Zn.value.trim(),t=Zn.from;ar(null),e&&e!==t&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.map(n=>n===t?e:n)})},co=()=>{let e=Yr.trim();h&&e&&!h.directoryIndexBlacklist.includes(e)&&(Xr(``),$({directoryIndexBlacklist:[...h.directoryIndexBlacklist,e]}))},lo=async()=>{if(!h)return;let e=await Wt();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;h.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...h.directoryIndexBlacklist,r]})},uo=e=>{h&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.filter(t=>t!==e)})},fo=async()=>{let e=await ft();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},po=()=>{if(!h||Zr===null)return;let e=Zr.trim()||S().timeFormatPattern;Qr(null),e!==h.timeFormatPattern&&$({timeFormatPattern:e})},mo=Ke(h?.accentColor,$e),ho=Ke(h?.secondaryColor,Ze),go=(e,t)=>{h&&(Bt(e),Bt(t),$({accentColor:e,secondaryColor:t}))},_o=async()=>{fi(!0),Ci(null);try{ui(await ce())}catch{Ci(f(`could_not_check_for_updates`))}finally{fi(!1)}},vo=async()=>{na.current=!1,Ci(null),qi({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await fe();e.ok||yo(e.error??``)}catch(e){yo(Ie(e))}},yo=e=>qi(t=>t&&{...t,phase:`error`,error:e}),bo=()=>{qi(null),e().catch(e=>Ci(Ie(e)))},xo=async()=>{qi(e=>e&&{...e,phase:`installing`});try{let e=await oe();e.ok||yo(e.error??f(`the_update_failed`))}catch(e){yo(Ie(e))}};(0,C.useEffect)(()=>a(e=>qi(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,C.useEffect)(()=>le(e=>qi(t=>t&&{...t,changelog:e.text})),[]),(0,C.useEffect)(()=>{G?.phase!==`ready`||na.current||(na.current=!0,xo())},[G?.phase]);let So=async()=>{if(!h||!N)return;let e=N.name.trim()||`${N.accent.toUpperCase()} / ${N.secondary.toUpperCase()}`,t=[...h.themePresets,{name:e,accent:N.accent,secondary:N.secondary}];ti(null),await $({themePresets:t})},Co=async e=>{h&&await $({themePresets:h.themePresets.filter((t,n)=>n!==e)})},wo=async()=>{let e=Nn.trim();if(e&&!D){jn(!0),O(null);try{On(await gn(e,Fn)),Pn(``)}catch{O(f(`could_not_add_the_tag`))}finally{jn(!1)}}},To=async(e,t)=>{On(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await _n(e,t)||O(f(`could_not_change_the_tag_s_color`))},Eo=async e=>{if(D)return;jn(!0),O(null);let t=await hn(e);On(await mn()),t||O(`"${e}" is still used by a folder whose index could not be updated.`),jn(!1)},Do=async()=>{let e=kn;if(!e||D)return;let t=e.value.trim();t.length===0||t===e.name?An(null):(jn(!0),O(null),await vn(e.name,t)?(On(await mn()),An(null)):O(`Could not rename "${e.name}".`),jn(!1))},Oo=async e=>{let t=new Set(X.columns??bt().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=qe.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},ko=async e=>{if(!h)return;let t=h.contextMenuHidden.includes(e)?h.contextMenuHidden.filter(t=>t!==e):[...h.contextMenuHidden,e];await $({contextMenuHidden:t})},Ao=async()=>{if(Ue)return;let e=!Va;y(!0),Ye(null);try{let t=await Dt(e),n=t.registered&&t.pathMatches;Ve(t),g(e=>e&&{...e,linksEnabled:n}),u(),n!==e&&Ye(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Ye(`The request to Windows failed. Try again.`)}finally{y(!1)}},jo=async e=>{if(!m){_e(!0);try{ge(await mt(e)),u()}finally{_e(!1)}}},Mo=async()=>{if(ln||!h)return;let e=!Ba;un(!0),yn(null);try{let t=await pt(e);xt(t);let n=Z?t.registered&&t.pathMatches:e;g(e=>e&&{...e,defaultFileManager:n}),u(),Z&&n!==e&&yn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{yn(`The request to Windows failed. Try again.`)}finally{un(!1)}},No=async()=>{if(!zt){Gt(!0),cn(null);try{let e=await dt();it(e);let t=e.registered&&e.pathMatches;g(e=>e&&{...e,archiveHandler:t}),u(),t||cn(`Windows did not accept the archive registration. Try again.`)}catch{cn(`The request to Windows failed. Try again.`)}finally{Gt(!1)}}},Po=async()=>{if(!zt){Gt(!0),cn(null);try{let e=await _t();it(e),g(e=>e&&{...e,archiveHandler:!1}),u(),e.registered&&cn(`The registration is still there. Try turning it off again.`)}catch{cn(`The request to Windows failed. Try again.`)}finally{Gt(!1)}}},Fo=async(e,t)=>{if(!h)return;let n={...h.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,C.useEffect)(()=>{on().then(ma,()=>void 0)},[]);let Io=qt(h?.shortcuts),Lo=e=>e===Bn?Kt(h?.globalHotkey):Io[e],Ro=(0,C.useMemo)(()=>{let e=new Map;for(let{id:t}of Vn)for(let n of t===Bn?Kt(h?.globalHotkey):Io[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[Io,h?.globalHotkey]),zo=e=>{let t=new Set;for(let n of Lo(e))for(let r of Ro.get(n)??[]){if(r===e)continue;let n=Vn.find(e=>e.id===r);n&&t.add(f(n.label))}return[...t]},Bo=(e,t)=>{$(e===Bn?{globalHotkey:t.length>0?$t(t):null}:{shortcuts:{...h?.shortcuts,[e]:$t(t)}})},Vo=(e,t)=>{let n=[...Lo(e)];n.splice(t,1),Bo(e,n)};(0,C.useEffect)(()=>{if(!E)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Lo(E.action)];E.index>=0?t[E.index]=e:t.includes(e)||t.push(e),xn(null),Cn(``),Bo(E.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){xn(null),Cn(``);return}if(e(n.key)){E.action===`openInNewTab`?t(Ut(n)):Cn(Ut(n));return}let r=Ut(n);r&&t(r)},r=t=>{e(t.key)&&Cn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[E,h]);let Ho=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},Uo=(e,t)=>{let n=t??$r[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};ei(t=>({...t,[e]:void 0})),$(i)},Wo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;ca(null),await $({sharePortMode:`custom`,sharePort:n}),await dn(n,`custom`)},Go=async e=>{let t=e===`custom`,n=t?h?.sharePort??S().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await dn(n,t?`custom`:`random`)};(0,C.useEffect)(()=>{en().then(fa,()=>void 0)},[]);let Ko=async()=>{la.length!==0&&(fa(await tn(la)),ua(``))},qo=async()=>{fa(await tn(null))},Jo=async()=>{let e=await Yt([`.pfx`,`.p12`]);e&&(ga(e),va(``),ba(null))},Yo=async()=>{if(ha)try{ma(await nn(ha,_a.length>0?_a:null)),ga(null),va(``),ba(null)}catch(e){ba(Ie(e))}},Xo=async()=>{try{ma(await rn()),ba(null)}catch(e){ba(Ie(e))}},Zo=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;Ea(!0),wa(null);try{let e=await Ot(t);Sa(e),wa(e.error),e.error||await $({startupMode:t})}finally{Ea(!1)}},Qo=async e=>{await $({galleryRoots:e.length>0?e:null})},$o=async()=>{let e=await Wt(),t=h?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await Qo([...t,e])},es=async()=>{let e=ye.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await Fo(e,xe),be(``))},ts=async(e,t)=>{let n={...h?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return h?(0,w.jsxs)(or,{children:[(0,w.jsxs)(sr,{ref:ka,children:[(0,w.jsxs)(j,{ref:Q(`application`),children:[(0,w.jsx)(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>q({id:`application`,label:`application`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:f(`version`)}),(0,w.jsx)(H,{children:n?`v${n.version}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:f(`platform`)}),(0,w.jsx)(H,{children:n?.platform??`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`language`)}),(0,w.jsx)(B,{children:f(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(ir,{disabled:!h,onChange:e=>void $({language:e}),options:[Kn,...de.length>0?de:[Hn]],value:h?.language??Hn})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`picker_window_size`)}),(0,w.jsx)(B,{children:f(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(li,{inputMode:`numeric`,onBlur:e=>Uo(`width`,e.currentTarget.value),onChange:e=>ei(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:$r.width??String(h?.pickerWindowWidth??S().pickerWindowWidth)}),(0,w.jsx)(H,{children:`×`}),(0,w.jsx)(li,{inputMode:`numeric`,onBlur:e=>Uo(`height`,e.currentTarget.value),onChange:e=>ei(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:$r.height??String(h?.pickerWindowHeight??S().pickerWindowHeight)})]})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`windows_properties`)}),(0,w.jsx)(B,{children:f(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:h?.systemPropertiesSheet??S().systemPropertiesSheet,disabled:!h,onClick:()=>void $({systemPropertiesSheet:!h?.systemPropertiesSheet}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`web_server_port`)}),(0,w.jsx)(B,{children:f(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Le,{disabled:!h,onChange:e=>void Go(e),options:[{value:`random`,label:f(`random`)},{value:`custom`,label:f(`custom_port`)}],value:h?.sharePortMode??S().sharePortMode,width:160})})]}),h?.sharePortMode===`custom`&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`custom_port`)}),(0,w.jsx)(B,{children:f(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(li,{inputMode:`numeric`,onBlur:e=>void Wo(e.currentTarget.value),onChange:e=>ca(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:sa??(h?.sharePort?String(h.sharePort):``)})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`link_paths`)}),(0,w.jsx)(B,{children:f(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Le,{disabled:!h,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:f(`relative`)},{value:`absolute`,label:f(`absolute`)}],value:h?.linkPathMode??S().linkPathMode,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`open_yafm_links`)}),(0,w.jsx)(B,{children:f(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Fe.registered&&!Fe.pathMatches&&(0,w.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Fe.registeredPath??`?`})}),Ge&&(0,w.jsx)(V,{children:Ge})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ci,{$on:Va,children:f(Va?`active`:`off`)}),(0,w.jsx)(U,{$on:Va,disabled:Ue,onClick:()=>void Ao(),title:f(Va?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`use_as_the_default_file_manager`)}),(0,w.jsx)(B,{children:f(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),vt?.registered&&!vt.pathMatches&&(0,w.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:vt.registeredPath??`?`})}),T&&(0,w.jsx)(V,{children:T})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ci,{$on:Ba,children:f(Ba?`active`:`off`)}),(0,w.jsx)(U,{$on:Ba,disabled:!h||ln,onClick:()=>void Mo(),title:f(Ba?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`open_archives_with_this_app`)}),(0,w.jsx)(B,{children:f(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,w.jsx)(B,{children:f(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),rt?.registered&&!rt.pathMatches&&(0,w.jsx)(V,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:rt.registeredPath??`?`})}),an&&(0,w.jsx)(V,{children:an})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ci,{$on:Ra,children:f(Ra?`active`:`off`)}),(0,w.jsxs)(K,{disabled:!h||zt||Ra,onClick:()=>void No(),type:`button`,children:[(0,w.jsx)(Me,{size:13}),f(`register`)]}),n?.platform===`windows`&&(0,w.jsxs)(K,{onClick:()=>void l(`ms-settings:defaultapps`),type:`button`,children:[(0,w.jsx)(pe,{size:13}),f(`default_apps`)]}),(0,w.jsxs)(oi,{disabled:!h||zt||!za,onClick:()=>void Po(),type:`button`,children:[(0,w.jsx)(r,{size:13}),f(`unregister`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`reopen_the_tabs_that_were_open`)}),(0,w.jsx)(B,{children:f(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,w.jsx)(U,{$on:h?.restoreTabs??S().restoreTabs,disabled:!h,onClick:()=>void $({restoreTabs:!h?.restoreTabs}),type:`button`,children:(0,w.jsx)(W,{})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`share-access`),children:[(0,w.jsx)(A,{note:`share_access_note`,title:`share_access`,onReset:()=>q({id:`share-access`,label:`share_access`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`share_access_require_approval`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`share_access_note`)})]}),(0,w.jsx)(U,{$on:h?.shareAccessEnabled??S().shareAccessEnabled,disabled:!h,onClick:()=>void $({shareAccessEnabled:!(h?.shareAccessEnabled??S().shareAccessEnabled)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(I,{children:(0,w.jsx)(R,{children:f(`share_access_approval_minutes`)})}),(0,w.jsx)(L,{children:(0,w.jsx)(ni,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:h?.shareApprovalMinutes??S().shareApprovalMinutes})})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(I,{children:(0,w.jsx)(R,{children:f(`share_access_denial_seconds`)})}),(0,w.jsx)(L,{children:(0,w.jsx)(ni,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:h?.shareDenialSeconds??S().shareDenialSeconds})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(z,{children:(0,w.jsx)(R,{children:f(`password`)})}),(0,w.jsx)(B,{children:f(`share_access_password_note`)}),da&&(0,w.jsx)(B,{children:f(`share_access_password_is_set`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ri,{autoComplete:`new-password`,onChange:e=>ua(e.target.value),placeholder:f(`password`),type:`password`,value:la}),(0,w.jsxs)(K,{disabled:la.length===0,onClick:()=>void Ko(),type:`button`,children:[(0,w.jsx)(t,{size:13}),f(`save`)]}),da&&(0,w.jsxs)(oi,{onClick:()=>void qo(),type:`button`,children:[(0,w.jsx)(r,{size:13}),f(`clear`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`share_access_https`)}),(0,w.jsx)(B,{children:f(`share_access_https_note`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ci,{$on:h?.shareHttps??S().shareHttps,children:h?.shareHttps?f(`active`):f(`off`)}),(0,w.jsx)(U,{$on:h?.shareHttps??S().shareHttps,disabled:!h,onClick:()=>void $({shareHttps:!(h?.shareHttps??S().shareHttps)}),title:h?.shareHttps?f(`share_access_https_off`):f(`share_access_https_on`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`share_access_certificate`)}),(0,w.jsx)(B,{children:pa?`${pa.subject} · ${f(`share_access_expires`)}: ${new Date(pa.expiresAt).toLocaleString()}`:f(`share_access_certificate_self_signed`)}),pa&&(0,w.jsx)(B,{children:pa.selfSigned?f(`share_access_certificate_self_signed`):f(`share_access_certificate_imported`)}),ya&&(0,w.jsx)(V,{children:ya})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(x,{onClick:()=>void Jo(),type:`button`,children:f(`share_access_import_certificate`)}),(0,w.jsx)(x,{onClick:()=>void Xo(),type:`button`,children:f(`share_access_reset_certificate`)})]})]}),ha&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`password`)}),(0,w.jsx)(B,{children:ha})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ri,{autoComplete:`off`,onChange:e=>va(e.target.value),placeholder:f(`password`),type:`password`,value:_a}),(0,w.jsx)(x,{onClick:()=>void Yo(),type:`button`,children:f(`ok`)}),(0,w.jsx)(x,{onClick:()=>ga(null),type:`button`,children:f(`cancel`)})]})]}),(0,w.jsx)(F,{children:(0,w.jsxs)(I,{children:[(0,w.jsx)(z,{children:(0,w.jsx)(R,{children:f(`devices`)})}),(0,w.jsx)(B,{children:f(`share_access_devices_note`)})]})}),(0,w.jsx)(Qn,{approvalMinutes:h?.shareApprovalMinutes??S().shareApprovalMinutes,denialSeconds:h?.shareDenialSeconds??S().shareDenialSeconds})]})]}),(0,w.jsxs)(j,{ref:Q(`startup`),children:[(0,w.jsx)(A,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>q({id:`startup`,label:`startup`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`start_with_the_computer`)}),(0,w.jsx)(B,{children:f(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),Ca&&(0,w.jsx)(V,{children:Ca}),xa&&!xa.supported&&(0,w.jsx)(V,{children:f(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Le,{disabled:!h||Ta||xa!==null&&!xa.supported,onChange:e=>void Zo(e),options:[{value:`none`,label:f(`none`)},{value:`shortcut`,label:f(`shortcut`)},{value:`task`,label:f(`scheduled_task`)}],value:xa?.mode??h?.startupMode??S().startupMode,width:170})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`start_hidden_in_the_tray`)}),(0,w.jsx)(B,{children:f(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:h?.startHidden??S().startHidden,disabled:!h,onClick:()=>void $({startHidden:!h?.startHidden}),type:`button`,children:(0,w.jsx)(W,{})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`fonts`),children:[(0,w.jsx)(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>q({id:`fonts`,label:`fonts`})}),(0,w.jsxs)(M,{children:[It.map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(e.label)}),(0,w.jsx)(B,{children:f(`falls_back_to_font_until_another_family_is_chosen`,{font:f(e.fallback)})})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Tn,{defaultLabel:f(e.fallback),disabled:!h,fonts:aa,onChange:t=>void ts(e.id,t),sample:e.sample,value:h?.fonts?.[e.id]??null})})]},e.id)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`reset`)}),(0,w.jsx)(B,{children:f(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,w.jsx)(v,{size:13}),f(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`time`),children:[(0,w.jsx)(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>q({id:`time`,label:`time_format`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(dr,{children:[(0,w.jsxs)(fr,{children:[(0,w.jsx)(R,{children:f(`format`)}),(0,w.jsx)(B,{children:f(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,w.jsx)(Ni,{children:Wn.map(e=>(0,w.jsx)(Pi,{$active:(h?.timeFormat??S().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:f(e.label)},e.id))}),(h?.timeFormat??S().timeFormat)===`custom`&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Fi,{"aria-label":f(`pattern`),onBlur:po,onChange:e=>Qr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),po()):e.key===`Escape`&&Qr(null)},spellCheck:!1,value:Zr??h?.timeFormatPattern??S().timeFormatPattern}),(0,w.jsx)(B,{children:f(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,w.jsxs)(Ii,{children:[(0,w.jsx)(`span`,{children:f(`preview`)}),(0,w.jsx)(`code`,{children:He(Gn,h?.timeFormat,Zr??h?.timeFormatPattern)})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`relative_times`)}),(0,w.jsx)(B,{children:f(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ci,{$on:h?.relativeTime??S().relativeTime,children:h?.relativeTime??S().relativeTime?f(`active`):f(`off`)}),(0,w.jsx)(U,{$on:h?.relativeTime??S().relativeTime,disabled:!h,onClick:()=>void $({relativeTime:!(h?.relativeTime??S().relativeTime)}),title:f(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`switch_to_the_full_time_after`)}),(0,w.jsx)(B,{children:f(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(bn,{disabled:!(h?.relativeTime??S().relativeTime),minutes:h?.relativeTimeWindowMinutes??S().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`updates`),children:[(0,w.jsx)(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:f(`current_version`)}),(0,w.jsx)(H,{children:n?`v${n.version}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:f(`latest_version`)}),(0,w.jsx)(H,{children:P?`v${P.latest}`:`—`})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:P?P.available?f(`version_version_is_available`,{version:P.latest}):f(`you_are_on_the_latest_version`):f(`not_checked_yet`)}),(0,w.jsx)(B,{children:P?.available?f(`the_installer_downloads_installs_itself_and_closes_the_app`):f(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,w.jsxs)(L,{children:[P?.available&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(K,{onClick:()=>void Ee(),type:`button`,children:[(0,w.jsx)(ke,{size:13}),f(`open_release_page`)]}),Z&&(0,w.jsxs)(K,{disabled:G!==null,onClick:()=>void vo(),type:`button`,children:[(0,w.jsx)(se,{size:13}),f(`download_and_install`)]})]}),(0,w.jsxs)(K,{disabled:di||G!==null,onClick:()=>void _o(),type:`button`,children:[(0,w.jsx)(v,{size:13}),f(di?`checking`:`check_for_updates`)]}),(0,w.jsxs)(K,{onClick:()=>void ee(),type:`button`,children:[(0,w.jsx)(c,{size:13}),f(`open_log_folder`)]}),(0,w.jsxs)(K,{onClick:()=>void jt(),type:`button`,children:[(0,w.jsx)(c,{size:13}),f(`open_crash_dumps`)]})]})]}),pi&&(0,w.jsx)(F,{children:(0,w.jsx)(V,{children:pi})})]})]}),(0,w.jsxs)(j,{ref:Q(`colors`),children:[(0,w.jsx)(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>q({id:`colors`,label:`colors`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(dr,{children:[(0,w.jsxs)(fr,{children:[(0,w.jsx)(R,{children:f(`theme`)}),(0,w.jsx)(B,{children:f(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,w.jsx)(Ni,{children:Un.map(e=>(0,w.jsx)(Pi,{$active:(h?.themeMode??S().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:f(e.label)},e.id))})]}),(0,w.jsxs)(dr,{children:[(0,w.jsxs)(fr,{children:[(0,w.jsx)(R,{children:f(`presets`)}),(0,w.jsx)(B,{children:f(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,w.jsxs)(pr,{children:[Xe.map(e=>(0,w.jsxs)(mr,{$on:mo.toLowerCase()===e.accent&&ho.toLowerCase()===e.secondary,onClick:()=>go(e.accent,e.secondary),title:`${f(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(hr,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(gr,{}),(0,w.jsx)(_r,{}),(0,w.jsx)(vr,{style:{background:e.accent}}),(0,w.jsx)(yr,{style:{background:e.secondary}}),(0,w.jsx)(br,{})]}),(0,w.jsx)(xr,{children:f(e.name)})]},e.name)),Pa.map((e,t)=>(0,w.jsxs)(Sr,{children:[(0,w.jsxs)(mr,{$on:mo.toLowerCase()===e.accent.toLowerCase()&&ho.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>go(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(hr,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(gr,{}),(0,w.jsx)(_r,{}),(0,w.jsx)(vr,{style:{background:e.accent}}),(0,w.jsx)(yr,{style:{background:e.secondary}}),(0,w.jsx)(br,{})]}),(0,w.jsx)(xr,{children:e.name})]}),(0,w.jsx)(Cr,{onClick:()=>void Co(t),title:f(`remove_preset`),type:`button`,children:(0,w.jsx)(r,{size:9})})]},`${e.name}-${t}`)),N?(0,w.jsxs)(Tr,{children:[(0,w.jsxs)(hr,{$accent:N.accent,$secondary:N.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,w.jsx)(gr,{}),(0,w.jsx)(_r,{}),(0,w.jsx)(vr,{style:{background:N.accent}}),(0,w.jsx)(yr,{style:{background:N.secondary}}),(0,w.jsx)(br,{})]}),(0,w.jsx)(Er,{autoFocus:!0,maxLength:24,onChange:e=>ti({...N,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),So()):e.key===`Escape`&&(e.preventDefault(),ti(null))},placeholder:f(`preset_name`),spellCheck:!1,value:N.name}),(0,w.jsxs)(x,{onClick:()=>void So(),type:`button`,children:[(0,w.jsx)(t,{size:13}),f(`save`)]}),(0,w.jsxs)(x,{onClick:()=>ti(null),type:`button`,children:[(0,w.jsx)(r,{size:13}),f(`cancel`)]})]}):(0,w.jsxs)(wr,{disabled:!h,onClick:()=>ti({name:``,accent:mo,secondary:ho}),title:f(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,w.jsx)(d,{size:12}),f(`add_preset`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`accent_color`)}),(0,w.jsx)(B,{children:f(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(Pt,{ariaLabel:f(`accent_color`),disabled:!h,variant:`well`,value:mo,onChange:e=>void $({accentColor:e})}),(0,w.jsx)(si,{children:mo.toUpperCase()})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`secondary_color`)}),(0,w.jsx)(B,{children:f(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(Pt,{ariaLabel:f(`secondary_color`),disabled:!h,variant:`well`,value:ho,onChange:e=>void $({secondaryColor:e})}),(0,w.jsx)(si,{children:ho.toUpperCase()})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`reset_colors`)}),(0,w.jsx)(B,{children:f(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(x,{disabled:!h,onClick:()=>{Bt(mo),Bt(ho),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,w.jsx)(v,{size:13}),f(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`background`),children:[(0,w.jsx)(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>q({id:`background`,label:`background`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(dr,{children:[(0,w.jsxs)(fr,{children:[(0,w.jsx)(R,{children:f(`wallpaper`)}),(0,w.jsx)(B,{children:f(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,w.jsx)(xi,{children:(0,w.jsx)(Si,{$active:!h?.backgroundSource,onClick:()=>Xa(null),title:f(`none`),type:`button`,children:(0,w.jsx)(Ei,{children:f(`none`)})})}),(0,w.jsxs)(vi,{children:[at.map(e=>(0,w.jsxs)(yi,{children:[(0,w.jsx)(bi,{children:f(e.name)}),(0,w.jsx)(xi,{children:e.variants.map(t=>(0,w.jsx)(Si,{$active:h?.backgroundSource===t.id,onClick:()=>Xa(t.id),title:`${f(e.name)} · ${f(t.preset)}`,type:`button`,children:(0,w.jsx)(`img`,{alt:``,src:ve===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,w.jsxs)(yi,{children:[(0,w.jsx)(bi,{children:f(`motion`)}),(0,w.jsx)(xi,{children:Je.map(e=>(0,w.jsxs)(Si,{$active:h?.backgroundSource===e.id,onClick:()=>Xa(e.id),title:f(e.name),type:`button`,children:[(0,w.jsx)(`img`,{alt:``,src:e.poster}),(0,w.jsx)(wi,{children:(0,w.jsx)(ie,{size:11})})]},e.id))})]}),(0,w.jsxs)(yi,{children:[(0,w.jsx)(bi,{children:f(`custom`)}),(0,w.jsxs)(xi,{children:[(h?.backgroundCustom??[]).map(e=>(0,w.jsx)(rr,{active:h?.backgroundSource===`file:${e}`||h?.backgroundSource===`url:${e}`||h?.backgroundSource===e,onRemove:()=>to(e),onSelect:()=>Xa(Be(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,w.jsxs)(Ti,{onClick:()=>void $a(lt),type:`button`,children:[(0,w.jsx)(d,{size:12}),f(`image_2`)]}),(0,w.jsxs)(Ti,{onClick:()=>void $a([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,w.jsx)(d,{size:12}),f(`video`)]})]})]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`image_or_video_url`)}),(0,w.jsx)(B,{children:f(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(li,{onChange:e=>Oa(e.target.value),onKeyDown:e=>{e.key===`Enter`&&eo()},placeholder:`https://…`,value:Da}),(0,w.jsxs)(x,{disabled:!Be(Da),onClick:()=>void eo(),type:`button`,children:[(0,w.jsx)(d,{size:13}),f(`add`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:f(`blur`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(_i,{$fill:We(h?.backgroundBlur??S().backgroundBlur,0,40),max:40,min:0,onChange:e=>Za({backgroundBlur:Number(e.target.value)}),type:`range`,value:h?.backgroundBlur??S().backgroundBlur}),(0,w.jsxs)(H,{children:[h?.backgroundBlur??S().backgroundBlur,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:f(`saturation`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(_i,{$fill:We(h?.backgroundSaturation??S().backgroundSaturation,0,200),max:200,min:0,onChange:e=>Za({backgroundSaturation:Number(e.target.value)}),type:`range`,value:h?.backgroundSaturation??S().backgroundSaturation}),(0,w.jsxs)(H,{children:[h?.backgroundSaturation??S().backgroundSaturation,`%`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:f(`brightness`)}),(0,w.jsxs)(L,{children:[(0,w.jsx)(_i,{$fill:We(h?.backgroundBrightness??S().backgroundBrightness,40,150),max:150,min:40,onChange:e=>Za({backgroundBrightness:Number(e.target.value)}),type:`range`,value:h?.backgroundBrightness??S().backgroundBrightness}),(0,w.jsxs)(H,{children:[h?.backgroundBrightness??S().backgroundBrightness,`%`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`reset_the_look`)}),(0,w.jsx)(B,{children:f(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(x,{disabled:!h||h.backgroundBlur===0&&h.backgroundSaturation===100&&h.backgroundBrightness===100&&!qa(h.backgroundSource),onClick:Qa,type:`button`,children:[(0,w.jsx)(v,{size:13}),f(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`safety`),children:[(0,w.jsx)(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>q({id:`safety`,label:`safety`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(dr,{children:[(0,w.jsxs)(fr,{children:[(0,w.jsx)(R,{children:f(`protected_folders`)}),(0,w.jsx)(B,{children:f(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,w.jsx)(Di,{children:(h?.protectedPaths??[]).map(e=>(0,w.jsxs)(Oi,{children:[(0,w.jsx)(ki,{"aria-label":f(`protected_path`),onBlur:io,onChange:t=>qn({from:e,value:t.target.value}),onFocus:()=>qn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),io()):e.key===`Escape`&&qn(null)},spellCheck:!1,value:(zn?.from===e?zn.value:e)??``}),(0,w.jsx)(tt,{onClick:()=>ao(e),title:f(`remove`),type:`button`,children:(0,w.jsx)(r,{size:10})})]},e))}),(0,w.jsxs)(ji,{children:[(0,w.jsx)(Mi,{"aria-label":f(`new_protected_rule`),onChange:e=>lr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ro())},placeholder:`*.log`,spellCheck:!1,value:cr}),(0,w.jsxs)(x,{onClick:ro,type:`button`,children:[(0,w.jsx)(d,{size:13}),f(`add_the_rule`)]})]}),(0,w.jsxs)(Ai,{children:[(0,w.jsxs)(x,{onClick:()=>void oo(),type:`button`,children:[(0,w.jsx)(v,{size:13}),f(`restore_defaults`)]}),(0,w.jsxs)(x,{onClick:()=>void no(),type:`button`,children:[(0,w.jsx)(c,{size:13}),f(`add_folder_2`)]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`confirmation_delay`)}),(0,w.jsx)(B,{children:f(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(_i,{$fill:We(h?.deleteDelaySeconds??S().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:h?.deleteDelaySeconds??S().deleteDelaySeconds}),(0,w.jsxs)(H,{children:[h?.deleteDelaySeconds??S().deleteDelaySeconds,`s`]})]})]})]})]}),(0,w.jsxs)(j,{ref:Q(`tags`),children:[(0,w.jsx)(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(Pt,{ariaLabel:f(`color_of_the_new_tag`),value:Fn,onChange:In}),(0,w.jsx)(li,{onChange:e=>Pn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),wo())},placeholder:f(`new_tag`),spellCheck:!1,value:Nn})]}),(0,w.jsx)(B,{children:f(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(x,{disabled:D||Nn.trim().length===0,onClick:()=>void wo(),type:`button`,children:[(0,w.jsx)(d,{size:13}),f(`add`)]})})]}),Mn&&(0,w.jsx)(F,{children:(0,w.jsx)(V,{children:Mn})}),Dn.length===0&&(0,w.jsx)(F,{children:(0,w.jsx)(B,{children:f(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),Dn.map(e=>(0,w.jsx)(F,{children:kn?.name===e.name?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(Pt,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:D,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void To(e.name,t)}),(0,w.jsx)(ai,{autoFocus:!0,disabled:D,onChange:t=>An({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Do()):e.key===`Escape`&&(e.preventDefault(),An(null))},value:kn.value})]}),(0,w.jsx)(B,{children:f(`press_enter_to_save_escape_to_cancel`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsxs)(x,{disabled:D,onClick:()=>void Do(),type:`button`,children:[(0,w.jsx)(t,{size:13}),f(`save`)]}),(0,w.jsxs)(x,{disabled:D,onClick:()=>An(null),type:`button`,children:[(0,w.jsx)(r,{size:13}),f(`cancel`)]})]})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(Pt,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:D,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void To(e.name,t)}),(0,w.jsx)(R,{children:e.name})]}),(0,w.jsx)(B,{children:ze(f,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsxs)(x,{disabled:D,onClick:()=>An({name:e.name,value:e.name}),type:`button`,children:[(0,w.jsx)(Ne,{size:13}),f(`edit`)]}),(0,w.jsxs)(oi,{disabled:D,onClick:()=>void Eo(e.name),type:`button`,children:[(0,w.jsx)(s,{size:13}),f(`remove`)]})]})]})},e.name))]})]}),(0,w.jsxs)(j,{ref:Q(`files-view`),children:[(0,w.jsx)(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>q({id:`files-view`,label:`files_view`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`default_view`)}),(0,w.jsx)(B,{children:f(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(hi,{children:[(0,w.jsx)(gi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:f(`list`)}),(0,w.jsx)(gi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:f(`grid`)})]})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`list_icon_size`)}),(0,w.jsx)(B,{children:f(`the_icon_in_the_list_rows`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(_i,{$fill:We(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,w.jsxs)(H,{children:[X.iconSize,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`grid_size`)}),(0,w.jsx)(B,{children:f(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(_i,{$fill:We(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,w.jsxs)(H,{children:[X.gridSize,`px`]})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`selection_checkboxes`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,w.jsx)(U,{$on:h?.showCheckboxes??S().showCheckboxes,disabled:!h,onClick:()=>void $({showCheckboxes:!(h?.showCheckboxes??S().showCheckboxes)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`open_with_a_single_click`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,w.jsx)(U,{$on:h?.openOnSingleClick??S().openOnSingleClick,disabled:!h,onClick:()=>void $({openOnSingleClick:!(h?.openOnSingleClick??S().openOnSingleClick)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`open_the_file_tray_while_dragging`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,w.jsx)(U,{$on:h?.trayAutoShow??S().trayAutoShow,disabled:!h,onClick:()=>void $({trayAutoShow:!(h?.trayAutoShow??S().trayAutoShow)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`confirm_before_deleting`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,w.jsx)(U,{$on:h?.confirmDelete??S().confirmDelete,disabled:!h,onClick:()=>void $({confirmDelete:!(h?.confirmDelete??S().confirmDelete)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`automatic_rename_suffix`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Le,{disabled:!h,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:h?.conflictNameStyle??S().conflictNameStyle,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`default_conflict_handling`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Le,{disabled:!h,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:f(`no_action_selected`)},{value:`overwrite`,label:f(`overwrite`)},{value:`rename`,label:f(`rename`)},{value:`skip`,label:f(`skip`)}],value:h?.conflictDefaultAction??S().conflictDefaultAction,width:160})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`remember_the_last_conflict_choice`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:h?.conflictRememberChoice??S().conflictRememberChoice,disabled:!h,onClick:()=>void $({conflictRememberChoice:!(h?.conflictRememberChoice??S().conflictRememberChoice)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`play_audio_in_video_previews`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,w.jsx)(U,{$on:h?.previewVideoAudio??S().previewVideoAudio,disabled:!h,onClick:()=>void $({previewVideoAudio:!(h?.previewVideoAudio??S().previewVideoAudio)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`autoplay_video_previews`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(U,{$on:h?.previewVideoAutoplay??S().previewVideoAutoplay,disabled:!h,onClick:()=>void $({previewVideoAutoplay:!(h?.previewVideoAutoplay??S().previewVideoAutoplay)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`autoplay_audio_previews`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(U,{$on:h?.previewAudioAutoplay??S().previewAudioAutoplay,disabled:!h,onClick:()=>void $({previewAudioAutoplay:!(h?.previewAudioAutoplay??S().previewAudioAutoplay)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`preview_panel_under_the_list`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,w.jsx)(U,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsx)(F,{children:(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`columns`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,w.jsx)(F,{children:(0,w.jsxs)(Li,{children:[qe.map(e=>(0,w.jsxs)(Ri,{children:[(0,w.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Oo(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:f(e.label)})]},e.id)),(0,w.jsxs)(Ri,{children:[(0,w.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Oo(`linkTarget`),type:`checkbox`}),(0,w.jsx)(`span`,{children:f(`link_target_after_the_name`)})]})]})}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`extract_nested_archives`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,w.jsx)(U,{$on:h?.extractNestedArchives??S().extractNestedArchives,disabled:!h,onClick:()=>void $({extractNestedArchives:!(h?.extractNestedArchives??S().extractNestedArchives)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`delete_nested_archives`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,w.jsx)(U,{$on:h?.deleteNestedArchives??S().deleteNestedArchives,disabled:!h||!(h?.extractNestedArchives??S().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(h?.deleteNestedArchives??S().deleteNestedArchives)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsxs)(z,{children:[(0,w.jsx)(R,{children:f(`free_the_archive_s_space_while_extracting`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(B,{children:f(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,w.jsx)(U,{$on:h?.extractInPlace??S().extractInPlace,disabled:!h,onClick:()=>void $({extractInPlace:!(h?.extractInPlace??S().extractInPlace)}),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(Ji,{children:[f(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,w.jsx)(b,{}),` `,f(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,w.jsxs)(j,{ref:Q(`context-menu`),children:[(0,w.jsx)(A,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>q({id:`context-menu`,label:`context_menu`})}),(0,w.jsxs)(M,{children:[Ht.map(e=>{let t=Ia.filter(t=>t.scope===e.id);return t.length===0?null:(0,w.jsx)(F,{children:(0,w.jsxs)(Yi,{children:[(0,w.jsx)(Xi,{children:f(e.label)}),(0,w.jsx)(Li,{children:t.map(e=>(0,w.jsxs)(Ri,{children:[(0,w.jsx)(`input`,{checked:!Fa.has(e.id),disabled:!h,onChange:()=>void ko(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:f(Jt(e,Z))})]},e.id))})]})},e.id)}),(0,w.jsx)(F,{children:(0,w.jsxs)(Yi,{children:[(0,w.jsx)(Xi,{children:f(`preview`)}),(0,w.jsx)(Zi,{children:La.map(e=>(0,w.jsxs)(Qi,{children:[(0,w.jsx)($i,{children:e.icon}),(0,w.jsx)(ea,{children:f(Jt(e,Z))}),e.submenu&&(0,w.jsx)(ne,{size:12})]},e.id))})]})})]})]}),(0,w.jsxs)(j,{ref:Q(`shortcuts`),children:[(0,w.jsx)(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>q({id:`shortcuts`,label:`shortcuts`})}),(0,w.jsxs)(M,{children:[Vn.map(({id:e,label:t,note:n})=>{let i=Lo(e),a=E?.action===e,o=zo(e);return(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(t)}),(0,w.jsx)(B,{children:f(n)}),o.length>0&&(0,w.jsx)(Gi,{children:f(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:o.join(`, `)})})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(zi,{children:[i.map((t,n)=>(0,w.jsxs)(Bi,{$conflict:(Ro.get(t)?.length??0)>1,$listening:a&&E.index===n,children:[(0,w.jsx)(Vi,{onClick:()=>xn({action:e,index:n}),title:f(`click_to_record_this_shortcut_again`),type:`button`,children:a&&E.index===n?Sn.length>0?`${Zt(Sn)} + …`:f(`press_a_key`):Zt(t)}),(0,w.jsx)(Hi,{onClick:()=>Vo(e,n),title:f(`remove`),type:`button`,children:(0,w.jsx)(r,{size:9})})]},t+`-`+n)),i.length===0&&(0,w.jsx)(Ui,{children:f(`none`)}),(0,w.jsx)(Wi,{$listening:a&&E.index<0,onClick:()=>xn({action:e,index:-1}),title:f(`add`),type:`button`,children:a&&E.index<0?Sn.length>0?`${Zt(Sn)} + …`:f(`press_a_key`):(0,w.jsx)(d,{size:11})})]})})]},e)}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`reset`)}),(0,w.jsx)(B,{children:f(`back_to_the_default_combination_for_every_action`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void $({shortcuts:Qt(Xt()),globalHotkey:null}),type:`button`,children:[(0,w.jsx)(v,{size:13}),f(`reset`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`memory`),children:[(0,w.jsx)(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(qr,{children:[(0,w.jsxs)(Jr,{children:[(0,w.jsx)(R,{children:f(`process_memory`)}),(0,w.jsx)(H,{children:_?`${Qe(_.private)} · ${Nr(_.private,_.available)}`:`—`})]}),(0,w.jsx)(ot,{duration:220,floor:2,height:6,radius:3,ratio:_?_.private/Math.max(_.available,1):0,tone:Re(_?_.private/Math.max(_.available,1):0)}),(0,w.jsx)(B,{children:_?f(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:Qe(_.available),resident:Qe(_.workingSet)}):f(`reading_the_current_usage`)})]}),(0,w.jsxs)(qr,{children:[(0,w.jsxs)(Jr,{children:[(0,w.jsx)(R,{children:f(`managed_heap`)}),(0,w.jsx)(H,{children:_?`${Qe(_.managed)} · ${Nr(_.managed,_.private)}`:`—`})]}),(0,w.jsx)(ot,{duration:220,floor:2,height:6,radius:3,ratio:_?_.managed/Math.max(_.private,1):0,tone:`var(--accent-secondary)`}),(0,w.jsx)(B,{children:f(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,w.jsxs)(qr,{children:[(0,w.jsxs)(Jr,{children:[(0,w.jsx)(R,{children:f(`native_and_runtime`)}),(0,w.jsx)(H,{children:_?`${Qe(Math.max(0,_.private-_.managed))} · ${Nr(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),(0,w.jsx)(ot,{duration:220,floor:2,height:6,radius:3,ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,tone:`var(--accent-primary)`}),(0,w.jsx)(B,{children:f(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`free_memory`)}),(0,w.jsx)(B,{children:f(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void kt().then(De),type:`button`,children:[(0,w.jsx)(we,{size:13}),f(`trim_now`)]})})]}),Z&&(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`release_webview_memory`)}),(0,w.jsx)(B,{children:f(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{disabled:Ae,onClick:()=>{je(!0),Mt().finally(()=>je(!1))},type:`button`,children:[(0,w.jsx)(we,{size:13}),f(`release_now`)]})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`automatic_trim`)}),(0,w.jsx)(B,{children:f(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:h?.memoryAutoTrim??S().memoryAutoTrim,disabled:!h,onClick:()=>void $({memoryAutoTrim:!(h?.memoryAutoTrim??S().memoryAutoTrim)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`heap_threshold_mb`)}),(0,w.jsx)(B,{children:f(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(ni,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:h?.memoryTrimThresholdMb??S().memoryTrimThresholdMb})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`check_every_seconds`)}),(0,w.jsx)(B,{children:f(`seconds_between_background_memory_checks`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(ni,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:h?.memoryTrimIntervalSeconds??S().memoryTrimIntervalSeconds})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`trim_when_hidden_to_the_tray`)}),(0,w.jsx)(B,{children:f(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(U,{$on:h?.memoryTrimOnTray??S().memoryTrimOnTray,disabled:!h,onClick:()=>void $({memoryTrimOnTray:!(h?.memoryTrimOnTray??S().memoryTrimOnTray)}),type:`button`,children:(0,w.jsx)(W,{})})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`overview`),children:[(0,w.jsx)(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>q({id:`overview`,label:`overview`})}),(0,w.jsx)(M,{children:(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`recent_items`)}),(0,w.jsx)(B,{children:f(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(li,{max:50,min:0,onChange:e=>void Ho(Number(e.target.value)),type:`number`,value:h?.recentLimit??S().recentLimit})})]})})]}),(0,w.jsxs)(j,{ref:Q(`gallery`),children:[(0,w.jsx)(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>q({id:`gallery`,label:`gallery`})}),(0,w.jsxs)(M,{children:[(h?.galleryRoots??[]).map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:ct(e)}),(0,w.jsx)(B,{children:e})]}),(0,w.jsx)(L,{children:(0,w.jsx)(Ki,{onClick:()=>void Qo((h?.galleryRoots??[]).filter(t=>t!==e)),title:f(`stop_scanning_this_folder`),type:`button`,children:(0,w.jsx)(r,{size:12})})})]},e)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`scan_folders`)}),(0,w.jsx)(B,{children:(h?.galleryRoots??[]).length===0?f(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):f(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,w.jsx)(L,{children:(0,w.jsxs)(K,{onClick:()=>void $o(),type:`button`,children:[(0,w.jsx)(c,{size:13}),f(`choose_folder`)]})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`icons`),children:[(0,w.jsx)(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>q({id:`icons`,label:`icons`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`use_system_file_icons`)}),(0,w.jsx)(B,{children:f(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,w.jsx)(U,{$on:h?.systemIcons??S().systemIcons,disabled:!h,onClick:()=>void $({systemIcons:!h?.systemIcons}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`use_custom_folder_icons`)}),(0,w.jsx)(B,{children:f(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,w.jsx)(U,{$on:h?.customFolderIcons??S().customFolderIcons,disabled:!h,onClick:()=>void $({customFolderIcons:!h?.customFolderIcons}),type:`button`,children:(0,w.jsx)(W,{})})]})]})]}),(0,w.jsxs)(j,{ref:Q(`extension-icons`),children:[(0,w.jsx)(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>q({id:`extension-icons`,label:`icons_by_extension`})}),(0,w.jsxs)(M,{children:[Object.entries(h?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:e}),(0,w.jsx)(B,{children:tr(f,t)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(nr,{source:t}),(0,w.jsx)(Ki,{onClick:()=>void Fo(e,null),title:f(`remove_this_rule`),type:`button`,children:(0,w.jsx)(r,{size:12})})]})]},e)),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`add_a_rule`)}),(0,w.jsx)(B,{children:f(`extension_and_the_icon_to_draw_for_it`)})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(li,{onChange:e=>be(e.target.value),placeholder:`.psd`,spellCheck:!1,value:ye}),(0,w.jsxs)(mi,{children:[(0,w.jsx)(Ki,{onClick:()=>Te(e=>!e),title:f(`choose_the_icon`),type:`button`,children:(0,w.jsx)(nr,{source:xe})}),Ce&&(0,w.jsx)(Ft,{allowDefault:!1,onClose:()=>Te(!1),onPick:e=>{Se(e??`file`),Te(!1)},value:xe})]}),(0,w.jsx)(Ki,{onClick:()=>void es(),title:f(`add_the_rule`),type:`button`,children:(0,w.jsx)(d,{size:13})})]})]})]})]}),(0,w.jsxs)(j,{ref:Q(`folder-index`),children:[(0,w.jsx)(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>q({id:`folder-index`,label:`folder_index`})}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,w.jsx)(B,{children:f(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,w.jsx)(U,{$on:h?.writeDirectoryIndex??S().writeDirectoryIndex,disabled:!h,onClick:()=>void $({writeDirectoryIndex:!h?.writeDirectoryIndex}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`folder_size_lifetime`)}),(0,w.jsx)(B,{children:f(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,w.jsx)(L,{children:(0,w.jsx)(li,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:h?.directoryIndexSizeDays??S().directoryIndexSizeDays})})]}),(0,w.jsxs)(dr,{children:[(0,w.jsxs)(fr,{children:[(0,w.jsx)(R,{children:f(`directory_index_blacklist`)}),(0,w.jsx)(B,{children:f(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,w.jsx)(Di,{children:(h?.directoryIndexBlacklist??[]).map(e=>(0,w.jsxs)(Oi,{children:[(0,w.jsx)(ki,{"aria-label":f(`directory_index_blacklist_rule`),onBlur:so,onChange:t=>ar({from:e,value:t.target.value}),onFocus:()=>ar({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),so()):e.key===`Escape`&&ar(null)},spellCheck:!1,value:(Zn?.from===e?Zn.value:e)??``}),(0,w.jsx)(tt,{onClick:()=>uo(e),title:f(`remove`),type:`button`,children:(0,w.jsx)(r,{size:10})})]},e))}),(0,w.jsxs)(ji,{children:[(0,w.jsx)(Mi,{"aria-label":f(`directory_index_blacklist_rule`),onChange:e=>Xr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),co())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Yr}),(0,w.jsxs)(x,{onClick:co,type:`button`,children:[(0,w.jsx)(d,{size:13}),f(`add_the_rule`)]})]}),(0,w.jsxs)(Ai,{children:[(0,w.jsxs)(x,{onClick:fo,type:`button`,children:[(0,w.jsx)(v,{size:13}),f(`restore_defaults`)]}),(0,w.jsxs)(x,{onClick:()=>void lo(),type:`button`,children:[(0,w.jsx)(c,{size:13}),f(`add_folder_2`)]})]})]})]}),!(h?.writeDirectoryIndex??S().writeDirectoryIndex)&&(0,w.jsx)(nt,{lineHeight:1.6,padding:`9px 11px`,size:11,children:er(f,n?.platform)})]}),(0,w.jsxs)(j,{ref:Q(`files`),children:[(0,w.jsx)(A,{note:`what_the_listings_include`,title:`files`}),(0,w.jsxs)(M,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(I,{children:[(0,w.jsx)(R,{children:f(`show_hidden_files`)}),(0,w.jsxs)(B,{children:[f(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),p?.overridden&&(0,w.jsx)(ii,{disabled:m,onClick:()=>void jo(null),type:`button`,children:f(`follow_system`)})]})]}),(0,w.jsxs)(L,{children:[(0,w.jsx)(ci,{$on:p?.showHidden??!1,children:p?.overridden?$n(f,p.showHidden):f(`follow_system`)}),(0,w.jsx)(U,{$on:p?.showHidden??!1,disabled:!p||m,onClick:()=>void jo(!(p?.showHidden??!1)),title:f(`show_hidden_files`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:f(`protected_operating_system_files`)}),(0,w.jsx)(H,{children:$n(f,p?.showSystem)})]})]}),(0,w.jsx)(Ji,{children:f(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,w.jsxs)(Dr,{onClick:()=>En(!0),type:`button`,children:[(0,w.jsx)(ke,{size:13}),f(`open_source_attribution`)]})]}),(0,w.jsxs)(Or,{"aria-label":f(`settings_sections`),onWheel:Ga,ref:ja,children:[(0,w.jsx)(kr,{children:f(`sections`)}),(0,w.jsx)(Ar,{children:k.map(({id:e,label:t})=>(0,w.jsxs)(jr,{$active:ra===e,"data-section":e,onClick:()=>Ua(e),type:`button`,children:[(0,w.jsx)(ur,{children:Yn[t]}),(0,w.jsx)(`span`,{children:f(t)})]},e))}),(0,w.jsx)(Mr,{children:f(`changes_are_saved_as_you_make_them`)})]}),wn&&(0,w.jsx)(C.Suspense,{fallback:null,children:(0,w.jsx)(Ln,{onClose:()=>En(!1)})}),ta&&(0,w.jsx)(Et,{confirmLabel:f(`restore_defaults`),message:f(`restore_section_to_its_defaults`,{section:f(ta.label)}),onCancel:()=>q(null),onConfirm:()=>{let e=ta;q(null),Ka(e.id)},open:!0,title:f(`restore_defaults`)}),G&&(0,pn.createPortal)((0,w.jsx)(Ir,{children:(0,w.jsxs)(Lr,{"aria-modal":`true`,role:`dialog`,children:[(0,w.jsxs)(Rr,{children:[(0,w.jsx)(`h2`,{children:f(`software_update`)}),(0,w.jsx)(`p`,{children:P?.latest?f(`version_version`,{version:P.latest}):f(`preparing_the_update`)})]}),(0,w.jsx)(zr,{children:f(`changelog`)}),G.changelog?(0,w.jsx)(Br,{onClick:Hr,children:(0,w.jsx)(ue,{source:G.changelog})}):(0,w.jsx)(Vr,{children:G.phase===`changelog`?f(`loading_the_changelog`):f(`the_changelog_could_not_be_loaded`)}),(0,w.jsxs)(Ur,{children:[(0,w.jsx)(`span`,{children:Pr(G,f)}),(0,w.jsx)(`span`,{children:Fr(G)})]}),(0,w.jsx)(Wr,{children:(0,w.jsx)(Gr,{$percent:Math.max(0,Math.min(100,G.percent))})}),G.error&&(0,w.jsx)(V,{children:G.error}),(0,w.jsxs)(Kr,{children:[(G.phase===`changelog`||G.phase===`downloading`)&&(0,w.jsxs)(K,{onClick:()=>void bo(),type:`button`,children:[(0,w.jsx)(r,{size:13}),f(`cancel`)]}),G.phase===`ready`&&(0,w.jsxs)(K,{onClick:()=>void xo(),type:`button`,children:[(0,w.jsx)(Pe,{size:13}),f(`install_update`)]}),G.phase===`installing`&&(0,w.jsxs)(K,{disabled:!0,type:`button`,children:[(0,w.jsx)(v,{size:13}),f(`installing`)]}),(G.phase===`ready`||G.phase===`error`||G.phase===`cancelled`||G.phase===`installing`)&&(0,w.jsxs)(K,{onClick:()=>qi(null),type:`button`,children:[(0,w.jsx)(r,{size:13}),f(`close`)]})]})]})}),document.body)]}):null}function Qn({approvalMinutes:e,denialSeconds:t}){let n=he(),[r,i]=(0,C.useState)([]),[a,o]=(0,C.useState)(!1),[c,l]=(0,C.useState)(()=>Date.now());(0,C.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||l(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,C.useEffect)(()=>{let e=()=>void cn().then(i,()=>i([]));if(e(),m.available)return m.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,C.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=c)&&cn().then(i,()=>void 0)},[c,r]);let ee=e=>{let t=Math.max(0,Math.ceil((e-c)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await un(e,t,n))}finally{o(!1)}},te=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await ln())}finally{o(!1)}}},ne=async e=>{o(!0);try{i(await an(e))}finally{o(!1)}},re=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ie=r.filter(e=>e.state===`allowed`||e.state===`denied`),d=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,w.jsxs)(Yr,{children:[ie.length>0&&(0,w.jsxs)(Zr,{children:[(0,w.jsxs)(P,{children:[n(`devices`),` · `,ie.length]}),(0,w.jsx)(ei,{disabled:a,onClick:()=>void te(),title:n(`share_access_clear_devices`),type:`button`,children:(0,w.jsx)(s,{size:13})})]}),ie.length===0&&(0,w.jsx)(Xr,{children:n(`share_access_no_devices`)}),ie.map(r=>(0,w.jsxs)(Qr,{children:[(0,w.jsxs)(N,{children:[(0,w.jsx)(ti,{children:r.name||r.address||r.id}),(0,w.jsxs)(P,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,w.jsxs)(P,{title:d(r),children:[re(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:ee(r.expiresAt)})]})]}),(0,w.jsxs)($r,{children:[(0,w.jsx)(Le,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,w.jsx)(ei,{disabled:a,onClick:()=>void ne(r.id),title:n(`remove`),type:`button`,children:(0,w.jsx)(s,{size:13})})]})]},r.id))]})}function $n(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function er(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function tr(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function nr({source:e}){let t=vt(e.startsWith(`file:`)?e.slice(5):null);return(0,w.jsx)(qi,{children:t?(0,w.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,w.jsx)(Gt,{name:e,size:16})})}function rr({path:e,active:t,onSelect:n,onRemove:i}){let a=he(),o=Be(e),s=xt(o?null:e),c=o?e:s,l=Ve(e.split(/[?#]/)[0]);return(0,w.jsxs)(Ci,{children:[(0,w.jsxs)(Si,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,w.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,w.jsx)(`img`,{alt:``,src:c})),l&&(0,w.jsx)(wi,{children:(0,w.jsx)(ie,{size:11})})]}),(0,w.jsx)(G,{onClick:i,title:a(`remove`),type:`button`,children:(0,w.jsx)(r,{size:9})})]})}function ir({value:e,options:n,onChange:r,disabled:i}){let a=he(),[o,s]=(0,C.useState)(null),c=(0,C.useRef)(null);return(0,C.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(ui,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:i,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,w.jsx)(`span`,{children:ar(a,e)}),(0,w.jsx)(di,{children:(0,w.jsx)(ne,{size:11})})]}),o&&(0,pn.createPortal)((0,w.jsx)(fi,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:n.map(n=>(0,w.jsxs)(pi,{$active:n===e,"aria-selected":n===e,onClick:()=>{r(n),s(null)},role:`option`,type:`button`,children:[(0,w.jsx)(`span`,{children:ar(a,n)}),n===e&&(0,w.jsx)(t,{size:11})]},n))}),document.body)]})}function ar(e,t){return t===Kn?e(`system_default`):qn[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let i=he();return(0,w.jsxs)(cr,{children:[(0,w.jsxs)(`h2`,{children:[(0,w.jsx)(ur,{children:Yn[e]}),i(e),n&&(0,w.jsx)(b,{})]}),(0,w.jsx)(`p`,{children:i(t)}),r&&(0,w.jsx)(lr,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,w.jsx)(v,{size:12})})]})}var or=h.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,sr=h.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,j=h.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,cr=h.header`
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
`,lr=h.button`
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
`,ur=h.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,M=h.div`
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
`,dr=h.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,fr=h.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,pr=h.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,mr=h.button`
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
`,hr=h.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,gr=h.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,_r=h.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,vr=h.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,yr=h.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,br=h.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,xr=h.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Sr=h.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,Cr=h(tt)`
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
`,wr=h.button`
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
`,Tr=h.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Er=h(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,Dr=h.button`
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
`,Or=h.nav`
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
`,kr=h.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${Ye}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Ar=h.div`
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
`,jr=h.button`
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

    ${({$active:e})=>e&&g`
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
`,Mr=h.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Nr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Pr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function Fr(e){return e.total>0?`${Qe(e.downloaded)} / ${Qe(e.total)}`:e.downloaded>0?Qe(e.downloaded):``}var Ir=h.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Lr=h.div`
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
`,Rr=h.div`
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
`,zr=h.span`
    margin-top: 4px;
    ${Ye}
`,Br=h.div`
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
`,Vr=h.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Hr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),l(t.href))}var Ur=h.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Wr=h.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Gr=h.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Kr=h.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,qr=h.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Jr=h.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Yr=h.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Xr=h.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,Zr=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,Qr=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,$r=h.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,ei=h(tt)`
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
`,N=h.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,ti=h.span`
    color: var(--text-primary);
    font-size: 12px;
`,P=h.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,ni=h(y)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,ri=h(y)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,F=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,I=h.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,L=h.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,R=h.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,z=h.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,B=h.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,V=h.span`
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
`,H=h.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ii=h.button`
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
`,ai=h(y)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,oi=h(x)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,si=h.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ci=h.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,U=h.button`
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
`,W=h.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,li=h(y)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,ui=h.button`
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
`,di=h.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,fi=h.div`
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
`,pi=h.button`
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
`,mi=h.span`
    position: relative;
    display: inline-flex;
`,hi=h.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,gi=h.button`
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
`,_i=h(Ue)`
    width: 150px;
`,vi=h.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,yi=h.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,bi=h.span`
    ${Ye}
    letter-spacing: 0.1em;
`,xi=h.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Si=h.button`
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
`,Ci=h.div`
    position: relative;
    width: 102px;
    height: 58px;
`,G=h.button`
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
`,wi=h.span`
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
`,Ti=h.button`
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
`,Ei=h.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,Di=h.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Oi=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ki=h.input`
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
`,Ai=h.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,ji=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Mi=h(it)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Ni=h.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Pi=h.button`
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
`,Fi=h(y)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Ii=h.div`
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
`,Li=h.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Ri=h.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,zi=h.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Bi=h.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Vi=h.button`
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
`,Hi=h.button`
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
`,Ui=h.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Wi=h.button`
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
`,Gi=h.span`
    font-size: 10px;
    color: #fbbf24;
`,K=h(x)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Ki=h.button`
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
`,qi=h.span`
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
`,Ji=h.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,Yi=h.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,Xi=h.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Zi=h.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${_}
`,Qi=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,$i=h.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,ea=h.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{Zn as SettingsView};