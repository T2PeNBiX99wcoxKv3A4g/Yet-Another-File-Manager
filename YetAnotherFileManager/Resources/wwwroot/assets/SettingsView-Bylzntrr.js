const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-Tr9lLGRo.js","assets/dist-CYaT4qoF.js","assets/dialog-BM0CoyNM.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,E as n,P as r,S as i,a,c as o,d as s,f as c,i as l,j as ee,k as u,l as te,m as ne,n as re,o as ie,s as ae,t as oe,u as se,x as ce}from"./dist-CYaT4qoF.js";import{D as le,a as ue,b as de,g as fe,i as pe,k as me,n as he,p as ge,t as _e,u as ve,w as ye}from"./theme-DZeTjFF1.js";import{G as be,H as xe,K as Se,L as Ce,Q as we,U as Te,V as d,W as Ee,X as De,Y as Oe,ct as ke,g as Ae,lt as f,q as je,rt as Me,t as Ne,u as Pe}from"./ConfirmDialog-D1iZ-nUX.js";import{$t as Fe,At as Ie,B as Le,D as Re,Dt as ze,Et as Be,F as Ve,Gt as He,H as Ue,I as We,J as Ge,Jt as Ke,K as qe,Kt as Je,M as Ye,N as Xe,Pt as Ze,Qt as Qe,S as $e,Tt as et,U as tt,V as p,Wt as nt,Xt as rt,Yt as it,_ as at,a as ot,an as st,bt as ct,en as lt,g as m,i as ut,in as dt,j as ft,jt as pt,kt as mt,nn as ht,on as gt,p as _t,q as vt,qt as yt,rn as bt,s as h,t as xt,tn as St,v as Ct,xt as wt,yt as Tt,z as Et}from"./main-D1w_Kv8I.js";import{t as Dt}from"./textSearch-BPIT72OX.js";import{D as Ot,Dt as kt,F as g,G as At,It as jt,J as Mt,L as _,Nt,O as Pt,Rt as Ft,St as v,T as It,Tt as Lt,V as Rt,Y as zt,Z as Bt,ct as Vt,d as Ht,ft as Ut,it as Wt,k as y,lt as Gt,mt as Kt,o as qt,ot as Jt,pt as Yt,q as Xt,st as Zt,v as Qt,vt as $t,wt as b,xt as en,yt as tn}from"./dialog-BM0CoyNM.js";var x=r(ee(),1),nn=me();async function rn(){return n.available?(await n.request(`app.tags`)).tags:[]}async function an(e){return!n.available||!e?!1:(await n.request(`app.tags.delete`,{name:e})).ok}async function on(e,t){return!n.available||!e?[]:(await n.request(`app.tags.create`,{name:e,color:t})).tags}async function sn(e,t){return!n.available||!e?!1:(await n.request(`app.tags.color`,{name:e,color:t})).ok}async function cn(e,t){return!n.available||!e||!t?!1:(await n.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var S=t(),C=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],ln=5256e3,un=1;function dn({minutes:e,disabled:t,onChange:n}){let r=i(),[a,o]=(0,x.useState)(()=>fn(e)),[s,c]=(0,x.useState)(()=>pn(e,fn(e))),[l,ee]=(0,x.useState)(!1);(0,x.useEffect)(()=>{if(l)return;let t=fn(e);o(t),c(pn(e,t))},[e,l]);let u=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(ln,Math.max(un,r*e.minutes)))};return(0,S.jsxs)(w,{children:[(0,S.jsx)(mn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(ln/a.minutes),min:1,onBlur:()=>ee(!1),onChange:e=>{c(e.target.value),u(a,e.target.value)},onFocus:()=>ee(!0),type:`number`,value:s}),(0,S.jsx)(wt,{disabled:t,onChange:e=>{let t=C.find(t=>t.id===e)??C[0],n=Math.max(1,(Number.parseInt(s,10)||1)*a.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));o(t),c(r),u(t,r)},options:C.map(e=>({value:e.id,label:r(e.label)})),value:a.id,width:92})]})}function fn(e){for(let t=C.length-1;t>=0;t--)if(e%C[t].minutes===0)return C[t];return C[0]}function pn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var w=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,mn=e.input`
    width: 72px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 12px;
    outline: none;

    &:focus {
        border-color: var(--border-color-focus);
    }
`;function hn({value:e,fonts:t,defaultLabel:n,sample:r,disabled:a,onChange:o}){let s=i(),[c,l]=(0,x.useState)(null),[ee,u]=(0,x.useState)(``),te=(0,x.useRef)(null),ne=(0,x.useRef)(null),re=(0,x.useMemo)(()=>{let e=ee.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,ee]);mt(te,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,x.useEffect)(()=>{c&&ne.current?.focus()},[c]);let ie=()=>{if(c){l(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;u(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ae=e=>{o(e),l(null)};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(gn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ie,ref:te,type:`button`,children:[(0,S.jsx)(_n,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),(0,S.jsx)(vn,{children:`▾`})]}),c&&(0,nn.createPortal)((0,S.jsxs)(yn,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,S.jsxs)(bn,{children:[(0,S.jsx)(Lt,{size:12}),(0,S.jsx)(xn,{onChange:e=>u(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:ee})]}),(0,S.jsxs)(Sn,{children:[(0,S.jsxs)(T,{$active:!e,"aria-selected":!e,onClick:()=>ae(null),role:`option`,type:`button`,children:[(0,S.jsxs)(D,{children:[n,` `,(0,S.jsx)(O,{children:s(`default_2`)})]}),!e&&(0,S.jsx)(Ot,{size:11})]}),re.map(t=>(0,S.jsxs)(T,{$active:e===t,"aria-selected":e===t,onClick:()=>ae(t),role:`option`,type:`button`,children:[(0,S.jsxs)(E,{children:[(0,S.jsx)(D,{children:t}),(0,S.jsx)(Cn,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&(0,S.jsx)(Ot,{size:11})]},t)),re.length===0&&(0,S.jsx)(wn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var gn=e.button`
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
`,_n=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vn=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,yn=e.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Ht}
`,bn=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,xn=e.input`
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
`,Sn=e.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,T=e.button`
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
`,E=e.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,D=e.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Cn=e.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,O=e.span`
    color: var(--text-muted);
    font-size: 10px;
`,wn=e.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Tn=(0,x.lazy)(()=>xt(()=>import(`./AttributionDialog-Tr9lLGRo.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2]))),En=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Dn=`globalHotkey`,On=[...En,{id:Dn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],kn=`en`,An=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],jn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Mn=new Date(2026,10,5,16,8).getTime(),Nn=`system`,Pn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Fn={application:(0,S.jsx)(Bt,{size:13}),share_access:(0,S.jsx)(kt,{size:13}),startup:(0,S.jsx)(en,{size:13}),fonts:(0,S.jsx)(zt,{size:13}),time_format:(0,S.jsx)(y,{size:13}),updates:(0,S.jsx)(b,{size:13}),colors:(0,S.jsx)(Kt,{size:13}),background:(0,S.jsx)(tn,{size:13}),safety:(0,S.jsx)(Gt,{size:13}),tags:(0,S.jsx)(Nt,{size:13}),files_view:(0,S.jsx)(Vt,{size:13}),shortcuts:(0,S.jsx)(Jt,{size:13}),memory:(0,S.jsx)(_,{size:13}),overview:(0,S.jsx)(Ut,{size:13}),gallery:(0,S.jsx)(It,{size:13}),icons:(0,S.jsx)(Wt,{size:13}),icons_by_extension:(0,S.jsx)(Xt,{size:13}),folder_index:(0,S.jsx)(Yt,{size:13}),files:(0,S.jsx)(At,{size:13})},In={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function Ln({appInfo:e,focusSection:t,onSettingsChanged:n,find:r,onSearchMatches:ee}){let u=i(),[me,ke]=(0,x.useState)([]),[f,ze]=(0,x.useState)(null),[We,Ze]=(0,x.useState)(!1),[p,m]=(0,x.useState)(null),ft=ne(ue(p?.themeMode)),[mt,xt]=(0,x.useState)(``),[Tt,Et]=(0,x.useState)(`file`),[kt,At]=(0,x.useState)(!1),[_,Nt]=(0,x.useState)(null),[Pt,It]=(0,x.useState)(!1),[Lt,zt]=(0,x.useState)(Qe),[Vt,Ht]=(0,x.useState)(!1),[Ut,Wt]=(0,x.useState)(null),[y,Gt]=(0,x.useState)(null),[Kt,qt]=(0,x.useState)(null),[Jt,Xt]=(0,x.useState)(!1),[tn,C]=(0,x.useState)(null),[ln,un]=(0,x.useState)(!1),[fn,pn]=(0,x.useState)(null),[w,mn]=(0,x.useState)(null),[gn,_n]=(0,x.useState)(``),[vn,yn]=(0,x.useState)(!1),[bn,xn]=(0,x.useState)([]),[Sn,T]=(0,x.useState)(null),[E,D]=(0,x.useState)(!1),[Cn,O]=(0,x.useState)(null),[wn,En]=(0,x.useState)(``),[Pn,Ln]=(0,x.useState)(qe),[Gn,Jn]=(0,x.useState)(null),[Yn,Fr]=(0,x.useState)(null),[Ir,Lr]=(0,x.useState)(``),[Rr,zr]=(0,x.useState)(``),[Br,Vr]=(0,x.useState)(null),[Hr,Ur]=(0,x.useState)({}),[G,Zr]=(0,x.useState)(null),[K,Qr]=(0,x.useState)(null),[ci,li]=(0,x.useState)(!1),[Pi,Ii]=(0,x.useState)(null),[J,Li]=(0,x.useState)(null),[Ri,Y]=(0,x.useState)(null),zi=(0,x.useRef)(!1),[Bi,Vi]=(0,x.useState)(k[0].id),[Hi,Ui]=(0,x.useState)([]),[Wi,Gi]=(0,x.useState)(null),[Ki,qi]=(0,x.useState)(``),[Ji,Yi]=(0,x.useState)(!1),[Xi,Zi]=(0,x.useState)(null),[Qi,$i]=(0,x.useState)(null),[ea,ta]=(0,x.useState)(``),[na,ra]=(0,x.useState)(null),[ia,aa]=(0,x.useState)(null),[oa,sa]=(0,x.useState)(null),[ca,la]=(0,x.useState)(!1),[ua,da]=(0,x.useState)(``),fa=(0,x.useRef)(null),pa=(0,x.useRef)({}),X=p?.defaultView??Pe(),ma=p?.themePresets??[],Z=e?.platform===`windows`,ha=Z?y?y.registered&&y.pathMatches:!1:p?.archiveHandler??d().archiveHandler,ga=y?.registered??p?.archiveHandler??d().archiveHandler,_a=Z?Kt?Kt.registered&&Kt.pathMatches:!1:p?.defaultFileManager??d().defaultFileManager,va=Z?Lt.registered&&Lt.pathMatches:p?.linksEnabled??d().linksEnabled;Dt(fa,r??null,`section`,ee??(()=>void 0),[p]),(0,x.useEffect)(()=>{let e=fa.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect().top;if(e.scrollTop+e.clientHeight>=e.scrollHeight-8){Vi(k[k.length-1].id);return}let n=t+110,r=k[0].id;for(let{id:e}of k){let t=pa.current[e];t&&t.getBoundingClientRect().top<=n&&(r=e)}Vi(r)};return t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[]);let Q=e=>t=>{pa.current[e]=t},ya=(0,x.useRef)(null),ba=(0,x.useRef)(null),xa=(0,x.useRef)(0),Sa=()=>{if(xa.current!==0)return;let e=()=>{let t=fa.current;if(!t||!ba.current){xa.current=0;return}let n=Math.min(ba.current.top,t.scrollHeight-t.clientHeight),r=n-t.scrollTop;if(Math.abs(r)<.5){t.scrollTop=n,ba.current=null,xa.current=0;return}let i=Math.min(Math.abs(r)*.2,140);t.scrollTop+=Math.sign(r)*i,xa.current=requestAnimationFrame(e)};xa.current=requestAnimationFrame(e)},Ca=e=>{let t=fa.current,n=pa.current[e];t&&n&&(ba.current={index:k.findIndex(t=>t.id===e),top:t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top},Vi(e),Sa())};(0,x.useEffect)(()=>{let e=ya.current,t=e?.querySelector(`[data-section="${Bi}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[Bi]),(0,x.useEffect)(()=>{let e=fa.current;if(!e)return;let t=()=>{ba.current=null};return e.addEventListener(`wheel`,t,{passive:!0}),e.addEventListener(`pointerdown`,t,{passive:!0}),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,t),cancelAnimationFrame(xa.current)}},[]);let wa=(0,x.useRef)(0),Ta=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<wa.current)return;wa.current=r+220;let i=ba.current?.index??k.findIndex(e=>e.id===Bi),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&Ca(k[a].id)};(0,x.useEffect)(()=>{t&&Ca(t)},[t]),(0,x.useEffect)(()=>{ce().then(e=>ke(e.available),()=>ke([]))},[]),(0,x.useEffect)(()=>{ot().then(Ui,()=>Ui([]))},[]),(0,x.useEffect)(()=>{St().then(aa,()=>aa(null))},[]),(0,x.useEffect)(()=>{l().then(Qr,()=>void 0)},[]),(0,x.useEffect)(()=>{Ae().then(ze,()=>ze(null)),Se().then(m,()=>m(null)),lt().then(zt,()=>zt(Qe)),xe().then(Gt,()=>Gt(null)),Te().then(qt,()=>qt(null)),rn().then(xn,()=>xn([]))},[]),(0,x.useEffect)(()=>{let e=()=>void Fe().then(Nt,()=>Nt(null));e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!p)return;let t={...p,...e};Object.keys(e).every(e=>t[e]===p[e])||(m(t),Me(),m(await Oe(t)),n())},Ea=async e=>{if(!p)return;if(e===`startup`){await Ao(`none`),await $({startHidden:!1});return}let t=In[e];if(!t?.length)return;let n=await be(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Da=e=>e?p?.backgroundLooks[e]??null:null,Oa=e=>{let t=Da(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},ka=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Aa=e=>{p&&$({backgroundSource:e,backgroundLooks:ka(p),...Oa(e)})},ja=e=>{p&&$({...e,backgroundLooks:ka({...p,...e})})},Ma=()=>{if(!p)return;let e={...p.backgroundLooks};p.backgroundSource&&delete e[p.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Na=async e=>{let t=await Ie(e);if(!t||!p)return;let n=p.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:ka(p),...Oa(r)})},Pa=async()=>{let e=ua.trim();if(!p||!de(e))return;let t=p.backgroundCustom,n=`url:${e}`;da(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:ka(p),...Oa(n)})},Fa=e=>{if(!p)return;let t=p.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:p.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:ka(p),...Oa(null)}:{}})},Ia=async()=>{if(!p)return;let t=await pt();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;p.protectedPaths.includes(r)||await $({protectedPaths:[...p.protectedPaths,r]})},La=()=>{let e=Ir.trim();p&&e&&!p.protectedPaths.includes(e)&&(Lr(``),$({protectedPaths:[...p.protectedPaths,e]}))},Ra=()=>{if(!p||!Gn)return;let e=Gn.value.trim(),t=Gn.from;Jn(null),e.length!==0&&e!==t&&$({protectedPaths:p.protectedPaths.map(n=>n===t?e:n)})},za=e=>{p&&$({protectedPaths:p.protectedPaths.filter(t=>t!==e)})},Ba=async()=>{let e=await Ee();e.length>0&&await $({protectedPaths:e})},Va=()=>{if(!p||!Yn)return;let e=Yn.value.trim(),t=Yn.from;Fr(null),e&&e!==t&&$({directoryIndexBlacklist:p.directoryIndexBlacklist.map(n=>n===t?e:n)})},Ha=()=>{let e=Rr.trim();p&&e&&!p.directoryIndexBlacklist.includes(e)&&(zr(``),$({directoryIndexBlacklist:[...p.directoryIndexBlacklist,e]}))},Ua=async()=>{if(!p)return;let t=await pt();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;p.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...p.directoryIndexBlacklist,r]})},Wa=e=>{p&&$({directoryIndexBlacklist:p.directoryIndexBlacklist.filter(t=>t!==e)})},Ga=async()=>{let e=await be();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},Ka=()=>{if(!p||Br===null)return;let e=Br.trim()||d().timeFormatPattern;Vr(null),e!==p.timeFormatPattern&&$({timeFormatPattern:e})},qa=pe(p?.accentColor,_e),Ja=pe(p?.secondaryColor,he),Ya=(e,t)=>{p&&(Ge(e),Ge(t),$({accentColor:e,secondaryColor:t}))},Xa=async()=>{li(!0),Ii(null);try{Qr(await re())}catch{Ii(u(`could_not_check_for_updates`))}finally{li(!1)}},Za=async()=>{zi.current=!1,Ii(null),Li({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await s();e.ok||Qa(e.error??``)}catch(e){Qa(e instanceof Error?e.message:String(e))}},Qa=e=>Li(t=>t&&{...t,phase:`error`,error:e}),$a=()=>{Li(null),oe().catch(e=>Ii(e instanceof Error?e.message:String(e)))},eo=async()=>{Li(e=>e&&{...e,phase:`installing`});try{let e=await a();e.ok||Qa(e.error??u(`the_update_failed`))}catch(e){Qa(e instanceof Error?e.message:String(e))}};(0,x.useEffect)(()=>ae(e=>Li(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,x.useEffect)(()=>ie(e=>Li(t=>t&&{...t,changelog:e.text})),[]),(0,x.useEffect)(()=>{J?.phase!==`ready`||zi.current||(zi.current=!0,eo())},[J?.phase]);let to=async()=>{if(!p||!G)return;let e=G.name.trim()||`${G.accent.toUpperCase()} / ${G.secondary.toUpperCase()}`,t=[...p.themePresets,{name:e,accent:G.accent,secondary:G.secondary}];Zr(null),await $({themePresets:t})},no=async e=>{p&&await $({themePresets:p.themePresets.filter((t,n)=>n!==e)})},ro=async()=>{let e=wn.trim();if(e&&!E){D(!0),O(null);try{xn(await on(e,Pn)),En(``)}catch{O(u(`could_not_add_the_tag`))}finally{D(!1)}}},io=async(e,t)=>{xn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await sn(e,t)||O(u(`could_not_change_the_tag_s_color`))},ao=async e=>{if(E)return;D(!0),O(null);let t=await an(e);xn(await rn()),t||O(`"${e}" is still used by a folder whose index could not be updated.`),D(!1)},oo=async()=>{let e=Sn;if(!e||E)return;let t=e.value.trim();t.length===0||t===e.name?T(null):(D(!0),O(null),await cn(e.name,t)?(xn(await rn()),T(null)):O(`Could not rename "${e.name}".`),D(!1))},so=async e=>{let t=new Set(X.columns??Pe().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Re.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},co=async()=>{if(Vt)return;let e=!va;Ht(!0),Wt(null);try{let t=await dt(e),r=t.registered&&t.pathMatches;zt(t),m(e=>e&&{...e,linksEnabled:r}),n(),r!==e&&Wt(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Wt(`The request to Windows failed. Try again.`)}finally{Ht(!1)}},lo=async e=>{if(!We){Ze(!0);try{ze(await Ce(e)),n()}finally{Ze(!1)}}},uo=async()=>{if(ln||!p)return;let e=!_a;un(!0),pn(null);try{let t=await De(e);qt(t);let r=Z?t.registered&&t.pathMatches:e;m(e=>e&&{...e,defaultFileManager:r}),n(),Z&&r!==e&&pn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{pn(`The request to Windows failed. Try again.`)}finally{un(!1)}},fo=async()=>{if(!Jt){Xt(!0),C(null);try{let e=await je();Gt(e);let t=e.registered&&e.pathMatches;m(e=>e&&{...e,archiveHandler:t}),n(),t||C(`Windows did not accept the archive registration. Try again.`)}catch{C(`The request to Windows failed. Try again.`)}finally{Xt(!1)}}},po=async()=>{if(!Jt){Xt(!0),C(null);try{let e=await we();Gt(e),m(e=>e&&{...e,archiveHandler:!1}),n(),e.registered&&C(`The registration is still there. Try turning it off again.`)}catch{C(`The request to Windows failed. Try again.`)}finally{Xt(!1)}}},mo=async(e,t)=>{if(!p)return;let n={...p.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,x.useEffect)(()=>{Ye().then(Zi,()=>void 0)},[]);let ho=yt(p?.shortcuts),go=e=>e===Dn?Ke(p?.globalHotkey):ho[e],_o=(0,x.useMemo)(()=>{let e=new Map;for(let{id:t}of On)for(let n of t===Dn?Ke(p?.globalHotkey):ho[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[ho,p?.globalHotkey]),vo=e=>{let t=new Set;for(let n of go(e))for(let r of _o.get(n)??[]){if(r===e)continue;let n=On.find(e=>e.id===r);n&&t.add(u(n.label))}return[...t]},yo=(e,t)=>{$(e===Dn?{globalHotkey:t.length>0?it(t):null}:{shortcuts:{...p?.shortcuts,[e]:it(t)}})},bo=(e,t)=>{let n=[...go(e)];n.splice(t,1),yo(e,n)};(0,x.useEffect)(()=>{if(!w)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...go(w.action)];w.index>=0?t[w.index]=e:t.includes(e)||t.push(e),mn(null),_n(``),yo(w.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){mn(null),_n(``);return}if(e(n.key)){w.action===`openInNewTab`?t(nt(n)):_n(nt(n));return}let r=nt(n);r&&t(r)},r=t=>{e(t.key)&&_n(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[w,p]);let xo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},So=(e,t)=>{let n=t??Hr[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};Ur(t=>({...t,[e]:void 0})),$(i)},Co=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;Gi(null),await $({sharePortMode:`custom`,sharePort:n}),await tt(n,`custom`)},wo=async e=>{let t=e===`custom`,n=t?p?.sharePort??d().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await tt(n,t?`custom`:`random`)};(0,x.useEffect)(()=>{Xe().then(Yi,()=>void 0)},[]);let To=async()=>{Ki.length!==0&&(Yi(await Ue(Ki)),qi(``))},Eo=async()=>{Yi(await Ue(null))},Do=async()=>{let e=await Ie([`.pfx`,`.p12`]);e&&($i(e),ta(``),ra(null))},Oo=async()=>{if(Qi)try{Zi(await Ve(Qi,ea.length>0?ea:null)),$i(null),ta(``),ra(null)}catch(e){ra(e instanceof Error?e.message:String(e))}},ko=async()=>{try{Zi(await Le()),ra(null)}catch(e){ra(e instanceof Error?e.message:String(e))}},Ao=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;la(!0),sa(null);try{let e=await st(t);aa(e),sa(e.error),e.error||await $({startupMode:t})}finally{la(!1)}},jo=async e=>{await $({galleryRoots:e.length>0?e:null})},Mo=async()=>{let e=await pt(),t=p?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await jo([...t,e])},No=async()=>{let e=mt.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await mo(e,Tt),xt(``))},Po=async(e,t)=>{let n={...p?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return(0,S.jsxs)(Kn,{children:[(0,S.jsxs)(qn,{ref:fa,children:[(0,S.jsxs)(j,{ref:Q(`application`),children:[(0,S.jsx)(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>Y({id:`application`,label:`application`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsx)(I,{children:u(`version`)}),(0,S.jsx)(B,{children:e?`v${e.version}`:`—`})]}),(0,S.jsxs)(N,{children:[(0,S.jsx)(I,{children:u(`platform`)}),(0,S.jsx)(B,{children:e?.platform??`—`})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`language`)}),(0,S.jsx)(R,{children:u(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(Wn,{disabled:!p,onChange:e=>void $({language:e}),options:[Nn,...me.length>0?me:[kn]],value:p?.language??kn})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`picker_window_size`)}),(0,S.jsx)(R,{children:u(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(W,{inputMode:`numeric`,onBlur:e=>So(`width`,e.currentTarget.value),onChange:e=>Ur(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Hr.width??String(p?.pickerWindowWidth??d().pickerWindowWidth)}),(0,S.jsx)(B,{children:`×`}),(0,S.jsx)(W,{inputMode:`numeric`,onBlur:e=>So(`height`,e.currentTarget.value),onChange:e=>Ur(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Hr.height??String(p?.pickerWindowHeight??d().pickerWindowHeight)})]})]}),Z&&(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`windows_properties`)}),(0,S.jsx)(R,{children:u(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(H,{$on:p?.systemPropertiesSheet??d().systemPropertiesSheet,disabled:!p,onClick:()=>void $({systemPropertiesSheet:!p?.systemPropertiesSheet}),type:`button`,children:(0,S.jsx)(U,{})})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`web_server_port`)}),(0,S.jsx)(R,{children:u(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(wt,{disabled:!p,onChange:e=>void wo(e),options:[{value:`random`,label:u(`random`)},{value:`custom`,label:u(`custom_port`)}],value:p?.sharePortMode??d().sharePortMode,width:160})})]}),p?.sharePortMode===`custom`&&(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`custom_port`)}),(0,S.jsx)(R,{children:u(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(W,{inputMode:`numeric`,onBlur:e=>void Co(e.currentTarget.value),onChange:e=>Gi(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:Wi??(p?.sharePort?String(p.sharePort):``)})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`link_paths`)}),(0,S.jsx)(R,{children:u(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(wt,{disabled:!p,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:u(`relative`)},{value:`absolute`,label:u(`absolute`)}],value:p?.linkPathMode??d().linkPathMode,width:160})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`open_yafm_links`)}),(0,S.jsx)(R,{children:u(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Lt.registered&&!Lt.pathMatches&&(0,S.jsx)(z,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Lt.registeredPath??`?`})}),Ut&&(0,S.jsx)(z,{children:Ut})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Xr,{$on:va,children:u(va?`active`:`off`)}),(0,S.jsx)(H,{$on:va,disabled:Vt,onClick:()=>void co(),title:u(va?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,S.jsx)(U,{})})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`use_as_the_default_file_manager`)}),(0,S.jsx)(R,{children:u(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Kt?.registered&&!Kt.pathMatches&&(0,S.jsx)(z,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Kt.registeredPath??`?`})}),fn&&(0,S.jsx)(z,{children:fn})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Xr,{$on:_a,children:u(_a?`active`:`off`)}),(0,S.jsx)(H,{$on:_a,disabled:!p||ln,onClick:()=>void uo(),title:u(_a?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,S.jsx)(U,{})})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`open_archives_with_this_app`)}),(0,S.jsx)(R,{children:u(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,S.jsx)(R,{children:u(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),y?.registered&&!y.pathMatches&&(0,S.jsx)(z,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:y.registeredPath??`?`})}),tn&&(0,S.jsx)(z,{children:tn})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Xr,{$on:ha,children:u(ha?`active`:`off`)}),(0,S.jsxs)(q,{disabled:!p||Jt||ha,onClick:()=>void fo(),type:`button`,children:[(0,S.jsx)(Qt,{size:13}),u(`register`)]}),e?.platform===`windows`&&(0,S.jsxs)(q,{onClick:()=>void se(`ms-settings:defaultapps`),type:`button`,children:[(0,S.jsx)(Bt,{size:13}),u(`default_apps`)]}),(0,S.jsxs)(Yr,{disabled:!p||Jt||!ga,onClick:()=>void po(),type:`button`,children:[(0,S.jsx)(g,{size:13}),u(`unregister`)]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`reopen_the_tabs_that_were_open`)}),(0,S.jsx)(R,{children:u(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,S.jsx)(H,{$on:p?.restoreTabs??d().restoreTabs,disabled:!p,onClick:()=>void $({restoreTabs:!p?.restoreTabs}),type:`button`,children:(0,S.jsx)(U,{})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`share-access`),children:[(0,S.jsx)(A,{note:`share_access_note`,title:`share_access`,onReset:()=>Y({id:`share-access`,label:`share_access`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`share_access_require_approval`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`share_access_note`)})]}),(0,S.jsx)(H,{$on:p?.shareAccessEnabled??d().shareAccessEnabled,disabled:!p,onClick:()=>void $({shareAccessEnabled:!(p?.shareAccessEnabled??d().shareAccessEnabled)}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsx)(P,{children:(0,S.jsx)(I,{children:u(`share_access_approval_minutes`)})}),(0,S.jsx)(F,{children:(0,S.jsx)(Wr,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:p?.shareApprovalMinutes??d().shareApprovalMinutes})})]}),(0,S.jsxs)(N,{children:[(0,S.jsx)(P,{children:(0,S.jsx)(I,{children:u(`share_access_denial_seconds`)})}),(0,S.jsx)(F,{children:(0,S.jsx)(Wr,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:p?.shareDenialSeconds??d().shareDenialSeconds})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(L,{children:(0,S.jsx)(I,{children:u(`password`)})}),(0,S.jsx)(R,{children:u(`share_access_password_note`)}),Ji&&(0,S.jsx)(R,{children:u(`share_access_password_is_set`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Gr,{autoComplete:`new-password`,onChange:e=>qi(e.target.value),placeholder:u(`password`),type:`password`,value:Ki}),(0,S.jsxs)(q,{disabled:Ki.length===0,onClick:()=>void To(),type:`button`,children:[(0,S.jsx)(Ot,{size:13}),u(`save`)]}),Ji&&(0,S.jsxs)(Yr,{onClick:()=>void Eo(),type:`button`,children:[(0,S.jsx)(g,{size:13}),u(`clear`)]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`share_access_https`)}),(0,S.jsx)(R,{children:u(`share_access_https_note`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Xr,{$on:p?.shareHttps??d().shareHttps,children:p?.shareHttps?u(`active`):u(`off`)}),(0,S.jsx)(H,{$on:p?.shareHttps??d().shareHttps,disabled:!p,onClick:()=>void $({shareHttps:!(p?.shareHttps??d().shareHttps)}),title:p?.shareHttps?u(`share_access_https_off`):u(`share_access_https_on`),type:`button`,children:(0,S.jsx)(U,{})})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`share_access_certificate`)}),(0,S.jsx)(R,{children:Xi?`${Xi.subject} · ${u(`share_access_expires`)}: ${new Date(Xi.expiresAt).toLocaleString()}`:u(`share_access_certificate_self_signed`)}),Xi&&(0,S.jsx)(R,{children:Xi.selfSigned?u(`share_access_certificate_self_signed`):u(`share_access_certificate_imported`)}),na&&(0,S.jsx)(z,{children:na})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(V,{onClick:()=>void Do(),type:`button`,children:u(`share_access_import_certificate`)}),(0,S.jsx)(V,{onClick:()=>void ko(),type:`button`,children:u(`share_access_reset_certificate`)})]})]}),Qi&&(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`password`)}),(0,S.jsx)(R,{children:Qi})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Gr,{autoComplete:`off`,onChange:e=>ta(e.target.value),placeholder:u(`password`),type:`password`,value:ea}),(0,S.jsx)(V,{onClick:()=>void Oo(),type:`button`,children:u(`ok`)}),(0,S.jsx)(V,{onClick:()=>$i(null),type:`button`,children:u(`cancel`)})]})]}),(0,S.jsx)(N,{children:(0,S.jsxs)(P,{children:[(0,S.jsx)(L,{children:(0,S.jsx)(I,{children:u(`devices`)})}),(0,S.jsx)(R,{children:u(`share_access_devices_note`)})]})}),(0,S.jsx)(Rn,{approvalMinutes:p?.shareApprovalMinutes??d().shareApprovalMinutes,denialSeconds:p?.shareDenialSeconds??d().shareDenialSeconds})]})]}),(0,S.jsxs)(j,{ref:Q(`startup`),children:[(0,S.jsx)(A,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>Y({id:`startup`,label:`startup`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`start_with_the_computer`)}),(0,S.jsx)(R,{children:u(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),oa&&(0,S.jsx)(z,{children:oa}),ia&&!ia.supported&&(0,S.jsx)(z,{children:u(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(wt,{disabled:!p||ca||ia!==null&&!ia.supported,onChange:e=>void Ao(e),options:[{value:`none`,label:u(`none`)},{value:`shortcut`,label:u(`shortcut`)},{value:`task`,label:u(`scheduled_task`)}],value:ia?.mode??p?.startupMode??d().startupMode,width:170})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`start_hidden_in_the_tray`)}),(0,S.jsx)(R,{children:u(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(H,{$on:p?.startHidden??d().startHidden,disabled:!p,onClick:()=>void $({startHidden:!p?.startHidden}),type:`button`,children:(0,S.jsx)(U,{})})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`fonts`),children:[(0,S.jsx)(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>Y({id:`fonts`,label:`fonts`})}),(0,S.jsxs)(M,{children:[ut.map(e=>(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(e.label)}),(0,S.jsx)(R,{children:u(`falls_back_to_font_until_another_family_is_chosen`,{font:u(e.fallback)})})]}),(0,S.jsx)(F,{children:(0,S.jsx)(hn,{defaultLabel:u(e.fallback),disabled:!p,fonts:Hi,onChange:t=>void Po(e.id,t),sample:e.sample,value:p?.fonts?.[e.id]??null})})]},e.id)),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`reset`)}),(0,S.jsx)(R,{children:u(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(q,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,S.jsx)(b,{size:13}),u(`reset`)]})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`time`),children:[(0,S.jsx)(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>Y({id:`time`,label:`time_format`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(Zn,{children:[(0,S.jsxs)(Qn,{children:[(0,S.jsx)(I,{children:u(`format`)}),(0,S.jsx)(R,{children:u(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,S.jsx)(bi,{children:jn.map(e=>(0,S.jsx)(xi,{$active:(p?.timeFormat??d().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:u(e.label)},e.id))}),(p?.timeFormat??d().timeFormat)===`custom`&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Si,{"aria-label":u(`pattern`),onBlur:Ka,onChange:e=>Vr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ka()):e.key===`Escape`&&Vr(null)},spellCheck:!1,value:Br??p?.timeFormatPattern??d().timeFormatPattern}),(0,S.jsx)(R,{children:u(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,S.jsxs)(Ci,{children:[(0,S.jsx)(`span`,{children:u(`preview`)}),(0,S.jsx)(`code`,{children:fe(Mn,p?.timeFormat,Br??p?.timeFormatPattern)})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`relative_times`)}),(0,S.jsx)(R,{children:u(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Xr,{$on:p?.relativeTime??d().relativeTime,children:p?.relativeTime??d().relativeTime?u(`active`):u(`off`)}),(0,S.jsx)(H,{$on:p?.relativeTime??d().relativeTime,disabled:!p,onClick:()=>void $({relativeTime:!(p?.relativeTime??d().relativeTime)}),title:u(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,S.jsx)(U,{})})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`switch_to_the_full_time_after`)}),(0,S.jsx)(R,{children:u(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(dn,{disabled:!(p?.relativeTime??d().relativeTime),minutes:p?.relativeTimeWindowMinutes??d().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`updates`),children:[(0,S.jsx)(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsx)(I,{children:u(`current_version`)}),(0,S.jsx)(B,{children:e?`v${e.version}`:`—`})]}),(0,S.jsxs)(N,{children:[(0,S.jsx)(I,{children:u(`latest_version`)}),(0,S.jsx)(B,{children:K?`v${K.latest}`:`—`})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:K?K.available?u(`version_version_is_available`,{version:K.latest}):u(`you_are_on_the_latest_version`):u(`not_checked_yet`)}),(0,S.jsx)(R,{children:K?.available?u(`the_installer_downloads_installs_itself_and_closes_the_app`):u(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,S.jsxs)(F,{children:[K?.available&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(q,{onClick:()=>void te(),type:`button`,children:[(0,S.jsx)(Zt,{size:13}),u(`open_release_page`)]}),Z&&(0,S.jsxs)(q,{disabled:J!==null,onClick:()=>void Za(),type:`button`,children:[(0,S.jsx)(Rt,{size:13}),u(`download_and_install`)]})]}),(0,S.jsxs)(q,{disabled:ci||J!==null,onClick:()=>void Xa(),type:`button`,children:[(0,S.jsx)(b,{size:13}),u(ci?`checking`:`check_for_updates`)]}),(0,S.jsxs)(q,{onClick:()=>void o(),type:`button`,children:[(0,S.jsx)(Mt,{size:13}),u(`open_log_folder`)]}),(0,S.jsxs)(q,{onClick:()=>void ht(),type:`button`,children:[(0,S.jsx)(Mt,{size:13}),u(`open_crash_dumps`)]})]})]}),Pi&&(0,S.jsx)(N,{children:(0,S.jsx)(z,{children:Pi})})]})]}),(0,S.jsxs)(j,{ref:Q(`colors`),children:[(0,S.jsx)(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>Y({id:`colors`,label:`colors`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(Zn,{children:[(0,S.jsxs)(Qn,{children:[(0,S.jsx)(I,{children:u(`theme`)}),(0,S.jsx)(R,{children:u(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,S.jsx)(bi,{children:An.map(e=>(0,S.jsx)(xi,{$active:(p?.themeMode??d().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:u(e.label)},e.id))})]}),(0,S.jsxs)(Zn,{children:[(0,S.jsxs)(Qn,{children:[(0,S.jsx)(I,{children:u(`presets`)}),(0,S.jsx)(R,{children:u(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,S.jsxs)($n,{children:[$e.map(e=>(0,S.jsxs)(er,{$on:qa.toLowerCase()===e.accent&&Ja.toLowerCase()===e.secondary,onClick:()=>Ya(e.accent,e.secondary),title:`${u(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,S.jsxs)(tr,{$accent:e.accent,$secondary:e.secondary,children:[(0,S.jsx)(nr,{}),(0,S.jsx)(rr,{}),(0,S.jsx)(ir,{style:{background:e.accent}}),(0,S.jsx)(ar,{style:{background:e.secondary}}),(0,S.jsx)(or,{})]}),(0,S.jsx)(sr,{children:u(e.name)})]},e.name)),ma.map((e,t)=>(0,S.jsxs)(cr,{children:[(0,S.jsxs)(er,{$on:qa.toLowerCase()===e.accent.toLowerCase()&&Ja.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>Ya(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,S.jsxs)(tr,{$accent:e.accent,$secondary:e.secondary,children:[(0,S.jsx)(nr,{}),(0,S.jsx)(rr,{}),(0,S.jsx)(ir,{style:{background:e.accent}}),(0,S.jsx)(ar,{style:{background:e.secondary}}),(0,S.jsx)(or,{})]}),(0,S.jsx)(sr,{children:e.name})]}),(0,S.jsx)(lr,{onClick:()=>void no(t),title:u(`remove_preset`),type:`button`,children:(0,S.jsx)(g,{size:9})})]},`${e.name}-${t}`)),G?(0,S.jsxs)(dr,{children:[(0,S.jsxs)(tr,{$accent:G.accent,$secondary:G.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,S.jsx)(nr,{}),(0,S.jsx)(rr,{}),(0,S.jsx)(ir,{style:{background:G.accent}}),(0,S.jsx)(ar,{style:{background:G.secondary}}),(0,S.jsx)(or,{})]}),(0,S.jsx)(fr,{autoFocus:!0,maxLength:24,onChange:e=>Zr({...G,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),to()):e.key===`Escape`&&(e.preventDefault(),Zr(null))},placeholder:u(`preset_name`),spellCheck:!1,value:G.name}),(0,S.jsxs)(V,{onClick:()=>void to(),type:`button`,children:[(0,S.jsx)(Ot,{size:13}),u(`save`)]}),(0,S.jsxs)(V,{onClick:()=>Zr(null),type:`button`,children:[(0,S.jsx)(g,{size:13}),u(`cancel`)]})]}):(0,S.jsxs)(ur,{disabled:!p,onClick:()=>Zr({name:``,accent:qa,secondary:Ja}),title:u(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,S.jsx)(v,{size:12}),u(`add_preset`)]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`accent_color`)}),(0,S.jsx)(R,{children:u(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(vt,{ariaLabel:u(`accent_color`),disabled:!p,variant:`well`,value:qa,onChange:e=>void $({accentColor:e})}),(0,S.jsx)(Jr,{children:qa.toUpperCase()})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`secondary_color`)}),(0,S.jsx)(R,{children:u(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(vt,{ariaLabel:u(`secondary_color`),disabled:!p,variant:`well`,value:Ja,onChange:e=>void $({secondaryColor:e})}),(0,S.jsx)(Jr,{children:Ja.toUpperCase()})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`reset_colors`)}),(0,S.jsx)(R,{children:u(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(V,{disabled:!p,onClick:()=>{Ge(qa),Ge(Ja),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,S.jsx)(b,{size:13}),u(`reset`)]})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`background`),children:[(0,S.jsx)(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>Y({id:`background`,label:`background`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(Zn,{children:[(0,S.jsxs)(Qn,{children:[(0,S.jsx)(I,{children:u(`wallpaper`)}),(0,S.jsx)(R,{children:u(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,S.jsx)(oi,{children:(0,S.jsx)(si,{$active:!p?.backgroundSource,onClick:()=>Aa(null),title:u(`none`),type:`button`,children:(0,S.jsx)(fi,{children:u(`none`)})})}),(0,S.jsxs)(ri,{children:[at.map(e=>(0,S.jsxs)(ii,{children:[(0,S.jsx)(ai,{children:u(e.name)}),(0,S.jsx)(oi,{children:e.variants.map(t=>(0,S.jsx)(si,{$active:p?.backgroundSource===t.id,onClick:()=>Aa(t.id),title:`${u(e.name)} · ${u(t.preset)}`,type:`button`,children:(0,S.jsx)(`img`,{alt:``,src:ft===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,S.jsxs)(ii,{children:[(0,S.jsx)(ai,{children:u(`motion`)}),(0,S.jsx)(oi,{children:Ct.map(e=>(0,S.jsxs)(si,{$active:p?.backgroundSource===e.id,onClick:()=>Aa(e.id),title:u(e.name),type:`button`,children:[(0,S.jsx)(`img`,{alt:``,src:e.poster}),(0,S.jsx)(ui,{children:(0,S.jsx)(Ft,{size:11})})]},e.id))})]}),(0,S.jsxs)(ii,{children:[(0,S.jsx)(ai,{children:u(`custom`)}),(0,S.jsxs)(oi,{children:[(p?.backgroundCustom??[]).map(e=>(0,S.jsx)(Un,{active:p?.backgroundSource===`file:${e}`||p?.backgroundSource===`url:${e}`||p?.backgroundSource===e,onRemove:()=>Fa(e),onSelect:()=>Aa(de(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,S.jsxs)(di,{onClick:()=>void Na([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.bmp`,`.svg`]),type:`button`,children:[(0,S.jsx)(v,{size:12}),u(`image_2`)]}),(0,S.jsxs)(di,{onClick:()=>void Na([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,S.jsx)(v,{size:12}),u(`video`)]})]})]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`image_or_video_url`)}),(0,S.jsx)(R,{children:u(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(W,{onChange:e=>da(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Pa()},placeholder:`https://…`,value:ua}),(0,S.jsxs)(V,{disabled:!de(ua),onClick:()=>void Pa(),type:`button`,children:[(0,S.jsx)(v,{size:13}),u(`add`)]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsx)(I,{children:u(`blur`)}),(0,S.jsxs)(F,{children:[(0,S.jsx)(ni,{$fill:ct(p?.backgroundBlur??d().backgroundBlur,0,40),max:40,min:0,onChange:e=>ja({backgroundBlur:Number(e.target.value)}),type:`range`,value:p?.backgroundBlur??d().backgroundBlur}),(0,S.jsxs)(B,{children:[p?.backgroundBlur??d().backgroundBlur,`px`]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsx)(I,{children:u(`saturation`)}),(0,S.jsxs)(F,{children:[(0,S.jsx)(ni,{$fill:ct(p?.backgroundSaturation??d().backgroundSaturation,0,200),max:200,min:0,onChange:e=>ja({backgroundSaturation:Number(e.target.value)}),type:`range`,value:p?.backgroundSaturation??d().backgroundSaturation}),(0,S.jsxs)(B,{children:[p?.backgroundSaturation??d().backgroundSaturation,`%`]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsx)(I,{children:u(`brightness`)}),(0,S.jsxs)(F,{children:[(0,S.jsx)(ni,{$fill:ct(p?.backgroundBrightness??d().backgroundBrightness,40,150),max:150,min:40,onChange:e=>ja({backgroundBrightness:Number(e.target.value)}),type:`range`,value:p?.backgroundBrightness??d().backgroundBrightness}),(0,S.jsxs)(B,{children:[p?.backgroundBrightness??d().backgroundBrightness,`%`]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`reset_the_look`)}),(0,S.jsx)(R,{children:u(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(V,{disabled:!p||p.backgroundBlur===0&&p.backgroundSaturation===100&&p.backgroundBrightness===100&&!Da(p.backgroundSource),onClick:Ma,type:`button`,children:[(0,S.jsx)(b,{size:13}),u(`reset`)]})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`safety`),children:[(0,S.jsx)(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>Y({id:`safety`,label:`safety`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(Zn,{children:[(0,S.jsxs)(Qn,{children:[(0,S.jsx)(I,{children:u(`protected_folders`)}),(0,S.jsx)(R,{children:u(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,S.jsx)(pi,{children:(p?.protectedPaths??[]).map(e=>(0,S.jsxs)(mi,{children:[(0,S.jsx)(hi,{"aria-label":u(`protected_path`),onBlur:Ra,onChange:t=>Jn({from:e,value:t.target.value}),onFocus:()=>Jn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ra()):e.key===`Escape`&&Jn(null)},spellCheck:!1,value:Gn?.from===e?Gn.value:e}),(0,S.jsx)(gi,{onClick:()=>za(e),title:u(`remove`),type:`button`,children:(0,S.jsx)(g,{size:10})})]},e))}),(0,S.jsxs)(vi,{children:[(0,S.jsx)(yi,{"aria-label":u(`new_protected_rule`),onChange:e=>Lr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),La())},placeholder:`*.log`,spellCheck:!1,value:Ir}),(0,S.jsxs)(V,{onClick:La,type:`button`,children:[(0,S.jsx)(v,{size:13}),u(`add_the_rule`)]})]}),(0,S.jsxs)(_i,{children:[(0,S.jsxs)(V,{onClick:()=>void Ba(),type:`button`,children:[(0,S.jsx)(b,{size:13}),u(`restore_defaults`)]}),(0,S.jsxs)(V,{onClick:()=>void Ia(),type:`button`,children:[(0,S.jsx)(Mt,{size:13}),u(`add_folder_2`)]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`confirmation_delay`)}),(0,S.jsx)(R,{children:u(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(ni,{$fill:ct(p?.deleteDelaySeconds??d().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:p?.deleteDelaySeconds??d().deleteDelaySeconds}),(0,S.jsxs)(B,{children:[p?.deleteDelaySeconds??d().deleteDelaySeconds,`s`]})]})]})]})]}),(0,S.jsxs)(j,{ref:Q(`tags`),children:[(0,S.jsx)(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(vt,{ariaLabel:u(`color_of_the_new_tag`),value:Pn,onChange:Ln}),(0,S.jsx)(W,{onChange:e=>En(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ro())},placeholder:u(`new_tag`),spellCheck:!1,value:wn})]}),(0,S.jsx)(R,{children:u(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(V,{disabled:E||wn.trim().length===0,onClick:()=>void ro(),type:`button`,children:[(0,S.jsx)(v,{size:13}),u(`add`)]})})]}),Cn&&(0,S.jsx)(N,{children:(0,S.jsx)(z,{children:Cn})}),bn.length===0&&(0,S.jsx)(N,{children:(0,S.jsx)(R,{children:u(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),bn.map(e=>(0,S.jsx)(N,{children:Sn?.name===e.name?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(vt,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:E,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void io(e.name,t)}),(0,S.jsx)(qr,{autoFocus:!0,disabled:E,onChange:t=>T({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),oo()):e.key===`Escape`&&(e.preventDefault(),T(null))},value:Sn.value})]}),(0,S.jsx)(R,{children:u(`press_enter_to_save_escape_to_cancel`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsxs)(V,{disabled:E,onClick:()=>void oo(),type:`button`,children:[(0,S.jsx)(Ot,{size:13}),u(`save`)]}),(0,S.jsxs)(V,{disabled:E,onClick:()=>T(null),type:`button`,children:[(0,S.jsx)(g,{size:13}),u(`cancel`)]})]})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(vt,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:E,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void io(e.name,t)}),(0,S.jsx)(I,{children:e.name})]}),(0,S.jsx)(R,{children:ye(u,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsxs)(V,{disabled:E,onClick:()=>T({name:e.name,value:e.name}),type:`button`,children:[(0,S.jsx)($t,{size:13}),u(`edit`)]}),(0,S.jsxs)(Yr,{disabled:E,onClick:()=>void ao(e.name),type:`button`,children:[(0,S.jsx)(jt,{size:13}),u(`remove`)]})]})]})},e.name))]})]}),(0,S.jsxs)(j,{ref:Q(`files-view`),children:[(0,S.jsx)(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>Y({id:`files-view`,label:`files_view`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`default_view`)}),(0,S.jsx)(R,{children:u(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(ei,{children:[(0,S.jsx)(ti,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:u(`list`)}),(0,S.jsx)(ti,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:u(`grid`)})]})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`list_icon_size`)}),(0,S.jsx)(R,{children:u(`the_icon_in_the_list_rows`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(ni,{$fill:ct(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,S.jsxs)(B,{children:[X.iconSize,`px`]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`grid_size`)}),(0,S.jsx)(R,{children:u(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(ni,{$fill:ct(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,S.jsxs)(B,{children:[X.gridSize,`px`]})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`selection_checkboxes`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,S.jsx)(H,{$on:p?.showCheckboxes??d().showCheckboxes,disabled:!p,onClick:()=>void $({showCheckboxes:!(p?.showCheckboxes??d().showCheckboxes)}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`open_with_a_single_click`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,S.jsx)(H,{$on:p?.openOnSingleClick??d().openOnSingleClick,disabled:!p,onClick:()=>void $({openOnSingleClick:!(p?.openOnSingleClick??d().openOnSingleClick)}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`open_the_file_tray_while_dragging`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,S.jsx)(H,{$on:p?.trayAutoShow??d().trayAutoShow,disabled:!p,onClick:()=>void $({trayAutoShow:!(p?.trayAutoShow??d().trayAutoShow)}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`confirm_before_deleting`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,S.jsx)(H,{$on:p?.confirmDelete??d().confirmDelete,disabled:!p,onClick:()=>void $({confirmDelete:!(p?.confirmDelete??d().confirmDelete)}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`automatic_rename_suffix`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(wt,{disabled:!p,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:p?.conflictNameStyle??d().conflictNameStyle,width:160})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`default_conflict_handling`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(wt,{disabled:!p,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:u(`no_action_selected`)},{value:`overwrite`,label:u(`overwrite`)},{value:`rename`,label:u(`rename`)},{value:`skip`,label:u(`skip`)}],value:p?.conflictDefaultAction??d().conflictDefaultAction,width:160})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`remember_the_last_conflict_choice`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(H,{$on:p?.conflictRememberChoice??d().conflictRememberChoice,disabled:!p,onClick:()=>void $({conflictRememberChoice:!(p?.conflictRememberChoice??d().conflictRememberChoice)}),type:`button`,children:(0,S.jsx)(U,{})})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`play_audio_in_video_previews`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,S.jsx)(H,{$on:p?.previewVideoAudio??d().previewVideoAudio,disabled:!p,onClick:()=>void $({previewVideoAudio:!(p?.previewVideoAudio??d().previewVideoAudio)}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`autoplay_video_previews`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,S.jsx)(H,{$on:p?.previewVideoAutoplay??d().previewVideoAutoplay,disabled:!p,onClick:()=>void $({previewVideoAutoplay:!(p?.previewVideoAutoplay??d().previewVideoAutoplay)}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`preview_panel_under_the_list`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,S.jsx)(H,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsx)(N,{children:(0,S.jsxs)(P,{children:[(0,S.jsxs)(L,{children:[(0,S.jsx)(I,{children:u(`columns`)}),(0,S.jsx)(h,{})]}),(0,S.jsx)(R,{children:u(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,S.jsx)(N,{children:(0,S.jsxs)(wi,{children:[Re.map(e=>(0,S.jsxs)(Ti,{children:[(0,S.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void so(e.id),type:`checkbox`}),(0,S.jsx)(`span`,{children:u(e.label)})]},e.id)),(0,S.jsxs)(Ti,{children:[(0,S.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void so(`linkTarget`),type:`checkbox`}),(0,S.jsx)(`span`,{children:u(`link_target_after_the_name`)})]})]})})]}),(0,S.jsxs)(Fi,{children:[u(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,S.jsx)(h,{}),` `,u(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,S.jsxs)(j,{ref:Q(`shortcuts`),children:[(0,S.jsx)(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>Y({id:`shortcuts`,label:`shortcuts`})}),(0,S.jsxs)(M,{children:[On.map(({id:e,label:t,note:n})=>{let r=go(e),i=w?.action===e,a=vo(e);return(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(t)}),(0,S.jsx)(R,{children:u(n)}),a.length>0&&(0,S.jsx)(Mi,{children:u(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(Ei,{children:[r.map((t,n)=>(0,S.jsxs)(Di,{$conflict:(_o.get(t)?.length??0)>1,$listening:i&&w.index===n,children:[(0,S.jsx)(Oi,{onClick:()=>mn({action:e,index:n}),title:u(`click_to_record_this_shortcut_again`),type:`button`,children:i&&w.index===n?gn.length>0?`${Je(gn)} + …`:u(`press_a_key`):Je(t)}),(0,S.jsx)(ki,{onClick:()=>bo(e,n),title:u(`remove`),type:`button`,children:(0,S.jsx)(g,{size:9})})]},t+`-`+n)),r.length===0&&(0,S.jsx)(Ai,{children:u(`none`)}),(0,S.jsx)(ji,{$listening:i&&w.index<0,onClick:()=>mn({action:e,index:-1}),title:u(`add`),type:`button`,children:i&&w.index<0?gn.length>0?`${Je(gn)} + …`:u(`press_a_key`):(0,S.jsx)(v,{size:11})})]})})]},e)}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`reset`)}),(0,S.jsx)(R,{children:u(`back_to_the_default_combination_for_every_action`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(q,{onClick:()=>void $({shortcuts:rt(He()),globalHotkey:null}),type:`button`,children:[(0,S.jsx)(b,{size:13}),u(`reset`)]})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`memory`),children:[(0,S.jsx)(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(Nr,{children:[(0,S.jsxs)(Pr,{children:[(0,S.jsx)(I,{children:u(`process_memory`)}),(0,S.jsx)(B,{children:_?`${ge(_.private)} · ${yr(_.private,_.available)}`:`—`})]}),(0,S.jsx)(Be,{duration:220,floor:2,height:6,radius:3,ratio:_?_.private/Math.max(_.available,1):0,tone:le(_?_.private/Math.max(_.available,1):0)}),(0,S.jsx)(R,{children:_?u(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:ge(_.available),resident:ge(_.workingSet)}):u(`reading_the_current_usage`)})]}),(0,S.jsxs)(Nr,{children:[(0,S.jsxs)(Pr,{children:[(0,S.jsx)(I,{children:u(`managed_heap`)}),(0,S.jsx)(B,{children:_?`${ge(_.managed)} · ${yr(_.managed,_.private)}`:`—`})]}),(0,S.jsx)(Be,{duration:220,floor:2,height:6,radius:3,ratio:_?_.managed/Math.max(_.private,1):0,tone:`var(--accent-secondary)`}),(0,S.jsx)(R,{children:u(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,S.jsxs)(Nr,{children:[(0,S.jsxs)(Pr,{children:[(0,S.jsx)(I,{children:u(`native_and_runtime`)}),(0,S.jsx)(B,{children:_?`${ge(Math.max(0,_.private-_.managed))} · ${yr(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),(0,S.jsx)(Be,{duration:220,floor:2,height:6,radius:3,ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,tone:`var(--accent-primary)`}),(0,S.jsx)(R,{children:u(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`free_memory`)}),(0,S.jsx)(R,{children:u(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(q,{onClick:()=>void gt().then(Nt),type:`button`,children:[(0,S.jsx)(Yt,{size:13}),u(`trim_now`)]})})]}),Z&&(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`release_webview_memory`)}),(0,S.jsx)(R,{children:u(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(q,{disabled:Pt,onClick:()=>{It(!0),bt().finally(()=>It(!1))},type:`button`,children:[(0,S.jsx)(Yt,{size:13}),u(`release_now`)]})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`automatic_trim`)}),(0,S.jsx)(R,{children:u(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(H,{$on:p?.memoryAutoTrim??d().memoryAutoTrim,disabled:!p,onClick:()=>void $({memoryAutoTrim:!(p?.memoryAutoTrim??d().memoryAutoTrim)}),type:`button`,children:(0,S.jsx)(U,{})})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`heap_threshold_mb`)}),(0,S.jsx)(R,{children:u(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(Wr,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:p?.memoryTrimThresholdMb??d().memoryTrimThresholdMb})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`check_every_seconds`)}),(0,S.jsx)(R,{children:u(`seconds_between_background_memory_checks`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(Wr,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:p?.memoryTrimIntervalSeconds??d().memoryTrimIntervalSeconds})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`trim_when_hidden_to_the_tray`)}),(0,S.jsx)(R,{children:u(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(H,{$on:p?.memoryTrimOnTray??d().memoryTrimOnTray,disabled:!p,onClick:()=>void $({memoryTrimOnTray:!(p?.memoryTrimOnTray??d().memoryTrimOnTray)}),type:`button`,children:(0,S.jsx)(U,{})})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`overview`),children:[(0,S.jsx)(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>Y({id:`overview`,label:`overview`})}),(0,S.jsx)(M,{children:(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`recent_items`)}),(0,S.jsx)(R,{children:u(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(W,{max:50,min:0,onChange:e=>void xo(Number(e.target.value)),type:`number`,value:p?.recentLimit??d().recentLimit})})]})})]}),(0,S.jsxs)(j,{ref:Q(`gallery`),children:[(0,S.jsx)(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>Y({id:`gallery`,label:`gallery`})}),(0,S.jsxs)(M,{children:[(p?.galleryRoots??[]).map(e=>(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:ve(e)}),(0,S.jsx)(R,{children:e})]}),(0,S.jsx)(F,{children:(0,S.jsx)(Ni,{onClick:()=>void jo((p?.galleryRoots??[]).filter(t=>t!==e)),title:u(`stop_scanning_this_folder`),type:`button`,children:(0,S.jsx)(g,{size:12})})})]},e)),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`scan_folders`)}),(0,S.jsx)(R,{children:(p?.galleryRoots??[]).length===0?u(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):u(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,S.jsx)(F,{children:(0,S.jsxs)(q,{onClick:()=>void Mo(),type:`button`,children:[(0,S.jsx)(Mt,{size:13}),u(`choose_folder`)]})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`icons`),children:[(0,S.jsx)(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>Y({id:`icons`,label:`icons`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`use_system_file_icons`)}),(0,S.jsx)(R,{children:u(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,S.jsx)(H,{$on:p?.systemIcons??d().systemIcons,disabled:!p,onClick:()=>void $({systemIcons:!p?.systemIcons}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`use_custom_folder_icons`)}),(0,S.jsx)(R,{children:u(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,S.jsx)(H,{$on:p?.customFolderIcons??d().customFolderIcons,disabled:!p,onClick:()=>void $({customFolderIcons:!p?.customFolderIcons}),type:`button`,children:(0,S.jsx)(U,{})})]})]})]}),(0,S.jsxs)(j,{ref:Q(`extension-icons`),children:[(0,S.jsx)(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>Y({id:`extension-icons`,label:`icons_by_extension`})}),(0,S.jsxs)(M,{children:[Object.entries(p?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:e}),(0,S.jsx)(R,{children:Vn(u,t)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Hn,{source:t}),(0,S.jsx)(Ni,{onClick:()=>void mo(e,null),title:u(`remove_this_rule`),type:`button`,children:(0,S.jsx)(g,{size:12})})]})]},e)),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`add_a_rule`)}),(0,S.jsx)(R,{children:u(`extension_and_the_icon_to_draw_for_it`)})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(W,{onChange:e=>xt(e.target.value),placeholder:`.psd`,spellCheck:!1,value:mt}),(0,S.jsxs)($r,{children:[(0,S.jsx)(Ni,{onClick:()=>At(e=>!e),title:u(`choose_the_icon`),type:`button`,children:(0,S.jsx)(Hn,{source:Tt})}),kt&&(0,S.jsx)(_t,{allowDefault:!1,onClose:()=>At(!1),onPick:e=>{Et(e??`file`),At(!1)},value:Tt})]}),(0,S.jsx)(Ni,{onClick:()=>void No(),title:u(`add_the_rule`),type:`button`,children:(0,S.jsx)(v,{size:13})})]})]})]})]}),(0,S.jsxs)(j,{ref:Q(`folder-index`),children:[(0,S.jsx)(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>Y({id:`folder-index`,label:`folder_index`})}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,S.jsx)(R,{children:u(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,S.jsx)(H,{$on:p?.writeDirectoryIndex??d().writeDirectoryIndex,disabled:!p,onClick:()=>void $({writeDirectoryIndex:!p?.writeDirectoryIndex}),type:`button`,children:(0,S.jsx)(U,{})})]}),(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`folder_size_lifetime`)}),(0,S.jsx)(R,{children:u(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,S.jsx)(F,{children:(0,S.jsx)(W,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:p?.directoryIndexSizeDays??d().directoryIndexSizeDays})})]}),(0,S.jsxs)(Zn,{children:[(0,S.jsxs)(Qn,{children:[(0,S.jsx)(I,{children:u(`directory_index_blacklist`)}),(0,S.jsx)(R,{children:u(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,S.jsx)(pi,{children:(p?.directoryIndexBlacklist??[]).map(e=>(0,S.jsxs)(mi,{children:[(0,S.jsx)(hi,{"aria-label":u(`directory_index_blacklist_rule`),onBlur:Va,onChange:t=>Fr({from:e,value:t.target.value}),onFocus:()=>Fr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Va()):e.key===`Escape`&&Fr(null)},spellCheck:!1,value:Yn?.from===e?Yn.value:e}),(0,S.jsx)(gi,{onClick:()=>Wa(e),title:u(`remove`),type:`button`,children:(0,S.jsx)(g,{size:10})})]},e))}),(0,S.jsxs)(vi,{children:[(0,S.jsx)(yi,{"aria-label":u(`directory_index_blacklist_rule`),onChange:e=>zr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Ha())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Rr}),(0,S.jsxs)(V,{onClick:Ha,type:`button`,children:[(0,S.jsx)(v,{size:13}),u(`add_the_rule`)]})]}),(0,S.jsxs)(_i,{children:[(0,S.jsxs)(V,{onClick:Ga,type:`button`,children:[(0,S.jsx)(b,{size:13}),u(`restore_defaults`)]}),(0,S.jsxs)(V,{onClick:()=>void Ua(),type:`button`,children:[(0,S.jsx)(Mt,{size:13}),u(`add_folder_2`)]})]})]})]}),!(p?.writeDirectoryIndex??d().writeDirectoryIndex)&&(0,S.jsx)(et,{lineHeight:1.6,padding:`9px 11px`,size:11,children:Bn(u,e?.platform)})]}),(0,S.jsxs)(j,{ref:Q(`files`),children:[(0,S.jsx)(A,{note:`what_the_listings_include`,title:`files`}),(0,S.jsxs)(M,{children:[(0,S.jsxs)(N,{children:[(0,S.jsxs)(P,{children:[(0,S.jsx)(I,{children:u(`show_hidden_files`)}),(0,S.jsxs)(R,{children:[u(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),f?.overridden&&(0,S.jsx)(Kr,{disabled:We,onClick:()=>void lo(null),type:`button`,children:u(`follow_system`)})]})]}),(0,S.jsxs)(F,{children:[(0,S.jsx)(Xr,{$on:f?.showHidden??!1,children:f?.overridden?zn(u,f.showHidden):u(`follow_system`)}),(0,S.jsx)(H,{$on:f?.showHidden??!1,disabled:!f||We,onClick:()=>void lo(!(f?.showHidden??!1)),title:u(`show_hidden_files`),type:`button`,children:(0,S.jsx)(U,{})})]})]}),(0,S.jsxs)(N,{children:[(0,S.jsx)(I,{children:u(`protected_operating_system_files`)}),(0,S.jsx)(B,{children:zn(u,f?.showSystem)})]})]}),(0,S.jsx)(Fi,{children:u(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,S.jsxs)(pr,{onClick:()=>yn(!0),type:`button`,children:[(0,S.jsx)(Zt,{size:13}),u(`open_source_attribution`)]})]}),(0,S.jsxs)(mr,{"aria-label":u(`settings_sections`),onWheel:Ta,ref:ya,children:[(0,S.jsx)(hr,{children:u(`sections`)}),(0,S.jsx)(gr,{children:k.map(({id:e,label:t})=>(0,S.jsxs)(_r,{$active:Bi===e,"data-section":e,onClick:()=>Ca(e),type:`button`,children:[(0,S.jsx)(Xn,{children:Fn[t]}),(0,S.jsx)(`span`,{children:u(t)})]},e))}),(0,S.jsx)(vr,{children:u(`changes_are_saved_as_you_make_them`)})]}),vn&&(0,S.jsx)(x.Suspense,{fallback:null,children:(0,S.jsx)(Tn,{onClose:()=>yn(!1)})}),Ri&&(0,S.jsx)(Ne,{confirmLabel:u(`restore_defaults`),message:u(`restore_section_to_its_defaults`,{section:u(Ri.label)}),onCancel:()=>Y(null),onConfirm:()=>{let e=Ri;Y(null),Ea(e.id)},open:!0,title:u(`restore_defaults`)}),J&&(0,nn.createPortal)((0,S.jsx)(Sr,{children:(0,S.jsxs)(Cr,{"aria-modal":`true`,role:`dialog`,children:[(0,S.jsxs)(wr,{children:[(0,S.jsx)(`h2`,{children:u(`software_update`)}),(0,S.jsx)(`p`,{children:K?.latest?u(`version_version`,{version:K.latest}):u(`preparing_the_update`)})]}),(0,S.jsx)(Tr,{children:u(`changelog`)}),J.changelog?(0,S.jsx)(Er,{onClick:Or,children:(0,S.jsx)(c,{source:J.changelog})}):(0,S.jsx)(Dr,{children:J.phase===`changelog`?u(`loading_the_changelog`):u(`the_changelog_could_not_be_loaded`)}),(0,S.jsxs)(kr,{children:[(0,S.jsx)(`span`,{children:br(J,u)}),(0,S.jsx)(`span`,{children:xr(J)})]}),(0,S.jsx)(Ar,{children:(0,S.jsx)(jr,{$percent:Math.max(0,Math.min(100,J.percent))})}),J.error&&(0,S.jsx)(z,{children:J.error}),(0,S.jsxs)(Mr,{children:[(J.phase===`changelog`||J.phase===`downloading`)&&(0,S.jsxs)(q,{onClick:()=>void $a(),type:`button`,children:[(0,S.jsx)(g,{size:13}),u(`cancel`)]}),J.phase===`ready`&&(0,S.jsxs)(q,{onClick:()=>void eo(),type:`button`,children:[(0,S.jsx)(en,{size:13}),u(`install_update`)]}),J.phase===`installing`&&(0,S.jsxs)(q,{disabled:!0,type:`button`,children:[(0,S.jsx)(b,{size:13}),u(`installing`)]}),(J.phase===`ready`||J.phase===`error`||J.phase===`cancelled`||J.phase===`installing`)&&(0,S.jsxs)(q,{onClick:()=>Li(null),type:`button`,children:[(0,S.jsx)(g,{size:13}),u(`close`)]})]})]})}),document.body)]})}function Rn({approvalMinutes:e,denialSeconds:t}){let r=i(),[a,o]=(0,x.useState)([]),[s,c]=(0,x.useState)(!1),[l,ee]=(0,x.useState)(()=>Date.now());(0,x.useEffect)(()=>{let e=window.setInterval(()=>ee(Date.now()),1e3);return()=>window.clearInterval(e)},[]),(0,x.useEffect)(()=>{let e=()=>void We().then(o,()=>o([]));if(e(),n.available)return n.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,x.useEffect)(()=>{a.some(e=>e.expiresAt>0&&e.expiresAt<=l)&&We().then(o,()=>void 0)},[l,a]);let u=e=>{let t=Math.max(0,Math.ceil((e-l)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},te=async(e,t,n)=>{c(!0);try{o(await p(e,t,n))}finally{c(!1)}},ne=async()=>{if(window.confirm(r(`share_access_clear_devices_confirm`))){c(!0);try{o(await ft())}finally{c(!1)}}},re=async e=>{c(!0);try{o(await Et(e))}finally{c(!1)}},ie=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_allowed`)} · ${r(`share_access_expired`)}`:r(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_denied`)} · ${r(`share_access_expired`)}`:r(`share_access_denied`),ae=a.filter(e=>e.state===`allowed`||e.state===`denied`),oe=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,S.jsxs)(Fr,{children:[ae.length>0&&(0,S.jsxs)(Lr,{children:[(0,S.jsxs)(Ur,{children:[r(`devices`),` · `,ae.length]}),(0,S.jsx)(Br,{disabled:s,onClick:()=>void ne(),title:r(`share_access_clear_devices`),type:`button`,children:(0,S.jsx)(jt,{size:13})})]}),ae.length===0&&(0,S.jsx)(Ir,{children:r(`share_access_no_devices`)}),ae.map(n=>(0,S.jsxs)(Rr,{children:[(0,S.jsxs)(Vr,{children:[(0,S.jsx)(Hr,{children:n.name||n.address||n.id}),(0,S.jsxs)(Ur,{children:[n.address,n.address?` · `:``,r(`share_access_last_seen`),`: `,new Date(n.lastSeen).toLocaleString()]}),(0,S.jsxs)(Ur,{title:oe(n),children:[ie(n),` · `,n.expiresAt===0?r(`share_access_forever`):r(`share_access_expires_in`,{time:u(n.expiresAt)})]})]}),(0,S.jsxs)(zr,{children:[(0,S.jsx)(wt,{disabled:s,onChange:e=>{let[t,r]=e.split(`:`);te(n.id,t,r===`forever`)},options:[{value:`allowed:timed`,label:r(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:r(`share_access_allow_forever`)},{value:`denied:timed`,label:r(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:r(`share_access_block_forever`)}],value:n.state===`allowed`?n.expiresAt===0?`allowed:forever`:`allowed:timed`:n.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,S.jsx)(Br,{disabled:s,onClick:()=>void re(n.id),title:r(`remove`),type:`button`,children:(0,S.jsx)(jt,{size:13})})]})]},n.id))]})}function zn(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function Bn(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function Vn(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function Hn({source:e}){let t=ke(e.startsWith(`file:`)?e.slice(5):null);return(0,S.jsx)(Pi,{children:t?(0,S.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,S.jsx)(Ze,{name:e,size:16})})}function Un({path:e,active:t,onSelect:n,onRemove:r}){let a=i(),o=de(e),s=f(o?null:e),c=o?e:s,l=m(e.split(/[?#]/)[0]);return(0,S.jsxs)(ci,{children:[(0,S.jsxs)(si,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,S.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,S.jsx)(`img`,{alt:``,src:c})),l&&(0,S.jsx)(ui,{children:(0,S.jsx)(Ft,{size:11})})]}),(0,S.jsx)(li,{onClick:r,title:a(`remove`),type:`button`,children:(0,S.jsx)(g,{size:9})})]})}function Wn({value:e,options:t,onChange:n,disabled:r}){let a=i(),[o,s]=(0,x.useState)(null),c=(0,x.useRef)(null);return(0,x.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(G,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,S.jsx)(`span`,{children:Gn(a,e)}),(0,S.jsx)(Zr,{children:(0,S.jsx)(Pt,{size:11})})]}),o&&(0,nn.createPortal)((0,S.jsx)(K,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,S.jsxs)(Qr,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),s(null)},role:`option`,type:`button`,children:[(0,S.jsx)(`span`,{children:Gn(a,t)}),t===e&&(0,S.jsx)(Ot,{size:11})]},t))}),document.body)]})}function Gn(e,t){return t===Nn?e(`system_default`):Pn[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let a=i();return(0,S.jsxs)(Jn,{children:[(0,S.jsxs)(`h2`,{children:[(0,S.jsx)(Xn,{children:Fn[e]}),a(e),n&&(0,S.jsx)(h,{})]}),(0,S.jsx)(`p`,{children:a(t)}),r&&(0,S.jsx)(Yn,{"aria-label":a(`restore_defaults`),onClick:r,title:a(`restore_defaults`),type:`button`,children:(0,S.jsx)(b,{size:12})})]})}var Kn=e.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,qn=e.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
    scrollbar-gutter: stable;
`,j=e.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,Jn=e.header`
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
`,Yn=e.button`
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
`,Xn=e.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,M=e.div`
    display: flex;
    flex-direction: column;
    ${qt}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,Zn=e.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,Qn=e.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,$n=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,er=e.button`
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
`,tr=e.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,nr=e.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,rr=e.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,ir=e.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,ar=e.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,or=e.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,sr=e.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cr=e.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,lr=e.button`
    display: grid;
    place-items: center;
    width: 24px;
    flex-shrink: 0;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        border-color: rgba(248, 113, 113, 0.55);
        color: #fca5a5;
    }

    &:focus-visible {
        outline: 2px solid var(--border-color-focus);
        outline-offset: 1px;
    }
`,ur=e.button`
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
`,dr=e.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,fr=e.input`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-secondary);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,pr=e.button`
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
`,mr=e.nav`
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
`,hr=e.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${ze}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,gr=e.div`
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
`,_r=e.button`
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

    ${({$active:e})=>e&&u`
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
`,vr=e.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function yr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function br(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function xr(e){return e.total>0?`${ge(e.downloaded)} / ${ge(e.total)}`:e.downloaded>0?ge(e.downloaded):``}var Sr=e.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Cr=e.div`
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
`,wr=e.div`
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
`,Tr=e.span`
    margin-top: 4px;
    ${ze}
`,Er=e.div`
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
`,Dr=e.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Or(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),se(t.href))}var kr=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Ar=e.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,jr=e.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Mr=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Nr=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Pr=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Fr=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Ir=e.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,Lr=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,Rr=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,zr=e.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,Br=e.button`
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-sm);
    background: transparent;
    color: #fca5a5;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,Vr=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Hr=e.span`
    color: var(--text-primary);
    font-size: 12px;
`,Ur=e.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,Wr=e.input`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,Gr=e.input`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 11px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,N=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,P=e.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,F=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,I=e.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,L=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,R=e.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,z=e.span`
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
`,B=e.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,Kr=e.button`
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
`,qr=e.input`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    border: 1px solid var(--border-color-focus);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font: inherit;
    font-size: 13px;
    outline: none;
`,V=e.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }

    svg {
        width: 12px;
        height: 12px;
    }
`,Jr=e.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Yr=e.button`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    border-radius: var(--radius-sm);
    background: transparent;
    color: #fca5a5;
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover:not(:disabled) {
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,Xr=e.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,H=e.button`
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
`,U=e.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,W=e.input`
    width: 92px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,G=e.button`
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
`,Zr=e.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,K=e.div`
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
`,Qr=e.button`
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
`,$r=e.span`
    position: relative;
    display: inline-flex;
`,ei=e.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,ti=e.button`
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
`,ni=e(Tt)`
    width: 150px;
`,ri=e.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,ii=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,ai=e.span`
    ${ze}
    letter-spacing: 0.1em;
`,oi=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,si=e.button`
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
`,ci=e.div`
    position: relative;
    width: 102px;
    height: 58px;
`,li=e.button`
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
`,ui=e.span`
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
`,di=e.button`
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
`,fi=e.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,pi=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,mi=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,hi=e.input`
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
`,gi=e.button`
    display: grid;
    place-items: center;
    width: 22px;
    height: 22px;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
        background: rgba(248, 113, 113, 0.14);
        color: #fca5a5;
    }
`,_i=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,vi=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,yi=e.input`
    flex: 1;
    min-width: 0;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
        box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.12);
    }
`,bi=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,xi=e.button`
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
`,Si=e.input`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
    outline: 0;

    &:focus {
        border-color: var(--border-color-focus);
    }
`,Ci=e.div`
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
`,wi=e.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Ti=e.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Ei=e.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Di=e.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Oi=e.button`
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
`,ki=e.button`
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
`,Ai=e.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,ji=e.button`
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
`,Mi=e.span`
    font-size: 10px;
    color: #fbbf24;
`,q=e.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: var(--bg-input);
    color: var(--text-secondary);
    font: inherit;
    font-size: 11px;
    cursor: pointer;

    &:hover:not(:disabled) {
        border-color: var(--border-color-hover);
        background: var(--bg-card-hover);
        color: var(--text-primary);
    }

    &:disabled {
        opacity: 0.5;
        cursor: default;
    }
`,Ni=e.button`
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
`,Pi=e.span`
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
`,Fi=e.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`;export{Ln as SettingsView};