const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-BTT4rw5y.js","assets/dist-CYaT4qoF.js","assets/panel-B7GEJYAG.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,E as n,P as r,S as i,a,c as o,d as s,f as c,i as l,j as u,k as d,l as ee,m as te,n as ne,o as re,s as ie,t as ae,u as oe,x as se}from"./dist-CYaT4qoF.js";import{D as ce,a as le,b as ue,g as de,i as fe,k as pe,n as me,p as he,t as ge,u as _e,w as ve}from"./theme-DZeTjFF1.js";import{B as f,G as ye,H as be,I as xe,J as Se,K as Ce,U as we,V as Te,W as Ee,Y as De,Z as Oe,ct as ke,h as Ae,l as je,nt as Me,st as p,t as Ne}from"./ConfirmDialog-DPGhk1eR.js";import{B as Pe,Bt as Fe,Ct as Ie,D as Le,Et as Re,F as ze,Gt as Be,H as Ve,Ht as He,I as Ue,It as We,J as Ge,Jt as Ke,K as qe,Kt as Je,Lt as Ye,M as Xe,N as Ze,Qt as Qe,Rt as $e,S as et,St as tt,U as nt,V as rt,Vt as it,Wt as at,Xt as ot,Yt as st,Zt as ct,_ as lt,a as ut,g as m,i as dt,j as h,p as ft,q as pt,qt as mt,s as g,t as ht,v as gt,yt as _t,z as vt,zt as yt}from"./main-Cwohy3vv.js";import{t as bt}from"./textSearch-DK3Z84Kg.js";import{C as xt,Ct as St,G as Ct,L as wt,Mt as Tt,N as Et,Pt as Dt,T as Ot,U as kt,V as _,W as At,_t as jt,at as Mt,bt as v,ct as Nt,et as Pt,ht as Ft,it as It,j as y,kt as Lt,lt as Rt,m as zt,mt as Bt,nt as Vt,q as Ht,rt as Ut,s as Wt,ut as Gt,vt as b,w as x,x as Kt,xt as qt}from"./panel-B7GEJYAG.js";var S=r(u(),1),Jt=pe();async function Yt(){return n.available?(await n.request(`app.tags`)).tags:[]}async function Xt(e){return!n.available||!e?!1:(await n.request(`app.tags.delete`,{name:e})).ok}async function Zt(e,t){return!n.available||!e?[]:(await n.request(`app.tags.create`,{name:e,color:t})).tags}async function Qt(e,t){return!n.available||!e?!1:(await n.request(`app.tags.color`,{name:e,color:t})).ok}async function $t(e,t){return!n.available||!e||!t?!1:(await n.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var C=t(),w=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],en=5256e3,tn=1;function nn({minutes:e,disabled:t,onChange:n}){let r=i(),[a,o]=(0,S.useState)(()=>rn(e)),[s,c]=(0,S.useState)(()=>an(e,rn(e))),[l,u]=(0,S.useState)(!1);(0,S.useEffect)(()=>{if(l)return;let t=rn(e);o(t),c(an(e,t))},[e,l]);let d=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(en,Math.max(tn,r*e.minutes)))};return(0,C.jsxs)(on,{children:[(0,C.jsx)(sn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(en/a.minutes),min:1,onBlur:()=>u(!1),onChange:e=>{c(e.target.value),d(a,e.target.value)},onFocus:()=>u(!0),type:`number`,value:s}),(0,C.jsx)(_t,{disabled:t,onChange:e=>{let t=w.find(t=>t.id===e)??w[0],n=Math.max(1,(Number.parseInt(s,10)||1)*a.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));o(t),c(r),d(t,r)},options:w.map(e=>({value:e.id,label:r(e.label)})),value:a.id,width:92})]})}function rn(e){for(let t=w.length-1;t>=0;t--)if(e%w[t].minutes===0)return w[t];return w[0]}function an(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var on=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,sn=e.input`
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
`;function cn({value:e,fonts:t,defaultLabel:n,sample:r,disabled:a,onChange:o}){let s=i(),[c,l]=(0,S.useState)(null),[u,d]=(0,S.useState)(``),ee=(0,S.useRef)(null),te=(0,S.useRef)(null),ne=(0,S.useMemo)(()=>{let e=u.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,u]);(0,S.useEffect)(()=>{if(!c)return;te.current?.focus();let e=()=>l(null),t=t=>{let n=t.target;n instanceof Node&&ee.current?.contains(n)||n instanceof Element&&n.closest(`[data-font-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e)}},[c]);let re=()=>{if(c){l(null);return}let e=ee.current?.getBoundingClientRect();if(!e)return;d(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ie=e=>{o(e),l(null)};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(ln,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:re,ref:ee,type:`button`,children:[(0,C.jsx)(un,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),(0,C.jsx)(T,{children:`▾`})]}),c&&(0,Jt.createPortal)((0,C.jsxs)(dn,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,C.jsxs)(fn,{children:[(0,C.jsx)(qt,{size:12}),(0,C.jsx)(pn,{onChange:e=>d(e.target.value),placeholder:s(`filter_fonts`),ref:te,value:u})]}),(0,C.jsxs)(mn,{children:[(0,C.jsxs)(hn,{$active:!e,"aria-selected":!e,onClick:()=>ie(null),role:`option`,type:`button`,children:[(0,C.jsxs)(E,{children:[n,` `,(0,C.jsx)(vn,{children:s(`default_2`)})]}),!e&&(0,C.jsx)(xt,{size:11})]}),ne.map(t=>(0,C.jsxs)(hn,{$active:e===t,"aria-selected":e===t,onClick:()=>ie(t),role:`option`,type:`button`,children:[(0,C.jsxs)(gn,{children:[(0,C.jsx)(E,{children:t}),(0,C.jsx)(_n,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&(0,C.jsx)(xt,{size:11})]},t)),ne.length===0&&(0,C.jsx)(D,{children:s(`no_matching_font`)})]})]}),document.body)]})}var ln=e.button`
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
`,un=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,T=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,dn=e.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Wt}
`,fn=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,pn=e.input`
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
`,mn=e.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,hn=e.button`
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
`,gn=e.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,E=e.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_n=e.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vn=e.span`
    color: var(--text-muted);
    font-size: 10px;
`,D=e.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,yn=(0,S.lazy)(()=>ht(()=>import(`./AttributionDialog-BTT4rw5y.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2]))),bn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],xn=`globalHotkey`,Sn=[...bn,{id:xn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Cn=`en`,wn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Tn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],En=new Date(2026,10,5,16,8).getTime(),Dn=`system`,On={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},O=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],kn={application:(0,C.jsx)(Ht,{size:13}),share_access:(0,C.jsx)(St,{size:13}),startup:(0,C.jsx)(jt,{size:13}),fonts:(0,C.jsx)(Ct,{size:13}),time_format:(0,C.jsx)(Ot,{size:13}),updates:(0,C.jsx)(v,{size:13}),colors:(0,C.jsx)(Gt,{size:13}),background:(0,C.jsx)(Ft,{size:13}),safety:(0,C.jsx)(Mt,{size:13}),tags:(0,C.jsx)(Lt,{size:13}),files_view:(0,C.jsx)(It,{size:13}),shortcuts:(0,C.jsx)(Vt,{size:13}),memory:(0,C.jsx)(Et,{size:13}),overview:(0,C.jsx)(Nt,{size:13}),gallery:(0,C.jsx)(Kt,{size:13}),icons:(0,C.jsx)(Pt,{size:13}),icons_by_extension:(0,C.jsx)(kt,{size:13}),folder_index:(0,C.jsx)(Rt,{size:13}),files:(0,C.jsx)(_,{size:13})},An={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function k({appInfo:e,focusSection:t,onSettingsChanged:n,find:r,onSearchMatches:u}){let d=i(),[pe,ke]=(0,S.useState)([]),[p,Re]=(0,S.useState)(null),[Ue,rt]=(0,S.useState)(!1),[m,h]=(0,S.useState)(null),ht=te(le(m?.themeMode)),[vt,St]=(0,S.useState)(``),[Ct,Et]=(0,S.useState)(`file`),[Ot,kt]=(0,S.useState)(!1),[_,Mt]=(0,S.useState)(null),[Nt,Pt]=(0,S.useState)(!1),[Ft,It]=(0,S.useState)(at),[Lt,Vt]=(0,S.useState)(!1),[Wt,Gt]=(0,S.useState)(null),[x,Kt]=(0,S.useState)(null),[qt,w]=(0,S.useState)(null),[en,tn]=(0,S.useState)(!1),[rn,an]=(0,S.useState)(null),[on,sn]=(0,S.useState)(!1),[ln,un]=(0,S.useState)(null),[T,dn]=(0,S.useState)(null),[fn,pn]=(0,S.useState)(``),[mn,hn]=(0,S.useState)(!1),[gn,E]=(0,S.useState)([]),[_n,vn]=(0,S.useState)(null),[D,bn]=(0,S.useState)(!1),[On,k]=(0,S.useState)(null),[Rn,Vn]=(0,S.useState)(``),[Hn,Ar]=(0,S.useState)(qe),[jr,Mr]=(0,S.useState)(null),[Nr,Pr]=(0,S.useState)(null),[Fr,Ir]=(0,S.useState)(``),[Lr,Rr]=(0,S.useState)(``),[Kr,qr]=(0,S.useState)(null),[Jr,Yr]=(0,S.useState)({}),[G,ai]=(0,S.useState)(null),[q,Mi]=(0,S.useState)(null),[Ni,Pi]=(0,S.useState)(!1),[Fi,Ii]=(0,S.useState)(null),[J,Li]=(0,S.useState)(null),[Ri,Y]=(0,S.useState)(null),zi=(0,S.useRef)(!1),[Bi,Vi]=(0,S.useState)(O[0].id),[Hi,Ui]=(0,S.useState)([]),[Wi,Gi]=(0,S.useState)(null),[Ki,qi]=(0,S.useState)(``),[Ji,Yi]=(0,S.useState)(!1),[Xi,Zi]=(0,S.useState)(null),[Qi,$i]=(0,S.useState)(null),[ea,ta]=(0,S.useState)(``),[na,ra]=(0,S.useState)(null),[ia,aa]=(0,S.useState)(null),[oa,sa]=(0,S.useState)(null),[ca,la]=(0,S.useState)(!1),[ua,da]=(0,S.useState)(``),fa=(0,S.useRef)(null),pa=(0,S.useRef)({}),X=m?.defaultView??je(),ma=m?.themePresets??[],Z=e?.platform===`windows`,ha=Z?x?x.registered&&x.pathMatches:!1:m?.archiveHandler??f().archiveHandler,ga=x?.registered??m?.archiveHandler??f().archiveHandler,_a=Z?qt?qt.registered&&qt.pathMatches:!1:m?.defaultFileManager??f().defaultFileManager,va=Z?Ft.registered&&Ft.pathMatches:m?.linksEnabled??f().linksEnabled;bt(fa,r??null,`section`,u??(()=>void 0),[m]),(0,S.useEffect)(()=>{let e=fa.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect().top;if(e.scrollTop+e.clientHeight>=e.scrollHeight-8){Vi(O[O.length-1].id);return}let n=t+110,r=O[0].id;for(let{id:e}of O){let t=pa.current[e];t&&t.getBoundingClientRect().top<=n&&(r=e)}Vi(r)};return t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[]);let Q=e=>t=>{pa.current[e]=t},ya=(0,S.useRef)(null),ba=(0,S.useRef)(null),xa=(0,S.useRef)(0),Sa=()=>{if(xa.current!==0)return;let e=()=>{let t=fa.current;if(!t||!ba.current){xa.current=0;return}let n=Math.min(ba.current.top,t.scrollHeight-t.clientHeight),r=n-t.scrollTop;if(Math.abs(r)<.5){t.scrollTop=n,ba.current=null,xa.current=0;return}let i=Math.min(Math.abs(r)*.2,140);t.scrollTop+=Math.sign(r)*i,xa.current=requestAnimationFrame(e)};xa.current=requestAnimationFrame(e)},Ca=e=>{let t=fa.current,n=pa.current[e];t&&n&&(ba.current={index:O.findIndex(t=>t.id===e),top:t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top},Vi(e),Sa())};(0,S.useEffect)(()=>{let e=ya.current,t=e?.querySelector(`[data-section="${Bi}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[Bi]),(0,S.useEffect)(()=>{let e=fa.current;if(!e)return;let t=()=>{ba.current=null};return e.addEventListener(`wheel`,t,{passive:!0}),e.addEventListener(`pointerdown`,t,{passive:!0}),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,t),cancelAnimationFrame(xa.current)}},[]);let wa=(0,S.useRef)(0),Ta=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<wa.current)return;wa.current=r+220;let i=ba.current?.index??O.findIndex(e=>e.id===Bi),a=Math.min(Math.max((i<0?0:i)+t,0),O.length-1);a!==(i<0?0:i)&&Ca(O[a].id)};(0,S.useEffect)(()=>{t&&Ca(t)},[t]),(0,S.useEffect)(()=>{se().then(e=>ke(e.available),()=>ke([]))},[]),(0,S.useEffect)(()=>{ut().then(Ui,()=>Ui([]))},[]),(0,S.useEffect)(()=>{mt().then(aa,()=>aa(null))},[]),(0,S.useEffect)(()=>{l().then(Mi,()=>void 0)},[]),(0,S.useEffect)(()=>{Ae().then(Re,()=>Re(null)),ye().then(h,()=>h(null)),Je().then(It,()=>It(at)),Te().then(Kt,()=>Kt(null)),be().then(w,()=>w(null)),Yt().then(E,()=>E([]))},[]),(0,S.useEffect)(()=>{let e=()=>void Be().then(Mt,()=>Mt(null));e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e};Object.keys(e).every(e=>t[e]===m[e])||(h(t),Me(),h(await Se(t)),n())},Ea=async e=>{if(!m)return;if(e===`startup`){await Ao(`none`),await $({startHidden:!1});return}let t=An[e];if(!t?.length)return;let n=await Ee(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Da=e=>e?m?.backgroundLooks[e]??null:null,Oa=e=>{let t=Da(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},ka=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Aa=e=>{m&&$({backgroundSource:e,backgroundLooks:ka(m),...Oa(e)})},ja=e=>{m&&$({...e,backgroundLooks:ka({...m,...e})})},Ma=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Na=async e=>{let t=await tt(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:ka(m),...Oa(r)})},Pa=async()=>{let e=ua.trim();if(!m||!ue(e))return;let t=m.backgroundCustom,n=`url:${e}`;da(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:ka(m),...Oa(n)})},Fa=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:ka(m),...Oa(null)}:{}})},Ia=async()=>{if(!m)return;let t=await Ie();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},La=()=>{let e=Fr.trim();m&&e&&!m.protectedPaths.includes(e)&&(Ir(``),$({protectedPaths:[...m.protectedPaths,e]}))},Ra=()=>{if(!m||!jr)return;let e=jr.value.trim(),t=jr.from;Mr(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},za=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},Ba=async()=>{let e=await we();e.length>0&&await $({protectedPaths:e})},Va=()=>{if(!m||!Nr)return;let e=Nr.value.trim(),t=Nr.from;Pr(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},Ha=()=>{let e=Lr.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(Rr(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},Ua=async()=>{if(!m)return;let t=await Ie();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},Wa=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},Ga=async()=>{let e=await Ee();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},Ka=()=>{if(!m||Kr===null)return;let e=Kr.trim()||f().timeFormatPattern;qr(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},qa=fe(m?.accentColor,ge),Ja=fe(m?.secondaryColor,me),Ya=(e,t)=>{m&&(Ge(e),Ge(t),$({accentColor:e,secondaryColor:t}))},Xa=async()=>{Pi(!0),Ii(null);try{Mi(await ne())}catch{Ii(d(`could_not_check_for_updates`))}finally{Pi(!1)}},Za=async()=>{zi.current=!1,Ii(null),Li({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await s();e.ok||Qa(e.error??``)}catch(e){Qa(e instanceof Error?e.message:String(e))}},Qa=e=>Li(t=>t&&{...t,phase:`error`,error:e}),$a=()=>{Li(null),ae().catch(e=>Ii(e instanceof Error?e.message:String(e)))},eo=async()=>{Li(e=>e&&{...e,phase:`installing`});try{let e=await a();e.ok||Qa(e.error??d(`the_update_failed`))}catch(e){Qa(e instanceof Error?e.message:String(e))}};(0,S.useEffect)(()=>ie(e=>Li(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,S.useEffect)(()=>re(e=>Li(t=>t&&{...t,changelog:e.text})),[]),(0,S.useEffect)(()=>{J?.phase!==`ready`||zi.current||(zi.current=!0,eo())},[J?.phase]);let to=async()=>{if(!m||!G)return;let e=G.name.trim()||`${G.accent.toUpperCase()} / ${G.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:G.accent,secondary:G.secondary}];ai(null),await $({themePresets:t})},no=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},ro=async()=>{let e=Rn.trim();if(e&&!D){bn(!0),k(null);try{E(await Zt(e,Hn)),Vn(``)}catch{k(d(`could_not_add_the_tag`))}finally{bn(!1)}}},io=async(e,t)=>{E(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await Qt(e,t)||k(d(`could_not_change_the_tag_s_color`))},ao=async e=>{if(D)return;bn(!0),k(null);let t=await Xt(e);E(await Yt()),t||k(`"${e}" is still used by a folder whose index could not be updated.`),bn(!1)},oo=async()=>{let e=_n;if(!e||D)return;let t=e.value.trim();t.length===0||t===e.name?vn(null):(bn(!0),k(null),await $t(e.name,t)?(E(await Yt()),vn(null)):k(`Could not rename "${e.name}".`),bn(!1))},so=async e=>{let t=new Set(X.columns??je().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Le.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},co=async()=>{if(Lt)return;let e=!va;Vt(!0),Gt(null);try{let t=await ot(e),r=t.registered&&t.pathMatches;It(t),h(e=>e&&{...e,linksEnabled:r}),n(),r!==e&&Gt(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Gt(`The request to Windows failed. Try again.`)}finally{Vt(!1)}},lo=async e=>{if(!Ue){rt(!0);try{Re(await xe(e)),n()}finally{rt(!1)}}},uo=async()=>{if(on||!m)return;let e=!_a;sn(!0),un(null);try{let t=await De(e);w(t);let r=Z?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:r}),n(),Z&&r!==e&&un(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{un(`The request to Windows failed. Try again.`)}finally{sn(!1)}},fo=async()=>{if(!en){tn(!0),an(null);try{let e=await Ce();Kt(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),n(),t||an(`Windows did not accept the archive registration. Try again.`)}catch{an(`The request to Windows failed. Try again.`)}finally{tn(!1)}}},po=async()=>{if(!en){tn(!0),an(null);try{let e=await Oe();Kt(e),h(e=>e&&{...e,archiveHandler:!1}),n(),e.registered&&an(`The registration is still there. Try turning it off again.`)}catch{an(`The request to Windows failed. Try again.`)}finally{tn(!1)}}},mo=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,S.useEffect)(()=>{Xe().then(Zi,()=>void 0)},[]);let ho=yt(m?.shortcuts),go=e=>e===xn?Fe(m?.globalHotkey):ho[e],_o=(0,S.useMemo)(()=>{let e=new Map;for(let{id:t}of Sn)for(let n of t===xn?Fe(m?.globalHotkey):ho[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[ho,m?.globalHotkey]),vo=e=>{let t=new Set;for(let n of go(e))for(let r of _o.get(n)??[]){if(r===e)continue;let n=Sn.find(e=>e.id===r);n&&t.add(d(n.label))}return[...t]},yo=(e,t)=>{$(e===xn?{globalHotkey:t.length>0?it(t):null}:{shortcuts:{...m?.shortcuts,[e]:it(t)}})},bo=(e,t)=>{let n=[...go(e)];n.splice(t,1),yo(e,n)};(0,S.useEffect)(()=>{if(!T)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...go(T.action)];T.index>=0?t[T.index]=e:t.includes(e)||t.push(e),dn(null),pn(``),yo(T.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){dn(null),pn(``);return}if(e(n.key)){T.action===`openInNewTab`?t(We(n)):pn(We(n));return}let r=We(n);r&&t(r)},r=t=>{e(t.key)&&pn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[T,m]);let xo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},So=(e,t)=>{let n=t??Jr[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};Yr(t=>({...t,[e]:void 0})),$(i)},Co=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;Gi(null),await $({sharePortMode:`custom`,sharePort:n}),await nt(n,`custom`)},wo=async e=>{let t=e===`custom`,n=t?m?.sharePort??f().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await nt(n,t?`custom`:`random`)};(0,S.useEffect)(()=>{Ze().then(Yi,()=>void 0)},[]);let To=async()=>{Ki.length!==0&&(Yi(await Ve(Ki)),qi(``))},Eo=async()=>{Yi(await Ve(null))},Do=async()=>{let e=await tt([`.pfx`,`.p12`]);e&&($i(e),ta(``),ra(null))},Oo=async()=>{if(Qi)try{Zi(await ze(Qi,ea.length>0?ea:null)),$i(null),ta(``),ra(null)}catch(e){ra(e instanceof Error?e.message:String(e))}},ko=async()=>{try{Zi(await Pe()),ra(null)}catch(e){ra(e instanceof Error?e.message:String(e))}},Ao=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;la(!0),sa(null);try{let e=await ct(t);aa(e),sa(e.error),e.error||await $({startupMode:t})}finally{la(!1)}},jo=async e=>{await $({galleryRoots:e.length>0?e:null})},Mo=async()=>{let e=await Ie(),t=m?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await jo([...t,e])},No=async()=>{let e=vt.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await mo(e,Ct),St(``))},Po=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return(0,C.jsxs)(zn,{children:[(0,C.jsxs)(Bn,{ref:fa,children:[(0,C.jsxs)(j,{ref:Q(`application`),children:[(0,C.jsx)(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>Y({id:`application`,label:`application`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsx)(I,{children:d(`version`)}),(0,C.jsx)(B,{children:e?`v${e.version}`:`—`})]}),(0,C.jsxs)(N,{children:[(0,C.jsx)(I,{children:d(`platform`)}),(0,C.jsx)(B,{children:e?.platform??`—`})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`language`)}),(0,C.jsx)(R,{children:d(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(Ln,{disabled:!m,onChange:e=>void $({language:e}),options:[Dn,...pe.length>0?pe:[Cn]],value:m?.language??Cn})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`picker_window_size`)}),(0,C.jsx)(R,{children:d(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(W,{inputMode:`numeric`,onBlur:e=>So(`width`,e.currentTarget.value),onChange:e=>Yr(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Jr.width??String(m?.pickerWindowWidth??f().pickerWindowWidth)}),(0,C.jsx)(B,{children:`×`}),(0,C.jsx)(W,{inputMode:`numeric`,onBlur:e=>So(`height`,e.currentTarget.value),onChange:e=>Yr(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Jr.height??String(m?.pickerWindowHeight??f().pickerWindowHeight)})]})]}),Z&&(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`windows_properties`)}),(0,C.jsx)(R,{children:d(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(H,{$on:m?.systemPropertiesSheet??f().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:(0,C.jsx)(U,{})})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`web_server_port`)}),(0,C.jsx)(R,{children:d(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(_t,{disabled:!m,onChange:e=>void wo(e),options:[{value:`random`,label:d(`random`)},{value:`custom`,label:d(`custom_port`)}],value:m?.sharePortMode??f().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`custom_port`)}),(0,C.jsx)(R,{children:d(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(W,{inputMode:`numeric`,onBlur:e=>void Co(e.currentTarget.value),onChange:e=>Gi(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:Wi??(m?.sharePort?String(m.sharePort):``)})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`link_paths`)}),(0,C.jsx)(R,{children:d(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(_t,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:d(`relative`)},{value:`absolute`,label:d(`absolute`)}],value:m?.linkPathMode??f().linkPathMode,width:160})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`open_yafm_links`)}),(0,C.jsx)(R,{children:d(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Ft.registered&&!Ft.pathMatches&&(0,C.jsx)(z,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Ft.registeredPath??`?`})}),Wt&&(0,C.jsx)(z,{children:Wt})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Gr,{$on:va,children:d(va?`active`:`off`)}),(0,C.jsx)(H,{$on:va,disabled:Lt,onClick:()=>void co(),title:d(va?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,C.jsx)(U,{})})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`use_as_the_default_file_manager`)}),(0,C.jsx)(R,{children:d(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),qt?.registered&&!qt.pathMatches&&(0,C.jsx)(z,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:qt.registeredPath??`?`})}),ln&&(0,C.jsx)(z,{children:ln})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Gr,{$on:_a,children:d(_a?`active`:`off`)}),(0,C.jsx)(H,{$on:_a,disabled:!m||on,onClick:()=>void uo(),title:d(_a?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,C.jsx)(U,{})})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`open_archives_with_this_app`)}),(0,C.jsx)(R,{children:d(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,C.jsx)(R,{children:d(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),x?.registered&&!x.pathMatches&&(0,C.jsx)(z,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:x.registeredPath??`?`})}),rn&&(0,C.jsx)(z,{children:rn})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Gr,{$on:ha,children:d(ha?`active`:`off`)}),(0,C.jsxs)(K,{disabled:!m||en||ha,onClick:()=>void fo(),type:`button`,children:[(0,C.jsx)(zt,{size:13}),d(`register`)]}),e?.platform===`windows`&&(0,C.jsxs)(K,{onClick:()=>void oe(`ms-settings:defaultapps`),type:`button`,children:[(0,C.jsx)(Ht,{size:13}),d(`default_apps`)]}),(0,C.jsxs)(Wr,{disabled:!m||en||!ga,onClick:()=>void po(),type:`button`,children:[(0,C.jsx)(y,{size:13}),d(`unregister`)]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`reopen_the_tabs_that_were_open`)}),(0,C.jsx)(R,{children:d(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,C.jsx)(H,{$on:m?.restoreTabs??f().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:(0,C.jsx)(U,{})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`share-access`),children:[(0,C.jsx)(A,{note:`share_access_note`,title:`share_access`,onReset:()=>Y({id:`share-access`,label:`share_access`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`share_access_require_approval`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`share_access_note`)})]}),(0,C.jsx)(H,{$on:m?.shareAccessEnabled??f().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??f().shareAccessEnabled)}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsx)(P,{children:(0,C.jsx)(I,{children:d(`share_access_approval_minutes`)})}),(0,C.jsx)(F,{children:(0,C.jsx)(zr,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??f().shareApprovalMinutes})})]}),(0,C.jsxs)(N,{children:[(0,C.jsx)(P,{children:(0,C.jsx)(I,{children:d(`share_access_denial_seconds`)})}),(0,C.jsx)(F,{children:(0,C.jsx)(zr,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??f().shareDenialSeconds})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(L,{children:(0,C.jsx)(I,{children:d(`password`)})}),(0,C.jsx)(R,{children:d(`share_access_password_note`)}),Ji&&(0,C.jsx)(R,{children:d(`share_access_password_is_set`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Br,{autoComplete:`new-password`,onChange:e=>qi(e.target.value),placeholder:d(`password`),type:`password`,value:Ki}),(0,C.jsxs)(K,{disabled:Ki.length===0,onClick:()=>void To(),type:`button`,children:[(0,C.jsx)(xt,{size:13}),d(`save`)]}),Ji&&(0,C.jsxs)(Wr,{onClick:()=>void Eo(),type:`button`,children:[(0,C.jsx)(y,{size:13}),d(`clear`)]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`share_access_https`)}),(0,C.jsx)(R,{children:d(`share_access_https_note`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Gr,{$on:m?.shareHttps??f().shareHttps,children:m?.shareHttps?d(`active`):d(`off`)}),(0,C.jsx)(H,{$on:m?.shareHttps??f().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??f().shareHttps)}),title:m?.shareHttps?d(`share_access_https_off`):d(`share_access_https_on`),type:`button`,children:(0,C.jsx)(U,{})})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`share_access_certificate`)}),(0,C.jsx)(R,{children:Xi?`${Xi.subject} · ${d(`share_access_expires`)}: ${new Date(Xi.expiresAt).toLocaleString()}`:d(`share_access_certificate_self_signed`)}),Xi&&(0,C.jsx)(R,{children:Xi.selfSigned?d(`share_access_certificate_self_signed`):d(`share_access_certificate_imported`)}),na&&(0,C.jsx)(z,{children:na})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(V,{onClick:()=>void Do(),type:`button`,children:d(`share_access_import_certificate`)}),(0,C.jsx)(V,{onClick:()=>void ko(),type:`button`,children:d(`share_access_reset_certificate`)})]})]}),Qi&&(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`password`)}),(0,C.jsx)(R,{children:Qi})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Br,{autoComplete:`off`,onChange:e=>ta(e.target.value),placeholder:d(`password`),type:`password`,value:ea}),(0,C.jsx)(V,{onClick:()=>void Oo(),type:`button`,children:d(`ok`)}),(0,C.jsx)(V,{onClick:()=>$i(null),type:`button`,children:d(`cancel`)})]})]}),(0,C.jsx)(N,{children:(0,C.jsxs)(P,{children:[(0,C.jsx)(L,{children:(0,C.jsx)(I,{children:d(`devices`)})}),(0,C.jsx)(R,{children:d(`share_access_devices_note`)})]})}),(0,C.jsx)(jn,{approvalMinutes:m?.shareApprovalMinutes??f().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??f().shareDenialSeconds})]})]}),(0,C.jsxs)(j,{ref:Q(`startup`),children:[(0,C.jsx)(A,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>Y({id:`startup`,label:`startup`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`start_with_the_computer`)}),(0,C.jsx)(R,{children:d(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),oa&&(0,C.jsx)(z,{children:oa}),ia&&!ia.supported&&(0,C.jsx)(z,{children:d(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(_t,{disabled:!m||ca||ia!==null&&!ia.supported,onChange:e=>void Ao(e),options:[{value:`none`,label:d(`none`)},{value:`shortcut`,label:d(`shortcut`)},{value:`task`,label:d(`scheduled_task`)}],value:ia?.mode??m?.startupMode??f().startupMode,width:170})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`start_hidden_in_the_tray`)}),(0,C.jsx)(R,{children:d(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(H,{$on:m?.startHidden??f().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:(0,C.jsx)(U,{})})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`fonts`),children:[(0,C.jsx)(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>Y({id:`fonts`,label:`fonts`})}),(0,C.jsxs)(M,{children:[dt.map(e=>(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(e.label)}),(0,C.jsx)(R,{children:d(`falls_back_to_font_until_another_family_is_chosen`,{font:d(e.fallback)})})]}),(0,C.jsx)(F,{children:(0,C.jsx)(cn,{defaultLabel:d(e.fallback),disabled:!m,fonts:Hi,onChange:t=>void Po(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`reset`)}),(0,C.jsx)(R,{children:d(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(K,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,C.jsx)(v,{size:13}),d(`reset`)]})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`time`),children:[(0,C.jsx)(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>Y({id:`time`,label:`time_format`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(Wn,{children:[(0,C.jsxs)(Gn,{children:[(0,C.jsx)(I,{children:d(`format`)}),(0,C.jsx)(R,{children:d(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,C.jsx)(gi,{children:Tn.map(e=>(0,C.jsx)(_i,{$active:(m?.timeFormat??f().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:d(e.label)},e.id))}),(m?.timeFormat??f().timeFormat)===`custom`&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(vi,{"aria-label":d(`pattern`),onBlur:Ka,onChange:e=>qr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ka()):e.key===`Escape`&&qr(null)},spellCheck:!1,value:Kr??m?.timeFormatPattern??f().timeFormatPattern}),(0,C.jsx)(R,{children:d(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,C.jsxs)(yi,{children:[(0,C.jsx)(`span`,{children:d(`preview`)}),(0,C.jsx)(`code`,{children:de(En,m?.timeFormat,Kr??m?.timeFormatPattern)})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`relative_times`)}),(0,C.jsx)(R,{children:d(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Gr,{$on:m?.relativeTime??f().relativeTime,children:m?.relativeTime??f().relativeTime?d(`active`):d(`off`)}),(0,C.jsx)(H,{$on:m?.relativeTime??f().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??f().relativeTime)}),title:d(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,C.jsx)(U,{})})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`switch_to_the_full_time_after`)}),(0,C.jsx)(R,{children:d(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(nn,{disabled:!(m?.relativeTime??f().relativeTime),minutes:m?.relativeTimeWindowMinutes??f().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`updates`),children:[(0,C.jsx)(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsx)(I,{children:d(`current_version`)}),(0,C.jsx)(B,{children:e?`v${e.version}`:`—`})]}),(0,C.jsxs)(N,{children:[(0,C.jsx)(I,{children:d(`latest_version`)}),(0,C.jsx)(B,{children:q?`v${q.latest}`:`—`})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:q?q.available?d(`version_version_is_available`,{version:q.latest}):d(`you_are_on_the_latest_version`):d(`not_checked_yet`)}),(0,C.jsx)(R,{children:q?.available?d(`the_installer_downloads_installs_itself_and_closes_the_app`):d(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,C.jsxs)(F,{children:[q?.available&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(K,{onClick:()=>void ee(),type:`button`,children:[(0,C.jsx)(Ut,{size:13}),d(`open_release_page`)]}),Z&&(0,C.jsxs)(K,{disabled:J!==null,onClick:()=>void Za(),type:`button`,children:[(0,C.jsx)(wt,{size:13}),d(`download_and_install`)]})]}),(0,C.jsxs)(K,{disabled:Ni||J!==null,onClick:()=>void Xa(),type:`button`,children:[(0,C.jsx)(v,{size:13}),d(Ni?`checking`:`check_for_updates`)]}),(0,C.jsxs)(K,{onClick:()=>void o(),type:`button`,children:[(0,C.jsx)(At,{size:13}),d(`open_log_folder`)]}),(0,C.jsxs)(K,{onClick:()=>void Ke(),type:`button`,children:[(0,C.jsx)(At,{size:13}),d(`open_crash_dumps`)]})]})]}),Fi&&(0,C.jsx)(N,{children:(0,C.jsx)(z,{children:Fi})})]})]}),(0,C.jsxs)(j,{ref:Q(`colors`),children:[(0,C.jsx)(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>Y({id:`colors`,label:`colors`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(Wn,{children:[(0,C.jsxs)(Gn,{children:[(0,C.jsx)(I,{children:d(`theme`)}),(0,C.jsx)(R,{children:d(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,C.jsx)(gi,{children:wn.map(e=>(0,C.jsx)(_i,{$active:(m?.themeMode??f().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:d(e.label)},e.id))})]}),(0,C.jsxs)(Wn,{children:[(0,C.jsxs)(Gn,{children:[(0,C.jsx)(I,{children:d(`presets`)}),(0,C.jsx)(R,{children:d(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,C.jsxs)(Kn,{children:[et.map(e=>(0,C.jsxs)(qn,{$on:qa.toLowerCase()===e.accent&&Ja.toLowerCase()===e.secondary,onClick:()=>Ya(e.accent,e.secondary),title:`${d(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,C.jsxs)(Jn,{$accent:e.accent,$secondary:e.secondary,children:[(0,C.jsx)(Yn,{}),(0,C.jsx)(Xn,{}),(0,C.jsx)(Zn,{style:{background:e.accent}}),(0,C.jsx)(Qn,{style:{background:e.secondary}}),(0,C.jsx)($n,{})]}),(0,C.jsx)(er,{children:d(e.name)})]},e.name)),ma.map((e,t)=>(0,C.jsxs)(tr,{children:[(0,C.jsxs)(qn,{$on:qa.toLowerCase()===e.accent.toLowerCase()&&Ja.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>Ya(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,C.jsxs)(Jn,{$accent:e.accent,$secondary:e.secondary,children:[(0,C.jsx)(Yn,{}),(0,C.jsx)(Xn,{}),(0,C.jsx)(Zn,{style:{background:e.accent}}),(0,C.jsx)(Qn,{style:{background:e.secondary}}),(0,C.jsx)($n,{})]}),(0,C.jsx)(er,{children:e.name})]}),(0,C.jsx)(nr,{onClick:()=>void no(t),title:d(`remove_preset`),type:`button`,children:(0,C.jsx)(y,{size:9})})]},`${e.name}-${t}`)),G?(0,C.jsxs)(ir,{children:[(0,C.jsxs)(Jn,{$accent:G.accent,$secondary:G.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,C.jsx)(Yn,{}),(0,C.jsx)(Xn,{}),(0,C.jsx)(Zn,{style:{background:G.accent}}),(0,C.jsx)(Qn,{style:{background:G.secondary}}),(0,C.jsx)($n,{})]}),(0,C.jsx)(ar,{autoFocus:!0,maxLength:24,onChange:e=>ai({...G,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),to()):e.key===`Escape`&&(e.preventDefault(),ai(null))},placeholder:d(`preset_name`),spellCheck:!1,value:G.name}),(0,C.jsxs)(V,{onClick:()=>void to(),type:`button`,children:[(0,C.jsx)(xt,{size:13}),d(`save`)]}),(0,C.jsxs)(V,{onClick:()=>ai(null),type:`button`,children:[(0,C.jsx)(y,{size:13}),d(`cancel`)]})]}):(0,C.jsxs)(rr,{disabled:!m,onClick:()=>ai({name:``,accent:qa,secondary:Ja}),title:d(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,C.jsx)(b,{size:12}),d(`add_preset`)]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`accent_color`)}),(0,C.jsx)(R,{children:d(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(pt,{ariaLabel:d(`accent_color`),disabled:!m,variant:`well`,value:qa,onChange:e=>void $({accentColor:e})}),(0,C.jsx)(Ur,{children:qa.toUpperCase()})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`secondary_color`)}),(0,C.jsx)(R,{children:d(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(pt,{ariaLabel:d(`secondary_color`),disabled:!m,variant:`well`,value:Ja,onChange:e=>void $({secondaryColor:e})}),(0,C.jsx)(Ur,{children:Ja.toUpperCase()})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`reset_colors`)}),(0,C.jsx)(R,{children:d(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(V,{disabled:!m,onClick:()=>{Ge(qa),Ge(Ja),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,C.jsx)(v,{size:13}),d(`reset`)]})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`background`),children:[(0,C.jsx)(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>Y({id:`background`,label:`background`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(Wn,{children:[(0,C.jsxs)(Gn,{children:[(0,C.jsx)(I,{children:d(`wallpaper`)}),(0,C.jsx)(R,{children:d(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,C.jsx)(ri,{children:(0,C.jsx)(ii,{$active:!m?.backgroundSource,onClick:()=>Aa(null),title:d(`none`),type:`button`,children:(0,C.jsx)(ci,{children:d(`none`)})})}),(0,C.jsxs)(ei,{children:[lt.map(e=>(0,C.jsxs)(ti,{children:[(0,C.jsx)(ni,{children:d(e.name)}),(0,C.jsx)(ri,{children:e.variants.map(t=>(0,C.jsx)(ii,{$active:m?.backgroundSource===t.id,onClick:()=>Aa(t.id),title:`${d(e.name)} · ${d(t.preset)}`,type:`button`,children:(0,C.jsx)(`img`,{alt:``,src:ht===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,C.jsxs)(ti,{children:[(0,C.jsx)(ni,{children:d(`motion`)}),(0,C.jsx)(ri,{children:gt.map(e=>(0,C.jsxs)(ii,{$active:m?.backgroundSource===e.id,onClick:()=>Aa(e.id),title:d(e.name),type:`button`,children:[(0,C.jsx)(`img`,{alt:``,src:e.poster}),(0,C.jsx)(oi,{children:(0,C.jsx)(Dt,{size:11})})]},e.id))})]}),(0,C.jsxs)(ti,{children:[(0,C.jsx)(ni,{children:d(`custom`)}),(0,C.jsxs)(ri,{children:[(m?.backgroundCustom??[]).map(e=>(0,C.jsx)(In,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>Fa(e),onSelect:()=>Aa(ue(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,C.jsxs)(si,{onClick:()=>void Na([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.bmp`,`.svg`]),type:`button`,children:[(0,C.jsx)(b,{size:12}),d(`image_2`)]}),(0,C.jsxs)(si,{onClick:()=>void Na([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,C.jsx)(b,{size:12}),d(`video`)]})]})]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`image_or_video_url`)}),(0,C.jsx)(R,{children:d(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(W,{onChange:e=>da(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Pa()},placeholder:`https://…`,value:ua}),(0,C.jsxs)(V,{disabled:!ue(ua),onClick:()=>void Pa(),type:`button`,children:[(0,C.jsx)(b,{size:13}),d(`add`)]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsx)(I,{children:d(`blur`)}),(0,C.jsxs)(F,{children:[(0,C.jsx)($r,{max:40,min:0,onChange:e=>ja({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??f().backgroundBlur}),(0,C.jsxs)(B,{children:[m?.backgroundBlur??f().backgroundBlur,`px`]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsx)(I,{children:d(`saturation`)}),(0,C.jsxs)(F,{children:[(0,C.jsx)($r,{max:200,min:0,onChange:e=>ja({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??f().backgroundSaturation}),(0,C.jsxs)(B,{children:[m?.backgroundSaturation??f().backgroundSaturation,`%`]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsx)(I,{children:d(`brightness`)}),(0,C.jsxs)(F,{children:[(0,C.jsx)($r,{max:150,min:40,onChange:e=>ja({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??f().backgroundBrightness}),(0,C.jsxs)(B,{children:[m?.backgroundBrightness??f().backgroundBrightness,`%`]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`reset_the_look`)}),(0,C.jsx)(R,{children:d(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(V,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!Da(m.backgroundSource),onClick:Ma,type:`button`,children:[(0,C.jsx)(v,{size:13}),d(`reset`)]})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`safety`),children:[(0,C.jsx)(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>Y({id:`safety`,label:`safety`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(Wn,{children:[(0,C.jsxs)(Gn,{children:[(0,C.jsx)(I,{children:d(`protected_folders`)}),(0,C.jsx)(R,{children:d(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,C.jsx)(li,{children:(m?.protectedPaths??[]).map(e=>(0,C.jsxs)(ui,{children:[(0,C.jsx)(di,{"aria-label":d(`protected_path`),onBlur:Ra,onChange:t=>Mr({from:e,value:t.target.value}),onFocus:()=>Mr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ra()):e.key===`Escape`&&Mr(null)},spellCheck:!1,value:jr?.from===e?jr.value:e}),(0,C.jsx)(fi,{onClick:()=>za(e),title:d(`remove`),type:`button`,children:(0,C.jsx)(y,{size:10})})]},e))}),(0,C.jsxs)(mi,{children:[(0,C.jsx)(hi,{"aria-label":d(`new_protected_rule`),onChange:e=>Ir(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),La())},placeholder:`*.log`,spellCheck:!1,value:Fr}),(0,C.jsxs)(V,{onClick:La,type:`button`,children:[(0,C.jsx)(b,{size:13}),d(`add_the_rule`)]})]}),(0,C.jsxs)(pi,{children:[(0,C.jsxs)(V,{onClick:()=>void Ba(),type:`button`,children:[(0,C.jsx)(v,{size:13}),d(`restore_defaults`)]}),(0,C.jsxs)(V,{onClick:()=>void Ia(),type:`button`,children:[(0,C.jsx)(At,{size:13}),d(`add_folder_2`)]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`confirmation_delay`)}),(0,C.jsx)(R,{children:d(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)($r,{max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??f().deleteDelaySeconds}),(0,C.jsxs)(B,{children:[m?.deleteDelaySeconds??f().deleteDelaySeconds,`s`]})]})]})]})]}),(0,C.jsxs)(j,{ref:Q(`tags`),children:[(0,C.jsx)(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(pt,{ariaLabel:d(`color_of_the_new_tag`),value:Hn,onChange:Ar}),(0,C.jsx)(W,{onChange:e=>Vn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ro())},placeholder:d(`new_tag`),spellCheck:!1,value:Rn})]}),(0,C.jsx)(R,{children:d(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(V,{disabled:D||Rn.trim().length===0,onClick:()=>void ro(),type:`button`,children:[(0,C.jsx)(b,{size:13}),d(`add`)]})})]}),On&&(0,C.jsx)(N,{children:(0,C.jsx)(z,{children:On})}),gn.length===0&&(0,C.jsx)(N,{children:(0,C.jsx)(R,{children:d(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),gn.map(e=>(0,C.jsx)(N,{children:_n?.name===e.name?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(pt,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:D,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void io(e.name,t)}),(0,C.jsx)(Hr,{autoFocus:!0,disabled:D,onChange:t=>vn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),oo()):e.key===`Escape`&&(e.preventDefault(),vn(null))},value:_n.value})]}),(0,C.jsx)(R,{children:d(`press_enter_to_save_escape_to_cancel`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsxs)(V,{disabled:D,onClick:()=>void oo(),type:`button`,children:[(0,C.jsx)(xt,{size:13}),d(`save`)]}),(0,C.jsxs)(V,{disabled:D,onClick:()=>vn(null),type:`button`,children:[(0,C.jsx)(y,{size:13}),d(`cancel`)]})]})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(pt,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:D,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void io(e.name,t)}),(0,C.jsx)(I,{children:e.name})]}),(0,C.jsx)(R,{children:ve(d,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsxs)(V,{disabled:D,onClick:()=>vn({name:e.name,value:e.name}),type:`button`,children:[(0,C.jsx)(Bt,{size:13}),d(`edit`)]}),(0,C.jsxs)(Wr,{disabled:D,onClick:()=>void ao(e.name),type:`button`,children:[(0,C.jsx)(Tt,{size:13}),d(`remove`)]})]})]})},e.name))]})]}),(0,C.jsxs)(j,{ref:Q(`files-view`),children:[(0,C.jsx)(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>Y({id:`files-view`,label:`files_view`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`default_view`)}),(0,C.jsx)(R,{children:d(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(Zr,{children:[(0,C.jsx)(Qr,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:d(`list`)}),(0,C.jsx)(Qr,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:d(`grid`)})]})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`list_icon_size`)}),(0,C.jsx)(R,{children:d(`the_icon_in_the_list_rows`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)($r,{max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,C.jsxs)(B,{children:[X.iconSize,`px`]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`grid_size`)}),(0,C.jsx)(R,{children:d(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)($r,{max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,C.jsxs)(B,{children:[X.gridSize,`px`]})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`selection_checkboxes`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,C.jsx)(H,{$on:m?.showCheckboxes??f().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??f().showCheckboxes)}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`open_with_a_single_click`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,C.jsx)(H,{$on:m?.openOnSingleClick??f().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??f().openOnSingleClick)}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`open_the_file_tray_while_dragging`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,C.jsx)(H,{$on:m?.trayAutoShow??f().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??f().trayAutoShow)}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`confirm_before_deleting`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,C.jsx)(H,{$on:m?.confirmDelete??f().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??f().confirmDelete)}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`automatic_rename_suffix`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(_t,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??f().conflictNameStyle,width:160})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`default_conflict_handling`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(_t,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:d(`no_action_selected`)},{value:`overwrite`,label:d(`overwrite`)},{value:`rename`,label:d(`rename`)},{value:`skip`,label:d(`skip`)}],value:m?.conflictDefaultAction??f().conflictDefaultAction,width:160})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`remember_the_last_conflict_choice`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(H,{$on:m?.conflictRememberChoice??f().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??f().conflictRememberChoice)}),type:`button`,children:(0,C.jsx)(U,{})})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`play_audio_in_video_previews`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,C.jsx)(H,{$on:m?.previewVideoAudio??f().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??f().previewVideoAudio)}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`autoplay_video_previews`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,C.jsx)(H,{$on:m?.previewVideoAutoplay??f().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??f().previewVideoAutoplay)}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`preview_panel_under_the_list`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,C.jsx)(H,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsx)(N,{children:(0,C.jsxs)(P,{children:[(0,C.jsxs)(L,{children:[(0,C.jsx)(I,{children:d(`columns`)}),(0,C.jsx)(g,{})]}),(0,C.jsx)(R,{children:d(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,C.jsx)(N,{children:(0,C.jsxs)(bi,{children:[Le.map(e=>(0,C.jsxs)(xi,{children:[(0,C.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void so(e.id),type:`checkbox`}),(0,C.jsx)(`span`,{children:d(e.label)})]},e.id)),(0,C.jsxs)(xi,{children:[(0,C.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void so(`linkTarget`),type:`checkbox`}),(0,C.jsx)(`span`,{children:d(`link_target_after_the_name`)})]})]})})]}),(0,C.jsxs)(Ai,{children:[d(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,C.jsx)(g,{}),` `,d(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,C.jsxs)(j,{ref:Q(`shortcuts`),children:[(0,C.jsx)(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>Y({id:`shortcuts`,label:`shortcuts`})}),(0,C.jsxs)(M,{children:[Sn.map(({id:e,label:t,note:n})=>{let r=go(e),i=T?.action===e,a=vo(e);return(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(t)}),(0,C.jsx)(R,{children:d(n)}),a.length>0&&(0,C.jsx)(Oi,{children:d(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(Si,{children:[r.map((t,n)=>(0,C.jsxs)(Ci,{$conflict:(_o.get(t)?.length??0)>1,$listening:i&&T.index===n,children:[(0,C.jsx)(wi,{onClick:()=>dn({action:e,index:n}),title:d(`click_to_record_this_shortcut_again`),type:`button`,children:i&&T.index===n?fn.length>0?`${$e(fn)} + …`:d(`press_a_key`):$e(t)}),(0,C.jsx)(Ti,{onClick:()=>bo(e,n),title:d(`remove`),type:`button`,children:(0,C.jsx)(y,{size:9})})]},t+`-`+n)),r.length===0&&(0,C.jsx)(Ei,{children:d(`none`)}),(0,C.jsx)(Di,{$listening:i&&T.index<0,onClick:()=>dn({action:e,index:-1}),title:d(`add`),type:`button`,children:i&&T.index<0?fn.length>0?`${$e(fn)} + …`:d(`press_a_key`):(0,C.jsx)(b,{size:11})})]})})]},e)}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`reset`)}),(0,C.jsx)(R,{children:d(`back_to_the_default_combination_for_every_action`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(K,{onClick:()=>void $({shortcuts:He(Ye()),globalHotkey:null}),type:`button`,children:[(0,C.jsx)(v,{size:13}),d(`reset`)]})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`memory`),children:[(0,C.jsx)(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(Er,{children:[(0,C.jsxs)(Dr,{children:[(0,C.jsx)(I,{children:d(`process_memory`)}),(0,C.jsx)(B,{children:_?`${he(_.private)} · ${fr(_.private,_.available)}`:`—`})]}),(0,C.jsx)(Or,{children:(0,C.jsx)(kr,{$ratio:_?_.private/Math.max(_.available,1):0,$tone:ce(_?_.private/Math.max(_.available,1):0)})}),(0,C.jsx)(R,{children:_?d(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:he(_.available),resident:he(_.workingSet)}):d(`reading_the_current_usage`)})]}),(0,C.jsxs)(Er,{children:[(0,C.jsxs)(Dr,{children:[(0,C.jsx)(I,{children:d(`managed_heap`)}),(0,C.jsx)(B,{children:_?`${he(_.managed)} · ${fr(_.managed,_.private)}`:`—`})]}),(0,C.jsx)(Or,{children:(0,C.jsx)(kr,{$ratio:_?_.managed/Math.max(_.private,1):0,$tone:`var(--accent-secondary)`})}),(0,C.jsx)(R,{children:d(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,C.jsxs)(Er,{children:[(0,C.jsxs)(Dr,{children:[(0,C.jsx)(I,{children:d(`native_and_runtime`)}),(0,C.jsx)(B,{children:_?`${he(Math.max(0,_.private-_.managed))} · ${fr(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),(0,C.jsx)(Or,{children:(0,C.jsx)(kr,{$ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,$tone:`var(--accent-primary)`})}),(0,C.jsx)(R,{children:d(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`free_memory`)}),(0,C.jsx)(R,{children:d(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(K,{onClick:()=>void Qe().then(Mt),type:`button`,children:[(0,C.jsx)(Rt,{size:13}),d(`trim_now`)]})})]}),Z&&(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`release_webview_memory`)}),(0,C.jsx)(R,{children:d(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(K,{disabled:Nt,onClick:()=>{Pt(!0),st().finally(()=>Pt(!1))},type:`button`,children:[(0,C.jsx)(Rt,{size:13}),d(`release_now`)]})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`automatic_trim`)}),(0,C.jsx)(R,{children:d(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(H,{$on:m?.memoryAutoTrim??f().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??f().memoryAutoTrim)}),type:`button`,children:(0,C.jsx)(U,{})})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`heap_threshold_mb`)}),(0,C.jsx)(R,{children:d(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(zr,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??f().memoryTrimThresholdMb})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`check_every_seconds`)}),(0,C.jsx)(R,{children:d(`seconds_between_background_memory_checks`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(zr,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??f().memoryTrimIntervalSeconds})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`trim_when_hidden_to_the_tray`)}),(0,C.jsx)(R,{children:d(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(H,{$on:m?.memoryTrimOnTray??f().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??f().memoryTrimOnTray)}),type:`button`,children:(0,C.jsx)(U,{})})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`overview`),children:[(0,C.jsx)(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>Y({id:`overview`,label:`overview`})}),(0,C.jsx)(M,{children:(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`recent_items`)}),(0,C.jsx)(R,{children:d(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(W,{max:50,min:0,onChange:e=>void xo(Number(e.target.value)),type:`number`,value:m?.recentLimit??f().recentLimit})})]})})]}),(0,C.jsxs)(j,{ref:Q(`gallery`),children:[(0,C.jsx)(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>Y({id:`gallery`,label:`gallery`})}),(0,C.jsxs)(M,{children:[(m?.galleryRoots??[]).map(e=>(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:_e(e)}),(0,C.jsx)(R,{children:e})]}),(0,C.jsx)(F,{children:(0,C.jsx)(ki,{onClick:()=>void jo((m?.galleryRoots??[]).filter(t=>t!==e)),title:d(`stop_scanning_this_folder`),type:`button`,children:(0,C.jsx)(y,{size:12})})})]},e)),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`scan_folders`)}),(0,C.jsx)(R,{children:(m?.galleryRoots??[]).length===0?d(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):d(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,C.jsx)(F,{children:(0,C.jsxs)(K,{onClick:()=>void Mo(),type:`button`,children:[(0,C.jsx)(At,{size:13}),d(`choose_folder`)]})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`icons`),children:[(0,C.jsx)(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>Y({id:`icons`,label:`icons`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`use_system_file_icons`)}),(0,C.jsx)(R,{children:d(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,C.jsx)(H,{$on:m?.systemIcons??f().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`use_custom_folder_icons`)}),(0,C.jsx)(R,{children:d(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,C.jsx)(H,{$on:m?.customFolderIcons??f().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:(0,C.jsx)(U,{})})]})]})]}),(0,C.jsxs)(j,{ref:Q(`extension-icons`),children:[(0,C.jsx)(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>Y({id:`extension-icons`,label:`icons_by_extension`})}),(0,C.jsxs)(M,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:e}),(0,C.jsx)(R,{children:Pn(d,t)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Fn,{source:t}),(0,C.jsx)(ki,{onClick:()=>void mo(e,null),title:d(`remove_this_rule`),type:`button`,children:(0,C.jsx)(y,{size:12})})]})]},e)),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`add_a_rule`)}),(0,C.jsx)(R,{children:d(`extension_and_the_icon_to_draw_for_it`)})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(W,{onChange:e=>St(e.target.value),placeholder:`.psd`,spellCheck:!1,value:vt}),(0,C.jsxs)(Xr,{children:[(0,C.jsx)(ki,{onClick:()=>kt(e=>!e),title:d(`choose_the_icon`),type:`button`,children:(0,C.jsx)(Fn,{source:Ct})}),Ot&&(0,C.jsx)(ft,{allowDefault:!1,onClose:()=>kt(!1),onPick:e=>{Et(e??`file`),kt(!1)},value:Ct})]}),(0,C.jsx)(ki,{onClick:()=>void No(),title:d(`add_the_rule`),type:`button`,children:(0,C.jsx)(b,{size:13})})]})]})]})]}),(0,C.jsxs)(j,{ref:Q(`folder-index`),children:[(0,C.jsx)(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>Y({id:`folder-index`,label:`folder_index`})}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,C.jsx)(R,{children:d(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,C.jsx)(H,{$on:m?.writeDirectoryIndex??f().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:(0,C.jsx)(U,{})})]}),(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`folder_size_lifetime`)}),(0,C.jsx)(R,{children:d(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,C.jsx)(F,{children:(0,C.jsx)(W,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??f().directoryIndexSizeDays})})]}),(0,C.jsxs)(Wn,{children:[(0,C.jsxs)(Gn,{children:[(0,C.jsx)(I,{children:d(`directory_index_blacklist`)}),(0,C.jsx)(R,{children:d(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,C.jsx)(li,{children:(m?.directoryIndexBlacklist??[]).map(e=>(0,C.jsxs)(ui,{children:[(0,C.jsx)(di,{"aria-label":d(`directory_index_blacklist_rule`),onBlur:Va,onChange:t=>Pr({from:e,value:t.target.value}),onFocus:()=>Pr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Va()):e.key===`Escape`&&Pr(null)},spellCheck:!1,value:Nr?.from===e?Nr.value:e}),(0,C.jsx)(fi,{onClick:()=>Wa(e),title:d(`remove`),type:`button`,children:(0,C.jsx)(y,{size:10})})]},e))}),(0,C.jsxs)(mi,{children:[(0,C.jsx)(hi,{"aria-label":d(`directory_index_blacklist_rule`),onChange:e=>Rr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Ha())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Lr}),(0,C.jsxs)(V,{onClick:Ha,type:`button`,children:[(0,C.jsx)(b,{size:13}),d(`add_the_rule`)]})]}),(0,C.jsxs)(pi,{children:[(0,C.jsxs)(V,{onClick:Ga,type:`button`,children:[(0,C.jsx)(v,{size:13}),d(`restore_defaults`)]}),(0,C.jsxs)(V,{onClick:()=>void Ua(),type:`button`,children:[(0,C.jsx)(At,{size:13}),d(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??f().writeDirectoryIndex)&&(0,C.jsx)(ji,{children:Nn(d,e?.platform)})]}),(0,C.jsxs)(j,{ref:Q(`files`),children:[(0,C.jsx)(A,{note:`what_the_listings_include`,title:`files`}),(0,C.jsxs)(M,{children:[(0,C.jsxs)(N,{children:[(0,C.jsxs)(P,{children:[(0,C.jsx)(I,{children:d(`show_hidden_files`)}),(0,C.jsxs)(R,{children:[d(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),p?.overridden&&(0,C.jsx)(Vr,{disabled:Ue,onClick:()=>void lo(null),type:`button`,children:d(`follow_system`)})]})]}),(0,C.jsxs)(F,{children:[(0,C.jsx)(Gr,{$on:p?.showHidden??!1,children:p?.overridden?Mn(d,p.showHidden):d(`follow_system`)}),(0,C.jsx)(H,{$on:p?.showHidden??!1,disabled:!p||Ue,onClick:()=>void lo(!(p?.showHidden??!1)),title:d(`show_hidden_files`),type:`button`,children:(0,C.jsx)(U,{})})]})]}),(0,C.jsxs)(N,{children:[(0,C.jsx)(I,{children:d(`protected_operating_system_files`)}),(0,C.jsx)(B,{children:Mn(d,p?.showSystem)})]})]}),(0,C.jsx)(Ai,{children:d(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,C.jsxs)(or,{onClick:()=>hn(!0),type:`button`,children:[(0,C.jsx)(Ut,{size:13}),d(`open_source_attribution`)]})]}),(0,C.jsxs)(sr,{"aria-label":d(`settings_sections`),onWheel:Ta,ref:ya,children:[(0,C.jsx)(cr,{children:d(`sections`)}),(0,C.jsx)(lr,{children:O.map(({id:e,label:t})=>(0,C.jsxs)(ur,{$active:Bi===e,"data-section":e,onClick:()=>Ca(e),type:`button`,children:[(0,C.jsx)(Un,{children:kn[t]}),(0,C.jsx)(`span`,{children:d(t)})]},e))}),(0,C.jsx)(dr,{children:d(`changes_are_saved_as_you_make_them`)})]}),mn&&(0,C.jsx)(S.Suspense,{fallback:null,children:(0,C.jsx)(yn,{onClose:()=>hn(!1)})}),Ri&&(0,C.jsx)(Ne,{confirmLabel:d(`restore_defaults`),message:d(`restore_section_to_its_defaults`,{section:d(Ri.label)}),onCancel:()=>Y(null),onConfirm:()=>{let e=Ri;Y(null),Ea(e.id)},open:!0,title:d(`restore_defaults`)}),J&&(0,Jt.createPortal)((0,C.jsx)(hr,{children:(0,C.jsxs)(gr,{"aria-modal":`true`,role:`dialog`,children:[(0,C.jsxs)(_r,{children:[(0,C.jsx)(`h2`,{children:d(`software_update`)}),(0,C.jsx)(`p`,{children:q?.latest?d(`version_version`,{version:q.latest}):d(`preparing_the_update`)})]}),(0,C.jsx)(vr,{children:d(`changelog`)}),J.changelog?(0,C.jsx)(yr,{onClick:xr,children:(0,C.jsx)(c,{source:J.changelog})}):(0,C.jsx)(br,{children:J.phase===`changelog`?d(`loading_the_changelog`):d(`the_changelog_could_not_be_loaded`)}),(0,C.jsxs)(Sr,{children:[(0,C.jsx)(`span`,{children:pr(J,d)}),(0,C.jsx)(`span`,{children:mr(J)})]}),(0,C.jsx)(Cr,{children:(0,C.jsx)(wr,{$percent:Math.max(0,Math.min(100,J.percent))})}),J.error&&(0,C.jsx)(z,{children:J.error}),(0,C.jsxs)(Tr,{children:[(J.phase===`changelog`||J.phase===`downloading`)&&(0,C.jsxs)(K,{onClick:()=>void $a(),type:`button`,children:[(0,C.jsx)(y,{size:13}),d(`cancel`)]}),J.phase===`ready`&&(0,C.jsxs)(K,{onClick:()=>void eo(),type:`button`,children:[(0,C.jsx)(jt,{size:13}),d(`install_update`)]}),J.phase===`installing`&&(0,C.jsxs)(K,{disabled:!0,type:`button`,children:[(0,C.jsx)(v,{size:13}),d(`installing`)]}),(J.phase===`ready`||J.phase===`error`||J.phase===`cancelled`||J.phase===`installing`)&&(0,C.jsxs)(K,{onClick:()=>Li(null),type:`button`,children:[(0,C.jsx)(y,{size:13}),d(`close`)]})]})]})}),document.body)]})}function jn({approvalMinutes:e,denialSeconds:t}){let r=i(),[a,o]=(0,S.useState)([]),[s,c]=(0,S.useState)(!1),[l,u]=(0,S.useState)(()=>Date.now());(0,S.useEffect)(()=>{let e=window.setInterval(()=>u(Date.now()),1e3);return()=>window.clearInterval(e)},[]),(0,S.useEffect)(()=>{let e=()=>void Ue().then(o,()=>o([]));if(e(),n.available)return n.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,S.useEffect)(()=>{a.some(e=>e.expiresAt>0&&e.expiresAt<=l)&&Ue().then(o,()=>void 0)},[l,a]);let d=e=>{let t=Math.max(0,Math.ceil((e-l)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},ee=async(e,t,n)=>{c(!0);try{o(await rt(e,t,n))}finally{c(!1)}},te=async()=>{if(window.confirm(r(`share_access_clear_devices_confirm`))){c(!0);try{o(await h())}finally{c(!1)}}},ne=async e=>{c(!0);try{o(await vt(e))}finally{c(!1)}},re=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_allowed`)} · ${r(`share_access_expired`)}`:r(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_denied`)} · ${r(`share_access_expired`)}`:r(`share_access_denied`),ie=a.filter(e=>e.state===`allowed`||e.state===`denied`),ae=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,C.jsxs)(Ar,{children:[ie.length>0&&(0,C.jsxs)(Mr,{children:[(0,C.jsxs)(Rr,{children:[r(`devices`),` · `,ie.length]}),(0,C.jsx)(Fr,{disabled:s,onClick:()=>void te(),title:r(`share_access_clear_devices`),type:`button`,children:(0,C.jsx)(Tt,{size:13})})]}),ie.length===0&&(0,C.jsx)(jr,{children:r(`share_access_no_devices`)}),ie.map(n=>(0,C.jsxs)(Nr,{children:[(0,C.jsxs)(Ir,{children:[(0,C.jsx)(Lr,{children:n.name||n.address||n.id}),(0,C.jsxs)(Rr,{children:[n.address,n.address?` · `:``,r(`share_access_last_seen`),`: `,new Date(n.lastSeen).toLocaleString()]}),(0,C.jsxs)(Rr,{title:ae(n),children:[re(n),` · `,n.expiresAt===0?r(`share_access_forever`):r(`share_access_expires_in`,{time:d(n.expiresAt)})]})]}),(0,C.jsxs)(Pr,{children:[(0,C.jsx)(_t,{disabled:s,onChange:e=>{let[t,r]=e.split(`:`);ee(n.id,t,r===`forever`)},options:[{value:`allowed:timed`,label:r(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:r(`share_access_allow_forever`)},{value:`denied:timed`,label:r(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:r(`share_access_block_forever`)}],value:n.state===`allowed`?n.expiresAt===0?`allowed:forever`:`allowed:timed`:n.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,C.jsx)(Fr,{disabled:s,onClick:()=>void ne(n.id),title:r(`remove`),type:`button`,children:(0,C.jsx)(Tt,{size:13})})]})]},n.id))]})}function Mn(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function Nn(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function Pn(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function Fn({source:e}){let t=p(e.startsWith(`file:`)?e.slice(5):null);return(0,C.jsx)(q,{children:t?(0,C.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,C.jsx)(Re,{name:e,size:16})})}function In({path:e,active:t,onSelect:n,onRemove:r}){let a=i(),o=ue(e),s=ke(o?null:e),c=o?e:s,l=m(e.split(/[?#]/)[0]);return(0,C.jsxs)(G,{children:[(0,C.jsxs)(ii,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,C.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,C.jsx)(`img`,{alt:``,src:c})),l&&(0,C.jsx)(oi,{children:(0,C.jsx)(Dt,{size:11})})]}),(0,C.jsx)(ai,{onClick:r,title:a(`remove`),type:`button`,children:(0,C.jsx)(y,{size:9})})]})}function Ln({value:e,options:t,onChange:n,disabled:r}){let a=i(),[o,s]=(0,S.useState)(null),c=(0,S.useRef)(null);return(0,S.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(Kr,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,C.jsx)(`span`,{children:Rn(a,e)}),(0,C.jsx)(qr,{children:(0,C.jsx)(x,{size:11})})]}),o&&(0,Jt.createPortal)((0,C.jsx)(Jr,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,C.jsxs)(Yr,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),s(null)},role:`option`,type:`button`,children:[(0,C.jsx)(`span`,{children:Rn(a,t)}),t===e&&(0,C.jsx)(xt,{size:11})]},t))}),document.body)]})}function Rn(e,t){return t===Dn?e(`system_default`):On[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let a=i();return(0,C.jsxs)(Vn,{children:[(0,C.jsxs)(`h2`,{children:[(0,C.jsx)(Un,{children:kn[e]}),a(e),n&&(0,C.jsx)(g,{})]}),(0,C.jsx)(`p`,{children:a(t)}),r&&(0,C.jsx)(Hn,{"aria-label":a(`restore_defaults`),onClick:r,title:a(`restore_defaults`),type:`button`,children:(0,C.jsx)(v,{size:12})})]})}var zn=e.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,Bn=e.div`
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
`,Vn=e.header`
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
`,Hn=e.button`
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
`,Un=e.i`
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
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,Wn=e.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,Gn=e.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,Kn=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,qn=e.button`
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
`,Jn=e.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,Yn=e.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,Xn=e.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,Zn=e.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,Qn=e.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,$n=e.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,er=e.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tr=e.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,nr=e.button`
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
`,rr=e.button`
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
`,ir=e.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,ar=e.input`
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
`,or=e.button`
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
`,sr=e.nav`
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
`,cr=e.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-muted);
`,lr=e.div`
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
`,ur=e.button`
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

    ${({$active:e})=>e&&d`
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
`,dr=e.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function fr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function pr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function mr(e){return e.total>0?`${he(e.downloaded)} / ${he(e.total)}`:e.downloaded>0?he(e.downloaded):``}var hr=e.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,gr=e.div`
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
`,_r=e.div`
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
`,vr=e.span`
    margin-top: 4px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,yr=e.div`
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
`,br=e.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function xr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),oe(t.href))}var Sr=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Cr=e.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,wr=e.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Tr=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Er=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Dr=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Or=e.div`
    height: 6px;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,kr=e.div`
    /* A usage this small still has to be visible, so the fill never disappears completely. */
    width: max(${({$ratio:e})=>Math.min(Math.max(e,0),1)*100}%, 2px);
    height: 100%;
    border-radius: 3px;
    background: ${({$tone:e})=>e};
    transition: width 220ms ease;
`,Ar=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,jr=e.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,Mr=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,Nr=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Pr=e.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,Fr=e.button`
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
`,Ir=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Lr=e.span`
    color: var(--text-primary);
    font-size: 12px;
`,Rr=e.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,zr=e.input`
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
`,Br=e.input`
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
`,Vr=e.button`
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
`,Hr=e.input`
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
`,Ur=e.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Wr=e.button`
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
`,Gr=e.span`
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
`,Kr=e.button`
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
`,qr=e.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,Jr=e.div`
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
`,Yr=e.button`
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
`,Xr=e.span`
    position: relative;
    display: inline-flex;
`,Zr=e.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Qr=e.button`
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
`,$r=e.input`
    width: 150px;
    accent-color: var(--accent-primary);
`,ei=e.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,ti=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,ni=e.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
`,ri=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,ii=e.button`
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
`,G=e.div`
    position: relative;
    width: 102px;
    height: 58px;
`,ai=e.button`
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
`,oi=e.span`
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
`,si=e.button`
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
`,ci=e.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,li=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,ui=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,di=e.input`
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
`,fi=e.button`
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
`,pi=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,mi=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,hi=e.input`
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
`,gi=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,_i=e.button`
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
`,vi=e.input`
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
`,yi=e.div`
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
`,bi=e.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,xi=e.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Si=e.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Ci=e.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,wi=e.button`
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
`,Ti=e.button`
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
`,Ei=e.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Di=e.button`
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
`,Oi=e.span`
    font-size: 10px;
    color: #fbbf24;
`,K=e.button`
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
`,ki=e.button`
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
`,q=e.span`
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
`,Ai=e.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,ji=e.p`
    padding: 9px 11px;
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    line-height: 1.6;
    color: #fcd34d;
`;export{k as SettingsView};