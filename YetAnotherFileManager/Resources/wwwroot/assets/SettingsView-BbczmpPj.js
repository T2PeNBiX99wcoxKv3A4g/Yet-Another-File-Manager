const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-Bd-GrQNo.js","assets/dist-CYaT4qoF.js","assets/main-SbE3M274.js","assets/theme-DZeTjFF1.js","assets/theme--y6MTsAR.css","assets/ConfirmDialog-BaReAls1.js","assets/operations-BLbCfOjM.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,E as n,P as r,S as i,a,c as o,d as s,f as c,i as l,j as u,k as d,l as ee,m as te,n as ne,o as re,s as ie,t as ae,u as oe,x as se}from"./dist-CYaT4qoF.js";import{D as ce,a as le,b as ue,g as de,i as fe,k as pe,n as me,p as f,t as he,u as ge,w as _e}from"./theme-DZeTjFF1.js";import{$ as ve,J as ye,Q as be,S as xe,U as Se,X as Ce,Y as we,Z as Te,g as Ee,ht as De,it as Oe,lt as ke,mt as p,nt as Ae,q as m,r as je,t as Me,tt as Ne}from"./ConfirmDialog-BaReAls1.js";import{$ as Pe,At as Fe,B as Ie,Bt as Le,Ct as h,D as Re,Dt as ze,Et as g,F as Be,Gt as Ve,H as He,Ht as Ue,I as We,It as Ge,J as Ke,Jt as qe,K as Je,Lt as Ye,M as Xe,Mt as Ze,N as Qe,Nt as $e,Pt as et,Rt as tt,S as nt,Tt as rt,U as it,Ut as _,V as v,Wt as y,Yt as at,Zt as ot,_ as st,_n as ct,a as lt,an as ut,bn as dt,bt as ft,cn as pt,fn as mt,g as ht,gn as gt,gt as _t,hn as vt,ht as yt,i as bt,in as xt,it as St,j as Ct,jt as wt,ln as Tt,lt as Et,mn as Dt,mt as Ot,on as kt,p as At,pn as jt,pt as Mt,q as Nt,qt as Pt,rt as Ft,s as b,sn as It,st as Lt,t as Rt,un as zt,v as Bt,vn as Vt,vt as x,wt as S,yn as Ht,yt as Ut,z as Wt,zt as Gt}from"./main-SbE3M274.js";import{t as Kt}from"./textSearch-L4ncWobr.js";var C=r(u(),1),qt=pe();async function Jt(){return n.available?(await n.request(`app.tags`)).tags:[]}async function Yt(e){return!n.available||!e?!1:(await n.request(`app.tags.delete`,{name:e})).ok}async function Xt(e,t){return!n.available||!e?[]:(await n.request(`app.tags.create`,{name:e,color:t})).tags}async function Zt(e,t){return!n.available||!e?!1:(await n.request(`app.tags.color`,{name:e,color:t})).ok}async function Qt(e,t){return!n.available||!e||!t?!1:(await n.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var w=t(),T=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],$t=5256e3,en=1;function tn({minutes:e,disabled:t,onChange:n}){let r=i(),[a,o]=(0,C.useState)(()=>nn(e)),[s,c]=(0,C.useState)(()=>E(e,nn(e))),[l,u]=(0,C.useState)(!1);(0,C.useEffect)(()=>{if(l)return;let t=nn(e);o(t),c(E(e,t))},[e,l]);let d=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min($t,Math.max(en,r*e.minutes)))};return(0,w.jsxs)(rn,{children:[(0,w.jsx)(an,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor($t/a.minutes),min:1,onBlur:()=>u(!1),onChange:e=>{c(e.target.value),d(a,e.target.value)},onFocus:()=>u(!0),type:`number`,value:s}),(0,w.jsx)(Pe,{disabled:t,onChange:e=>{let t=T.find(t=>t.id===e)??T[0],n=Math.max(1,(Number.parseInt(s,10)||1)*a.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));o(t),c(r),d(t,r)},options:T.map(e=>({value:e.id,label:r(e.label)})),value:a.id,width:92})]})}function nn(e){for(let t=T.length-1;t>=0;t--)if(e%T[t].minutes===0)return T[t];return T[0]}function E(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var rn=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,an=e.input`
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
`;function on({value:e,fonts:t,defaultLabel:n,sample:r,disabled:a,onChange:o}){let s=i(),[c,l]=(0,C.useState)(null),[u,d]=(0,C.useState)(``),ee=(0,C.useRef)(null),te=(0,C.useRef)(null),ne=(0,C.useMemo)(()=>{let e=u.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,u]);(0,C.useEffect)(()=>{if(!c)return;te.current?.focus();let e=()=>l(null),t=t=>{let n=t.target;n instanceof Node&&ee.current?.contains(n)||n instanceof Element&&n.closest(`[data-font-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`resize`,e)}},[c]);let re=()=>{if(c){l(null);return}let e=ee.current?.getBoundingClientRect();if(!e)return;d(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ie=e=>{o(e),l(null)};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(sn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:re,ref:ee,type:`button`,children:[(0,w.jsx)(cn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),(0,w.jsx)(D,{children:`▾`})]}),c&&(0,qt.createPortal)((0,w.jsxs)(ln,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,w.jsxs)(un,{children:[(0,w.jsx)(Ve,{size:12}),(0,w.jsx)(dn,{onChange:e=>d(e.target.value),placeholder:s(`filter_fonts`),ref:te,value:u})]}),(0,w.jsxs)(fn,{children:[(0,w.jsxs)(pn,{$active:!e,"aria-selected":!e,onClick:()=>ie(null),role:`option`,type:`button`,children:[(0,w.jsxs)(hn,{children:[n,` `,(0,w.jsx)(_n,{children:s(`default_2`)})]}),!e&&(0,w.jsx)(Ot,{size:11})]}),ne.map(t=>(0,w.jsxs)(pn,{$active:e===t,"aria-selected":e===t,onClick:()=>ie(t),role:`option`,type:`button`,children:[(0,w.jsxs)(mn,{children:[(0,w.jsx)(hn,{children:t}),(0,w.jsx)(gn,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&(0,w.jsx)(Ot,{size:11})]},t)),ne.length===0&&(0,w.jsx)(O,{children:s(`no_matching_font`)})]})]}),document.body)]})}var sn=e.button`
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
`,cn=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,D=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,ln=e.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${je}
`,un=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,dn=e.input`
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
`,fn=e.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,pn=e.button`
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
`,mn=e.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,hn=e.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,gn=e.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_n=e.span`
    color: var(--text-muted);
    font-size: 10px;
`,O=e.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,vn=(0,C.lazy)(()=>Rt(()=>import(`./AttributionDialog-Bd-GrQNo.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3,4,5,6]))),yn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],bn=`globalHotkey`,xn=[...yn,{id:bn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Sn=`en`,Cn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],wn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Tn=new Date(2026,10,5,16,8).getTime(),En=`system`,Dn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],On={application:(0,w.jsx)(ze,{size:13}),share_access:(0,w.jsx)(Pt,{size:13}),startup:(0,w.jsx)(Ue,{size:13}),fonts:(0,w.jsx)(g,{size:13}),time_format:(0,w.jsx)(_t,{size:13}),updates:(0,w.jsx)(y,{size:13}),colors:(0,w.jsx)(tt,{size:13}),background:(0,w.jsx)(Le,{size:13}),safety:(0,w.jsx)(et,{size:13}),tags:(0,w.jsx)(qe,{size:13}),files_view:(0,w.jsx)($e,{size:13}),shortcuts:(0,w.jsx)(wt,{size:13}),memory:(0,w.jsx)(Ut,{size:13}),overview:(0,w.jsx)(Ge,{size:13}),gallery:(0,w.jsx)(Mt,{size:13}),icons:(0,w.jsx)(Fe,{size:13}),icons_by_extension:(0,w.jsx)(S,{size:13}),folder_index:(0,w.jsx)(Ye,{size:13}),files:(0,w.jsx)(h,{size:13})},kn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function A({appInfo:e,focusSection:t,onSettingsChanged:n,find:r,onSearchMatches:u}){let d=i(),[pe,De]=(0,C.useState)([]),[p,je]=(0,C.useState)(null),[Fe,Le]=(0,C.useState)(!1),[h,g]=(0,C.useState)(null),Ve=te(le(h?.themeMode)),[We,Ge]=(0,C.useState)(``),[qe,$e]=(0,C.useState)(`file`),[et,tt]=(0,C.useState)(!1),[v,ht]=(0,C.useState)(null),[_t,yt]=(0,C.useState)(!1),[Ct,wt]=(0,C.useState)(mt),[Mt,Pt]=(0,C.useState)(!1),[Lt,Rt]=(0,C.useState)(null),[S,Ut]=(0,C.useState)(null),[Wt,T]=(0,C.useState)(null),[$t,en]=(0,C.useState)(!1),[nn,E]=(0,C.useState)(null),[rn,an]=(0,C.useState)(!1),[sn,cn]=(0,C.useState)(null),[D,ln]=(0,C.useState)(null),[un,dn]=(0,C.useState)(``),[fn,pn]=(0,C.useState)(!1),[mn,hn]=(0,C.useState)([]),[gn,_n]=(0,C.useState)(null),[O,yn]=(0,C.useState)(!1),[Dn,A]=(0,C.useState)(null),[Ln,Bn]=(0,C.useState)(``),[Vn,kr]=(0,C.useState)(Je),[Ar,jr]=(0,C.useState)(null),[Mr,Nr]=(0,C.useState)(null),[Pr,Fr]=(0,C.useState)(``),[Ir,Lr]=(0,C.useState)(``),[Gr,Kr]=(0,C.useState)(null),[qr,Jr]=(0,C.useState)({}),[K,ii]=(0,C.useState)(null),[J,ji]=(0,C.useState)(null),[Mi,Ni]=(0,C.useState)(!1),[Pi,Fi]=(0,C.useState)(null),[Y,Ii]=(0,C.useState)(null),[Li,X]=(0,C.useState)(null),Ri=(0,C.useRef)(!1),[zi,Bi]=(0,C.useState)(k[0].id),[Vi,Hi]=(0,C.useState)([]),[Ui,Wi]=(0,C.useState)(null),[Gi,Ki]=(0,C.useState)(``),[qi,Ji]=(0,C.useState)(!1),[Yi,Xi]=(0,C.useState)(null),[Zi,Qi]=(0,C.useState)(null),[$i,ea]=(0,C.useState)(``),[ta,na]=(0,C.useState)(null),[ra,ia]=(0,C.useState)(null),[aa,oa]=(0,C.useState)(null),[sa,ca]=(0,C.useState)(!1),[la,ua]=(0,C.useState)(``),da=(0,C.useRef)(null),fa=(0,C.useRef)({}),Z=h?.defaultView??Ee(),pa=h?.themePresets??[],ma=e?.platform===`windows`,ha=ma?S?S.registered&&S.pathMatches:!1:h?.archiveHandler??m().archiveHandler,ga=S?.registered??h?.archiveHandler??m().archiveHandler,_a=ma?Wt?Wt.registered&&Wt.pathMatches:!1:h?.defaultFileManager??m().defaultFileManager,va=ma?Ct.registered&&Ct.pathMatches:h?.linksEnabled??m().linksEnabled;Kt(da,r??null,`section`,u??(()=>void 0),[h]),(0,C.useEffect)(()=>{let e=da.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect().top;if(e.scrollTop+e.clientHeight>=e.scrollHeight-8){Bi(k[k.length-1].id);return}let n=t+110,r=k[0].id;for(let{id:e}of k){let t=fa.current[e];t&&t.getBoundingClientRect().top<=n&&(r=e)}Bi(r)};return t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[]);let Q=e=>t=>{fa.current[e]=t},ya=(0,C.useRef)(null),ba=(0,C.useRef)(null),xa=(0,C.useRef)(0),Sa=()=>{if(xa.current!==0)return;let e=()=>{let t=da.current;if(!t||!ba.current){xa.current=0;return}let n=Math.min(ba.current.top,t.scrollHeight-t.clientHeight),r=n-t.scrollTop;if(Math.abs(r)<.5){t.scrollTop=n,ba.current=null,xa.current=0;return}let i=Math.min(Math.abs(r)*.2,140);t.scrollTop+=Math.sign(r)*i,xa.current=requestAnimationFrame(e)};xa.current=requestAnimationFrame(e)},Ca=e=>{let t=da.current,n=fa.current[e];t&&n&&(ba.current={index:k.findIndex(t=>t.id===e),top:t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top},Bi(e),Sa())};(0,C.useEffect)(()=>{let e=ya.current,t=e?.querySelector(`[data-section="${zi}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[zi]),(0,C.useEffect)(()=>{let e=da.current;if(!e)return;let t=()=>{ba.current=null};return e.addEventListener(`wheel`,t,{passive:!0}),e.addEventListener(`pointerdown`,t,{passive:!0}),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,t),cancelAnimationFrame(xa.current)}},[]);let wa=(0,C.useRef)(0),Ta=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<wa.current)return;wa.current=r+220;let i=ba.current?.index??k.findIndex(e=>e.id===zi),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&Ca(k[a].id)};(0,C.useEffect)(()=>{t&&Ca(t)},[t]),(0,C.useEffect)(()=>{se().then(e=>De(e.available),()=>De([]))},[]),(0,C.useEffect)(()=>{lt().then(Hi,()=>Hi([]))},[]),(0,C.useEffect)(()=>{vt().then(ia,()=>ia(null))},[]),(0,C.useEffect)(()=>{l().then(ji,()=>void 0)},[]),(0,C.useEffect)(()=>{xe().then(je,()=>je(null)),be().then(g,()=>g(null)),Dt().then(wt,()=>wt(mt)),ye().then(Ut,()=>Ut(null)),we().then(T,()=>T(null)),Jt().then(hn,()=>hn([]))},[]),(0,C.useEffect)(()=>{let e=()=>void jt().then(ht,()=>ht(null));e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!h)return;let t={...h,...e};Object.keys(e).every(e=>t[e]===h[e])||(g(t),ke(),g(await Ne(t)),n())},Ea=async e=>{if(!h)return;if(e===`startup`){await Ao(`none`),await $({startHidden:!1});return}let t=kn[e];if(!t?.length)return;let n=await Te(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Da=e=>e?h?.backgroundLooks[e]??null:null,Oa=e=>{let t=Da(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},ka=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Aa=e=>{h&&$({backgroundSource:e,backgroundLooks:ka(h),...Oa(e)})},ja=e=>{h&&$({...e,backgroundLooks:ka({...h,...e})})},Ma=()=>{if(!h)return;let e={...h.backgroundLooks};h.backgroundSource&&delete e[h.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Na=async e=>{let t=await Ft(e);if(!t||!h)return;let n=h.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:ka(h),...Oa(r)})},Pa=async()=>{let e=la.trim();if(!h||!ue(e))return;let t=h.backgroundCustom,n=`url:${e}`;ua(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:ka(h),...Oa(n)})},Fa=e=>{if(!h)return;let t=h.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:h.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:ka(h),...Oa(null)}:{}})},Ia=async()=>{if(!h)return;let t=await St();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;h.protectedPaths.includes(r)||await $({protectedPaths:[...h.protectedPaths,r]})},La=()=>{let e=Pr.trim();h&&e&&!h.protectedPaths.includes(e)&&(Fr(``),$({protectedPaths:[...h.protectedPaths,e]}))},Ra=()=>{if(!h||!Ar)return;let e=Ar.value.trim(),t=Ar.from;jr(null),e.length!==0&&e!==t&&$({protectedPaths:h.protectedPaths.map(n=>n===t?e:n)})},za=e=>{h&&$({protectedPaths:h.protectedPaths.filter(t=>t!==e)})},Ba=async()=>{let e=await Ce();e.length>0&&await $({protectedPaths:e})},Va=()=>{if(!h||!Mr)return;let e=Mr.value.trim(),t=Mr.from;Nr(null),e&&e!==t&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.map(n=>n===t?e:n)})},Ha=()=>{let e=Ir.trim();h&&e&&!h.directoryIndexBlacklist.includes(e)&&(Lr(``),$({directoryIndexBlacklist:[...h.directoryIndexBlacklist,e]}))},Ua=async()=>{if(!h)return;let t=await St();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;h.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...h.directoryIndexBlacklist,r]})},Wa=e=>{h&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.filter(t=>t!==e)})},Ga=async()=>{let e=await Te();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},Ka=()=>{if(!h||Gr===null)return;let e=Gr.trim()||m().timeFormatPattern;Kr(null),e!==h.timeFormatPattern&&$({timeFormatPattern:e})},qa=fe(h?.accentColor,he),Ja=fe(h?.secondaryColor,me),Ya=(e,t)=>{h&&(Ke(e),Ke(t),$({accentColor:e,secondaryColor:t}))},Xa=async()=>{Ni(!0),Fi(null);try{ji(await ne())}catch{Fi(d(`could_not_check_for_updates`))}finally{Ni(!1)}},Za=async()=>{Ri.current=!1,Fi(null),Ii({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await s();e.ok||Qa(e.error??``)}catch(e){Qa(e instanceof Error?e.message:String(e))}},Qa=e=>Ii(t=>t&&{...t,phase:`error`,error:e}),$a=()=>{Ii(null),ae().catch(e=>Fi(e instanceof Error?e.message:String(e)))},eo=async()=>{Ii(e=>e&&{...e,phase:`installing`});try{let e=await a();e.ok||Qa(e.error??d(`the_update_failed`))}catch(e){Qa(e instanceof Error?e.message:String(e))}};(0,C.useEffect)(()=>ie(e=>Ii(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,C.useEffect)(()=>re(e=>Ii(t=>t&&{...t,changelog:e.text})),[]),(0,C.useEffect)(()=>{Y?.phase!==`ready`||Ri.current||(Ri.current=!0,eo())},[Y?.phase]);let to=async()=>{if(!h||!K)return;let e=K.name.trim()||`${K.accent.toUpperCase()} / ${K.secondary.toUpperCase()}`,t=[...h.themePresets,{name:e,accent:K.accent,secondary:K.secondary}];ii(null),await $({themePresets:t})},no=async e=>{h&&await $({themePresets:h.themePresets.filter((t,n)=>n!==e)})},ro=async()=>{let e=Ln.trim();if(e&&!O){yn(!0),A(null);try{hn(await Xt(e,Vn)),Bn(``)}catch{A(d(`could_not_add_the_tag`))}finally{yn(!1)}}},io=async(e,t)=>{hn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await Zt(e,t)||A(d(`could_not_change_the_tag_s_color`))},ao=async e=>{if(O)return;yn(!0),A(null);let t=await Yt(e);hn(await Jt()),t||A(`"${e}" is still used by a folder whose index could not be updated.`),yn(!1)},oo=async()=>{let e=gn;if(!e||O)return;let t=e.value.trim();t.length===0||t===e.name?_n(null):(yn(!0),A(null),await Qt(e.name,t)?(hn(await Jt()),_n(null)):A(`Could not rename "${e.name}".`),yn(!1))},so=async e=>{let t=new Set(Z.columns??Ee().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Re.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...Z,columns:n}})},co=async()=>{if(Mt)return;let e=!va;Pt(!0),Rt(null);try{let t=await Vt(e),r=t.registered&&t.pathMatches;wt(t),g(e=>e&&{...e,linksEnabled:r}),n(),r!==e&&Rt(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Rt(`The request to Windows failed. Try again.`)}finally{Pt(!1)}},lo=async e=>{if(!Fe){Le(!0);try{je(await Se(e)),n()}finally{Le(!1)}}},uo=async()=>{if(rn||!h)return;let e=!_a;an(!0),cn(null);try{let t=await Ae(e);T(t);let r=ma?t.registered&&t.pathMatches:e;g(e=>e&&{...e,defaultFileManager:r}),n(),ma&&r!==e&&cn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{cn(`The request to Windows failed. Try again.`)}finally{an(!1)}},fo=async()=>{if(!$t){en(!0),E(null);try{let e=await ve();Ut(e);let t=e.registered&&e.pathMatches;g(e=>e&&{...e,archiveHandler:t}),n(),t||E(`Windows did not accept the archive registration. Try again.`)}catch{E(`The request to Windows failed. Try again.`)}finally{en(!1)}}},po=async()=>{if(!$t){en(!0),E(null);try{let e=await Oe();Ut(e),g(e=>e&&{...e,archiveHandler:!1}),n(),e.registered&&E(`The registration is still there. Try turning it off again.`)}catch{E(`The request to Windows failed. Try again.`)}finally{en(!1)}}},mo=async(e,t)=>{if(!h)return;let n={...h.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,C.useEffect)(()=>{Xe().then(Xi,()=>void 0)},[]);let ho=It(h?.shortcuts),go=e=>e===bn?pt(h?.globalHotkey):ho[e],_o=(0,C.useMemo)(()=>{let e=new Map;for(let{id:t}of xn)for(let n of t===bn?pt(h?.globalHotkey):ho[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[ho,h?.globalHotkey]),vo=e=>{let t=new Set;for(let n of go(e))for(let r of _o.get(n)??[]){if(r===e)continue;let n=xn.find(e=>e.id===r);n&&t.add(d(n.label))}return[...t]},yo=(e,t)=>{$(e===bn?{globalHotkey:t.length>0?Tt(t):null}:{shortcuts:{...h?.shortcuts,[e]:Tt(t)}})},bo=(e,t)=>{let n=[...go(e)];n.splice(t,1),yo(e,n)};(0,C.useEffect)(()=>{if(!D)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...go(D.action)];D.index>=0?t[D.index]=e:t.includes(e)||t.push(e),ln(null),dn(``),yo(D.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){ln(null),dn(``);return}if(e(n.key)){D.action===`openInNewTab`?t(xt(n)):dn(xt(n));return}let r=xt(n);r&&t(r)},r=t=>{e(t.key)&&dn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[D,h]);let xo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},So=(e,t)=>{let n=t??qr[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};Jr(t=>({...t,[e]:void 0})),$(i)},Co=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;Wi(null),await $({sharePortMode:`custom`,sharePort:n}),await it(n,`custom`)},wo=async e=>{let t=e===`custom`,n=t?h?.sharePort??m().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await it(n,t?`custom`:`random`)};(0,C.useEffect)(()=>{Qe().then(Ji,()=>void 0)},[]);let To=async()=>{Gi.length!==0&&(Ji(await He(Gi)),Ki(``))},Eo=async()=>{Ji(await He(null))},Do=async()=>{let e=await Ft([`.pfx`,`.p12`]);e&&(Qi(e),ea(``),na(null))},Oo=async()=>{if(Zi)try{Xi(await Be(Zi,$i.length>0?$i:null)),Qi(null),ea(``),na(null)}catch(e){na(e instanceof Error?e.message:String(e))}},ko=async()=>{try{Xi(await Ie()),na(null)}catch(e){na(e instanceof Error?e.message:String(e))}},Ao=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;ca(!0),oa(null);try{let e=await Ht(t);ia(e),oa(e.error),e.error||await $({startupMode:t})}finally{ca(!1)}},jo=async e=>{await $({galleryRoots:e.length>0?e:null})},Mo=async()=>{let e=await St(),t=h?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await jo([...t,e])},No=async()=>{let e=We.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await mo(e,qe),Ge(``))},Po=async(e,t)=>{let n={...h?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return(0,w.jsxs)(Rn,{children:[(0,w.jsxs)(zn,{ref:da,children:[(0,w.jsxs)(M,{ref:Q(`application`),children:[(0,w.jsx)(j,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>X({id:`application`,label:`application`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`version`)}),(0,w.jsx)(V,{children:e?`v${e.version}`:`—`})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`platform`)}),(0,w.jsx)(V,{children:e?.platform??`—`})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`language`)}),(0,w.jsx)(z,{children:d(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(In,{disabled:!h,onChange:e=>void $({language:e}),options:[En,...pe.length>0?pe:[Sn]],value:h?.language??Sn})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`picker_window_size`)}),(0,w.jsx)(z,{children:d(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(G,{inputMode:`numeric`,onBlur:e=>So(`width`,e.currentTarget.value),onChange:e=>Jr(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:qr.width??String(h?.pickerWindowWidth??m().pickerWindowWidth)}),(0,w.jsx)(V,{children:`×`}),(0,w.jsx)(G,{inputMode:`numeric`,onBlur:e=>So(`height`,e.currentTarget.value),onChange:e=>Jr(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:qr.height??String(h?.pickerWindowHeight??m().pickerWindowHeight)})]})]}),ma&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`windows_properties`)}),(0,w.jsx)(z,{children:d(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(U,{$on:h?.systemPropertiesSheet??m().systemPropertiesSheet,disabled:!h,onClick:()=>void $({systemPropertiesSheet:!h?.systemPropertiesSheet}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`web_server_port`)}),(0,w.jsx)(z,{children:d(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Pe,{disabled:!h,onChange:e=>void wo(e),options:[{value:`random`,label:d(`random`)},{value:`custom`,label:d(`custom_port`)}],value:h?.sharePortMode??m().sharePortMode,width:160})})]}),h?.sharePortMode===`custom`&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`custom_port`)}),(0,w.jsx)(z,{children:d(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(G,{inputMode:`numeric`,onBlur:e=>void Co(e.currentTarget.value),onChange:e=>Wi(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:Ui??(h?.sharePort?String(h.sharePort):``)})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`link_paths`)}),(0,w.jsx)(z,{children:d(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Pe,{disabled:!h,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:d(`relative`)},{value:`absolute`,label:d(`absolute`)}],value:h?.linkPathMode??m().linkPathMode,width:160})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`open_yafm_links`)}),(0,w.jsx)(z,{children:d(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Ct.registered&&!Ct.pathMatches&&(0,w.jsx)(B,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Ct.registeredPath??`?`})}),Lt&&(0,w.jsx)(B,{children:Lt})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Wr,{$on:va,children:d(va?`active`:`off`)}),(0,w.jsx)(U,{$on:va,disabled:Mt,onClick:()=>void co(),title:d(va?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`use_as_the_default_file_manager`)}),(0,w.jsx)(z,{children:d(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Wt?.registered&&!Wt.pathMatches&&(0,w.jsx)(B,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Wt.registeredPath??`?`})}),sn&&(0,w.jsx)(B,{children:sn})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Wr,{$on:_a,children:d(_a?`active`:`off`)}),(0,w.jsx)(U,{$on:_a,disabled:!h||rn,onClick:()=>void uo(),title:d(_a?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`open_archives_with_this_app`)}),(0,w.jsx)(z,{children:d(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,w.jsx)(z,{children:d(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),S?.registered&&!S.pathMatches&&(0,w.jsx)(B,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:S.registeredPath??`?`})}),nn&&(0,w.jsx)(B,{children:nn})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Wr,{$on:ha,children:d(ha?`active`:`off`)}),(0,w.jsxs)(q,{disabled:!h||$t||ha,onClick:()=>void fo(),type:`button`,children:[(0,w.jsx)(Et,{size:13}),d(`register`)]}),e?.platform===`windows`&&(0,w.jsxs)(q,{onClick:()=>void oe(`ms-settings:defaultapps`),type:`button`,children:[(0,w.jsx)(ze,{size:13}),d(`default_apps`)]}),(0,w.jsxs)(Ur,{disabled:!h||$t||!ga,onClick:()=>void po(),type:`button`,children:[(0,w.jsx)(x,{size:13}),d(`unregister`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reopen_the_tabs_that_were_open`)}),(0,w.jsx)(z,{children:d(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,w.jsx)(U,{$on:h?.restoreTabs??m().restoreTabs,disabled:!h,onClick:()=>void $({restoreTabs:!h?.restoreTabs}),type:`button`,children:(0,w.jsx)(W,{})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`share-access`),children:[(0,w.jsx)(j,{note:`share_access_note`,title:`share_access`,onReset:()=>X({id:`share-access`,label:`share_access`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`share_access_require_approval`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`share_access_note`)})]}),(0,w.jsx)(U,{$on:h?.shareAccessEnabled??m().shareAccessEnabled,disabled:!h,onClick:()=>void $({shareAccessEnabled:!(h?.shareAccessEnabled??m().shareAccessEnabled)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(F,{children:(0,w.jsx)(L,{children:d(`share_access_approval_minutes`)})}),(0,w.jsx)(I,{children:(0,w.jsx)(Rr,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:h?.shareApprovalMinutes??m().shareApprovalMinutes})})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(F,{children:(0,w.jsx)(L,{children:d(`share_access_denial_seconds`)})}),(0,w.jsx)(I,{children:(0,w.jsx)(Rr,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:h?.shareDenialSeconds??m().shareDenialSeconds})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:(0,w.jsx)(L,{children:d(`password`)})}),(0,w.jsx)(z,{children:d(`share_access_password_note`)}),qi&&(0,w.jsx)(z,{children:d(`share_access_password_is_set`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(zr,{autoComplete:`new-password`,onChange:e=>Ki(e.target.value),placeholder:d(`password`),type:`password`,value:Gi}),(0,w.jsxs)(q,{disabled:Gi.length===0,onClick:()=>void To(),type:`button`,children:[(0,w.jsx)(Ot,{size:13}),d(`save`)]}),qi&&(0,w.jsxs)(Ur,{onClick:()=>void Eo(),type:`button`,children:[(0,w.jsx)(x,{size:13}),d(`clear`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`share_access_https`)}),(0,w.jsx)(z,{children:d(`share_access_https_note`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Wr,{$on:h?.shareHttps??m().shareHttps,children:h?.shareHttps?d(`active`):d(`off`)}),(0,w.jsx)(U,{$on:h?.shareHttps??m().shareHttps,disabled:!h,onClick:()=>void $({shareHttps:!(h?.shareHttps??m().shareHttps)}),title:h?.shareHttps?d(`share_access_https_off`):d(`share_access_https_on`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`share_access_certificate`)}),(0,w.jsx)(z,{children:Yi?`${Yi.subject} · ${d(`share_access_expires`)}: ${new Date(Yi.expiresAt).toLocaleString()}`:d(`share_access_certificate_self_signed`)}),Yi&&(0,w.jsx)(z,{children:Yi.selfSigned?d(`share_access_certificate_self_signed`):d(`share_access_certificate_imported`)}),ta&&(0,w.jsx)(B,{children:ta})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(H,{onClick:()=>void Do(),type:`button`,children:d(`share_access_import_certificate`)}),(0,w.jsx)(H,{onClick:()=>void ko(),type:`button`,children:d(`share_access_reset_certificate`)})]})]}),Zi&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`password`)}),(0,w.jsx)(z,{children:Zi})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(zr,{autoComplete:`off`,onChange:e=>ea(e.target.value),placeholder:d(`password`),type:`password`,value:$i}),(0,w.jsx)(H,{onClick:()=>void Oo(),type:`button`,children:d(`ok`)}),(0,w.jsx)(H,{onClick:()=>Qi(null),type:`button`,children:d(`cancel`)})]})]}),(0,w.jsx)(P,{children:(0,w.jsxs)(F,{children:[(0,w.jsx)(R,{children:(0,w.jsx)(L,{children:d(`devices`)})}),(0,w.jsx)(z,{children:d(`share_access_devices_note`)})]})}),(0,w.jsx)(An,{approvalMinutes:h?.shareApprovalMinutes??m().shareApprovalMinutes,denialSeconds:h?.shareDenialSeconds??m().shareDenialSeconds})]})]}),(0,w.jsxs)(M,{ref:Q(`startup`),children:[(0,w.jsx)(j,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>X({id:`startup`,label:`startup`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`start_with_the_computer`)}),(0,w.jsx)(z,{children:d(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),aa&&(0,w.jsx)(B,{children:aa}),ra&&!ra.supported&&(0,w.jsx)(B,{children:d(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Pe,{disabled:!h||sa||ra!==null&&!ra.supported,onChange:e=>void Ao(e),options:[{value:`none`,label:d(`none`)},{value:`shortcut`,label:d(`shortcut`)},{value:`task`,label:d(`scheduled_task`)}],value:ra?.mode??h?.startupMode??m().startupMode,width:170})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`start_hidden_in_the_tray`)}),(0,w.jsx)(z,{children:d(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(U,{$on:h?.startHidden??m().startHidden,disabled:!h,onClick:()=>void $({startHidden:!h?.startHidden}),type:`button`,children:(0,w.jsx)(W,{})})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`fonts`),children:[(0,w.jsx)(j,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>X({id:`fonts`,label:`fonts`})}),(0,w.jsxs)(N,{children:[bt.map(e=>(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(e.label)}),(0,w.jsx)(z,{children:d(`falls_back_to_font_until_another_family_is_chosen`,{font:d(e.fallback)})})]}),(0,w.jsx)(I,{children:(0,w.jsx)(on,{defaultLabel:d(e.fallback),disabled:!h,fonts:Vi,onChange:t=>void Po(e.id,t),sample:e.sample,value:h?.fonts?.[e.id]??null})})]},e.id)),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reset`)}),(0,w.jsx)(z,{children:d(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(q,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,w.jsx)(y,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`time`),children:[(0,w.jsx)(j,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>X({id:`time`,label:`time_format`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(Un,{children:[(0,w.jsxs)(Wn,{children:[(0,w.jsx)(L,{children:d(`format`)}),(0,w.jsx)(z,{children:d(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,w.jsx)(hi,{children:wn.map(e=>(0,w.jsx)(gi,{$active:(h?.timeFormat??m().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:d(e.label)},e.id))}),(h?.timeFormat??m().timeFormat)===`custom`&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(_i,{"aria-label":d(`pattern`),onBlur:Ka,onChange:e=>Kr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ka()):e.key===`Escape`&&Kr(null)},spellCheck:!1,value:Gr??h?.timeFormatPattern??m().timeFormatPattern}),(0,w.jsx)(z,{children:d(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,w.jsxs)(vi,{children:[(0,w.jsx)(`span`,{children:d(`preview`)}),(0,w.jsx)(`code`,{children:de(Tn,h?.timeFormat,Gr??h?.timeFormatPattern)})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`relative_times`)}),(0,w.jsx)(z,{children:d(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Wr,{$on:h?.relativeTime??m().relativeTime,children:h?.relativeTime??m().relativeTime?d(`active`):d(`off`)}),(0,w.jsx)(U,{$on:h?.relativeTime??m().relativeTime,disabled:!h,onClick:()=>void $({relativeTime:!(h?.relativeTime??m().relativeTime)}),title:d(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`switch_to_the_full_time_after`)}),(0,w.jsx)(z,{children:d(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(tn,{disabled:!(h?.relativeTime??m().relativeTime),minutes:h?.relativeTimeWindowMinutes??m().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`updates`),children:[(0,w.jsx)(j,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`current_version`)}),(0,w.jsx)(V,{children:e?`v${e.version}`:`—`})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`latest_version`)}),(0,w.jsx)(V,{children:J?`v${J.latest}`:`—`})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:J?J.available?d(`version_version_is_available`,{version:J.latest}):d(`you_are_on_the_latest_version`):d(`not_checked_yet`)}),(0,w.jsx)(z,{children:J?.available?d(`the_installer_downloads_installs_itself_and_closes_the_app`):d(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,w.jsxs)(I,{children:[J?.available&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(q,{onClick:()=>void ee(),type:`button`,children:[(0,w.jsx)(Ze,{size:13}),d(`open_release_page`)]}),ma&&(0,w.jsxs)(q,{disabled:Y!==null,onClick:()=>void Za(),type:`button`,children:[(0,w.jsx)(ft,{size:13}),d(`download_and_install`)]})]}),(0,w.jsxs)(q,{disabled:Mi||Y!==null,onClick:()=>void Xa(),type:`button`,children:[(0,w.jsx)(y,{size:13}),d(Mi?`checking`:`check_for_updates`)]}),(0,w.jsxs)(q,{onClick:()=>void o(),type:`button`,children:[(0,w.jsx)(rt,{size:13}),d(`open_log_folder`)]}),(0,w.jsxs)(q,{onClick:()=>void gt(),type:`button`,children:[(0,w.jsx)(rt,{size:13}),d(`open_crash_dumps`)]})]})]}),Pi&&(0,w.jsx)(P,{children:(0,w.jsx)(B,{children:Pi})})]})]}),(0,w.jsxs)(M,{ref:Q(`colors`),children:[(0,w.jsx)(j,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>X({id:`colors`,label:`colors`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(Un,{children:[(0,w.jsxs)(Wn,{children:[(0,w.jsx)(L,{children:d(`theme`)}),(0,w.jsx)(z,{children:d(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,w.jsx)(hi,{children:Cn.map(e=>(0,w.jsx)(gi,{$active:(h?.themeMode??m().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:d(e.label)},e.id))})]}),(0,w.jsxs)(Un,{children:[(0,w.jsxs)(Wn,{children:[(0,w.jsx)(L,{children:d(`presets`)}),(0,w.jsx)(z,{children:d(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,w.jsxs)(Gn,{children:[nt.map(e=>(0,w.jsxs)(Kn,{$on:qa.toLowerCase()===e.accent&&Ja.toLowerCase()===e.secondary,onClick:()=>Ya(e.accent,e.secondary),title:`${d(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(qn,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(Jn,{}),(0,w.jsx)(Yn,{}),(0,w.jsx)(Xn,{style:{background:e.accent}}),(0,w.jsx)(Zn,{style:{background:e.secondary}}),(0,w.jsx)(Qn,{})]}),(0,w.jsx)($n,{children:d(e.name)})]},e.name)),pa.map((e,t)=>(0,w.jsxs)(er,{children:[(0,w.jsxs)(Kn,{$on:qa.toLowerCase()===e.accent.toLowerCase()&&Ja.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>Ya(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,w.jsxs)(qn,{$accent:e.accent,$secondary:e.secondary,children:[(0,w.jsx)(Jn,{}),(0,w.jsx)(Yn,{}),(0,w.jsx)(Xn,{style:{background:e.accent}}),(0,w.jsx)(Zn,{style:{background:e.secondary}}),(0,w.jsx)(Qn,{})]}),(0,w.jsx)($n,{children:e.name})]}),(0,w.jsx)(tr,{onClick:()=>void no(t),title:d(`remove_preset`),type:`button`,children:(0,w.jsx)(x,{size:9})})]},`${e.name}-${t}`)),K?(0,w.jsxs)(rr,{children:[(0,w.jsxs)(qn,{$accent:K.accent,$secondary:K.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,w.jsx)(Jn,{}),(0,w.jsx)(Yn,{}),(0,w.jsx)(Xn,{style:{background:K.accent}}),(0,w.jsx)(Zn,{style:{background:K.secondary}}),(0,w.jsx)(Qn,{})]}),(0,w.jsx)(ir,{autoFocus:!0,maxLength:24,onChange:e=>ii({...K,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),to()):e.key===`Escape`&&(e.preventDefault(),ii(null))},placeholder:d(`preset_name`),spellCheck:!1,value:K.name}),(0,w.jsxs)(H,{onClick:()=>void to(),type:`button`,children:[(0,w.jsx)(Ot,{size:13}),d(`save`)]}),(0,w.jsxs)(H,{onClick:()=>ii(null),type:`button`,children:[(0,w.jsx)(x,{size:13}),d(`cancel`)]})]}):(0,w.jsxs)(nr,{disabled:!h,onClick:()=>ii({name:``,accent:qa,secondary:Ja}),title:d(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,w.jsx)(_,{size:12}),d(`add_preset`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`accent_color`)}),(0,w.jsx)(z,{children:d(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Nt,{ariaLabel:d(`accent_color`),disabled:!h,variant:`well`,value:qa,onChange:e=>void $({accentColor:e})}),(0,w.jsx)(Hr,{children:qa.toUpperCase()})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`secondary_color`)}),(0,w.jsx)(z,{children:d(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Nt,{ariaLabel:d(`secondary_color`),disabled:!h,variant:`well`,value:Ja,onChange:e=>void $({secondaryColor:e})}),(0,w.jsx)(Hr,{children:Ja.toUpperCase()})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reset_colors`)}),(0,w.jsx)(z,{children:d(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(H,{disabled:!h,onClick:()=>{Ke(qa),Ke(Ja),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,w.jsx)(y,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`background`),children:[(0,w.jsx)(j,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>X({id:`background`,label:`background`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(Un,{children:[(0,w.jsxs)(Wn,{children:[(0,w.jsx)(L,{children:d(`wallpaper`)}),(0,w.jsx)(z,{children:d(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,w.jsx)(ni,{children:(0,w.jsx)(ri,{$active:!h?.backgroundSource,onClick:()=>Aa(null),title:d(`none`),type:`button`,children:(0,w.jsx)(si,{children:d(`none`)})})}),(0,w.jsxs)($r,{children:[st.map(e=>(0,w.jsxs)(ei,{children:[(0,w.jsx)(ti,{children:d(e.name)}),(0,w.jsx)(ni,{children:e.variants.map(t=>(0,w.jsx)(ri,{$active:h?.backgroundSource===t.id,onClick:()=>Aa(t.id),title:`${d(e.name)} · ${d(t.preset)}`,type:`button`,children:(0,w.jsx)(`img`,{alt:``,src:Ve===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,w.jsxs)(ei,{children:[(0,w.jsx)(ti,{children:d(`motion`)}),(0,w.jsx)(ni,{children:Bt.map(e=>(0,w.jsxs)(ri,{$active:h?.backgroundSource===e.id,onClick:()=>Aa(e.id),title:d(e.name),type:`button`,children:[(0,w.jsx)(`img`,{alt:``,src:e.poster}),(0,w.jsx)(ai,{children:(0,w.jsx)(ot,{size:11})})]},e.id))})]}),(0,w.jsxs)(ei,{children:[(0,w.jsx)(ti,{children:d(`custom`)}),(0,w.jsxs)(ni,{children:[(h?.backgroundCustom??[]).map(e=>(0,w.jsx)(Fn,{active:h?.backgroundSource===`file:${e}`||h?.backgroundSource===`url:${e}`||h?.backgroundSource===e,onRemove:()=>Fa(e),onSelect:()=>Aa(ue(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,w.jsxs)(oi,{onClick:()=>void Na([`.png`,`.jpg`,`.jpeg`,`.webp`,`.gif`,`.bmp`,`.svg`]),type:`button`,children:[(0,w.jsx)(_,{size:12}),d(`image_2`)]}),(0,w.jsxs)(oi,{onClick:()=>void Na([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,w.jsx)(_,{size:12}),d(`video`)]})]})]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`image_or_video_url`)}),(0,w.jsx)(z,{children:d(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(G,{onChange:e=>ua(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Pa()},placeholder:`https://…`,value:la}),(0,w.jsxs)(H,{disabled:!ue(la),onClick:()=>void Pa(),type:`button`,children:[(0,w.jsx)(_,{size:13}),d(`add`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`blur`)}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Qr,{max:40,min:0,onChange:e=>ja({backgroundBlur:Number(e.target.value)}),type:`range`,value:h?.backgroundBlur??m().backgroundBlur}),(0,w.jsxs)(V,{children:[h?.backgroundBlur??m().backgroundBlur,`px`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`saturation`)}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Qr,{max:200,min:0,onChange:e=>ja({backgroundSaturation:Number(e.target.value)}),type:`range`,value:h?.backgroundSaturation??m().backgroundSaturation}),(0,w.jsxs)(V,{children:[h?.backgroundSaturation??m().backgroundSaturation,`%`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`brightness`)}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Qr,{max:150,min:40,onChange:e=>ja({backgroundBrightness:Number(e.target.value)}),type:`range`,value:h?.backgroundBrightness??m().backgroundBrightness}),(0,w.jsxs)(V,{children:[h?.backgroundBrightness??m().backgroundBrightness,`%`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reset_the_look`)}),(0,w.jsx)(z,{children:d(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(H,{disabled:!h||h.backgroundBlur===0&&h.backgroundSaturation===100&&h.backgroundBrightness===100&&!Da(h.backgroundSource),onClick:Ma,type:`button`,children:[(0,w.jsx)(y,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`safety`),children:[(0,w.jsx)(j,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>X({id:`safety`,label:`safety`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(Un,{children:[(0,w.jsxs)(Wn,{children:[(0,w.jsx)(L,{children:d(`protected_folders`)}),(0,w.jsx)(z,{children:d(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,w.jsx)(ci,{children:(h?.protectedPaths??[]).map(e=>(0,w.jsxs)(li,{children:[(0,w.jsx)(ui,{"aria-label":d(`protected_path`),onBlur:Ra,onChange:t=>jr({from:e,value:t.target.value}),onFocus:()=>jr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ra()):e.key===`Escape`&&jr(null)},spellCheck:!1,value:Ar?.from===e?Ar.value:e}),(0,w.jsx)(di,{onClick:()=>za(e),title:d(`remove`),type:`button`,children:(0,w.jsx)(x,{size:10})})]},e))}),(0,w.jsxs)(pi,{children:[(0,w.jsx)(mi,{"aria-label":d(`new_protected_rule`),onChange:e=>Fr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),La())},placeholder:`*.log`,spellCheck:!1,value:Pr}),(0,w.jsxs)(H,{onClick:La,type:`button`,children:[(0,w.jsx)(_,{size:13}),d(`add_the_rule`)]})]}),(0,w.jsxs)(fi,{children:[(0,w.jsxs)(H,{onClick:()=>void Ba(),type:`button`,children:[(0,w.jsx)(y,{size:13}),d(`restore_defaults`)]}),(0,w.jsxs)(H,{onClick:()=>void Ia(),type:`button`,children:[(0,w.jsx)(rt,{size:13}),d(`add_folder_2`)]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`confirmation_delay`)}),(0,w.jsx)(z,{children:d(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Qr,{max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:h?.deleteDelaySeconds??m().deleteDelaySeconds}),(0,w.jsxs)(V,{children:[h?.deleteDelaySeconds??m().deleteDelaySeconds,`s`]})]})]})]})]}),(0,w.jsxs)(M,{ref:Q(`tags`),children:[(0,w.jsx)(j,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(Nt,{ariaLabel:d(`color_of_the_new_tag`),value:Vn,onChange:kr}),(0,w.jsx)(G,{onChange:e=>Bn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ro())},placeholder:d(`new_tag`),spellCheck:!1,value:Ln})]}),(0,w.jsx)(z,{children:d(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(H,{disabled:O||Ln.trim().length===0,onClick:()=>void ro(),type:`button`,children:[(0,w.jsx)(_,{size:13}),d(`add`)]})})]}),Dn&&(0,w.jsx)(P,{children:(0,w.jsx)(B,{children:Dn})}),mn.length===0&&(0,w.jsx)(P,{children:(0,w.jsx)(z,{children:d(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),mn.map(e=>(0,w.jsx)(P,{children:gn?.name===e.name?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(Nt,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:O,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void io(e.name,t)}),(0,w.jsx)(Vr,{autoFocus:!0,disabled:O,onChange:t=>_n({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),oo()):e.key===`Escape`&&(e.preventDefault(),_n(null))},value:gn.value})]}),(0,w.jsx)(z,{children:d(`press_enter_to_save_escape_to_cancel`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsxs)(H,{disabled:O,onClick:()=>void oo(),type:`button`,children:[(0,w.jsx)(Ot,{size:13}),d(`save`)]}),(0,w.jsxs)(H,{disabled:O,onClick:()=>_n(null),type:`button`,children:[(0,w.jsx)(x,{size:13}),d(`cancel`)]})]})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(Nt,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:O,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void io(e.name,t)}),(0,w.jsx)(L,{children:e.name})]}),(0,w.jsx)(z,{children:_e(d,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsxs)(H,{disabled:O,onClick:()=>_n({name:e.name,value:e.name}),type:`button`,children:[(0,w.jsx)(Gt,{size:13}),d(`edit`)]}),(0,w.jsxs)(Ur,{disabled:O,onClick:()=>void ao(e.name),type:`button`,children:[(0,w.jsx)(at,{size:13}),d(`remove`)]})]})]})},e.name))]})]}),(0,w.jsxs)(M,{ref:Q(`files-view`),children:[(0,w.jsx)(j,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>X({id:`files-view`,label:`files_view`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`default_view`)}),(0,w.jsx)(z,{children:d(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(Xr,{children:[(0,w.jsx)(Zr,{$on:Z.mode===`list`,onClick:()=>void $({defaultView:{...Z,mode:`list`}}),type:`button`,children:d(`list`)}),(0,w.jsx)(Zr,{$on:Z.mode===`grid`,onClick:()=>void $({defaultView:{...Z,mode:`grid`}}),type:`button`,children:d(`grid`)})]})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`list_icon_size`)}),(0,w.jsx)(z,{children:d(`the_icon_in_the_list_rows`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Qr,{max:48,min:16,onChange:e=>void $({defaultView:{...Z,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:Z.iconSize}),(0,w.jsxs)(V,{children:[Z.iconSize,`px`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`grid_size`)}),(0,w.jsx)(z,{children:d(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Qr,{max:260,min:100,onChange:e=>void $({defaultView:{...Z,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:Z.gridSize}),(0,w.jsxs)(V,{children:[Z.gridSize,`px`]})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`selection_checkboxes`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,w.jsx)(U,{$on:h?.showCheckboxes??m().showCheckboxes,disabled:!h,onClick:()=>void $({showCheckboxes:!(h?.showCheckboxes??m().showCheckboxes)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`open_with_a_single_click`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,w.jsx)(U,{$on:h?.openOnSingleClick??m().openOnSingleClick,disabled:!h,onClick:()=>void $({openOnSingleClick:!(h?.openOnSingleClick??m().openOnSingleClick)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`open_the_file_tray_while_dragging`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,w.jsx)(U,{$on:h?.trayAutoShow??m().trayAutoShow,disabled:!h,onClick:()=>void $({trayAutoShow:!(h?.trayAutoShow??m().trayAutoShow)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`confirm_before_deleting`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,w.jsx)(U,{$on:h?.confirmDelete??m().confirmDelete,disabled:!h,onClick:()=>void $({confirmDelete:!(h?.confirmDelete??m().confirmDelete)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`automatic_rename_suffix`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Pe,{disabled:!h,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:h?.conflictNameStyle??m().conflictNameStyle,width:160})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`default_conflict_handling`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Pe,{disabled:!h,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:d(`no_action_selected`)},{value:`overwrite`,label:d(`overwrite`)},{value:`rename`,label:d(`rename`)},{value:`skip`,label:d(`skip`)}],value:h?.conflictDefaultAction??m().conflictDefaultAction,width:160})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`remember_the_last_conflict_choice`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(U,{$on:h?.conflictRememberChoice??m().conflictRememberChoice,disabled:!h,onClick:()=>void $({conflictRememberChoice:!(h?.conflictRememberChoice??m().conflictRememberChoice)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`play_audio_in_video_previews`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,w.jsx)(U,{$on:h?.previewVideoAudio??m().previewVideoAudio,disabled:!h,onClick:()=>void $({previewVideoAudio:!(h?.previewVideoAudio??m().previewVideoAudio)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`autoplay_video_previews`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,w.jsx)(U,{$on:h?.previewVideoAutoplay??m().previewVideoAutoplay,disabled:!h,onClick:()=>void $({previewVideoAutoplay:!(h?.previewVideoAutoplay??m().previewVideoAutoplay)}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`preview_panel_under_the_list`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,w.jsx)(U,{$on:Z.showImages??!0,onClick:()=>void $({defaultView:{...Z,showImages:!(Z.showImages??!0)}}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsx)(P,{children:(0,w.jsxs)(F,{children:[(0,w.jsxs)(R,{children:[(0,w.jsx)(L,{children:d(`columns`)}),(0,w.jsx)(b,{})]}),(0,w.jsx)(z,{children:d(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,w.jsx)(P,{children:(0,w.jsxs)(yi,{children:[Re.map(e=>(0,w.jsxs)(bi,{children:[(0,w.jsx)(`input`,{checked:(Z.columns??[]).includes(e.id),onChange:()=>void so(e.id),type:`checkbox`}),(0,w.jsx)(`span`,{children:d(e.label)})]},e.id)),(0,w.jsxs)(bi,{children:[(0,w.jsx)(`input`,{checked:(Z.columns??[]).includes(`linkTarget`),onChange:()=>void so(`linkTarget`),type:`checkbox`}),(0,w.jsx)(`span`,{children:d(`link_target_after_the_name`)})]})]})})]}),(0,w.jsxs)(ki,{children:[d(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,w.jsx)(b,{}),` `,d(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,w.jsxs)(M,{ref:Q(`shortcuts`),children:[(0,w.jsx)(j,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>X({id:`shortcuts`,label:`shortcuts`})}),(0,w.jsxs)(N,{children:[xn.map(({id:e,label:t,note:n})=>{let r=go(e),i=D?.action===e,a=vo(e);return(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(t)}),(0,w.jsx)(z,{children:d(n)}),a.length>0&&(0,w.jsx)(Di,{children:d(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(xi,{children:[r.map((t,n)=>(0,w.jsxs)(Si,{$conflict:(_o.get(t)?.length??0)>1,$listening:i&&D.index===n,children:[(0,w.jsx)(Ci,{onClick:()=>ln({action:e,index:n}),title:d(`click_to_record_this_shortcut_again`),type:`button`,children:i&&D.index===n?un.length>0?`${kt(un)} + …`:d(`press_a_key`):kt(t)}),(0,w.jsx)(wi,{onClick:()=>bo(e,n),title:d(`remove`),type:`button`,children:(0,w.jsx)(x,{size:9})})]},t+`-`+n)),r.length===0&&(0,w.jsx)(Ti,{children:d(`none`)}),(0,w.jsx)(Ei,{$listening:i&&D.index<0,onClick:()=>ln({action:e,index:-1}),title:d(`add`),type:`button`,children:i&&D.index<0?un.length>0?`${kt(un)} + …`:d(`press_a_key`):(0,w.jsx)(_,{size:11})})]})})]},e)}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`reset`)}),(0,w.jsx)(z,{children:d(`back_to_the_default_combination_for_every_action`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(q,{onClick:()=>void $({shortcuts:zt(ut()),globalHotkey:null}),type:`button`,children:[(0,w.jsx)(y,{size:13}),d(`reset`)]})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`memory`),children:[(0,w.jsx)(j,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(Tr,{children:[(0,w.jsxs)(Er,{children:[(0,w.jsx)(L,{children:d(`process_memory`)}),(0,w.jsx)(V,{children:v?`${f(v.private)} · ${dr(v.private,v.available)}`:`—`})]}),(0,w.jsx)(Dr,{children:(0,w.jsx)(Or,{$ratio:v?v.private/Math.max(v.available,1):0,$tone:ce(v?v.private/Math.max(v.available,1):0)})}),(0,w.jsx)(z,{children:v?d(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:f(v.available),resident:f(v.workingSet)}):d(`reading_the_current_usage`)})]}),(0,w.jsxs)(Tr,{children:[(0,w.jsxs)(Er,{children:[(0,w.jsx)(L,{children:d(`managed_heap`)}),(0,w.jsx)(V,{children:v?`${f(v.managed)} · ${dr(v.managed,v.private)}`:`—`})]}),(0,w.jsx)(Dr,{children:(0,w.jsx)(Or,{$ratio:v?v.managed/Math.max(v.private,1):0,$tone:`var(--accent-secondary)`})}),(0,w.jsx)(z,{children:d(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,w.jsxs)(Tr,{children:[(0,w.jsxs)(Er,{children:[(0,w.jsx)(L,{children:d(`native_and_runtime`)}),(0,w.jsx)(V,{children:v?`${f(Math.max(0,v.private-v.managed))} · ${dr(Math.max(0,v.private-v.managed),v.private)}`:`—`})]}),(0,w.jsx)(Dr,{children:(0,w.jsx)(Or,{$ratio:v?Math.max(0,v.private-v.managed)/Math.max(v.private,1):0,$tone:`var(--accent-primary)`})}),(0,w.jsx)(z,{children:d(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`free_memory`)}),(0,w.jsx)(z,{children:d(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(q,{onClick:()=>void dt().then(ht),type:`button`,children:[(0,w.jsx)(Ye,{size:13}),d(`trim_now`)]})})]}),ma&&(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`release_webview_memory`)}),(0,w.jsx)(z,{children:d(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(q,{disabled:_t,onClick:()=>{yt(!0),ct().finally(()=>yt(!1))},type:`button`,children:[(0,w.jsx)(Ye,{size:13}),d(`release_now`)]})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`automatic_trim`)}),(0,w.jsx)(z,{children:d(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(U,{$on:h?.memoryAutoTrim??m().memoryAutoTrim,disabled:!h,onClick:()=>void $({memoryAutoTrim:!(h?.memoryAutoTrim??m().memoryAutoTrim)}),type:`button`,children:(0,w.jsx)(W,{})})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`heap_threshold_mb`)}),(0,w.jsx)(z,{children:d(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Rr,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:h?.memoryTrimThresholdMb??m().memoryTrimThresholdMb})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`check_every_seconds`)}),(0,w.jsx)(z,{children:d(`seconds_between_background_memory_checks`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Rr,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:h?.memoryTrimIntervalSeconds??m().memoryTrimIntervalSeconds})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`trim_when_hidden_to_the_tray`)}),(0,w.jsx)(z,{children:d(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(U,{$on:h?.memoryTrimOnTray??m().memoryTrimOnTray,disabled:!h,onClick:()=>void $({memoryTrimOnTray:!(h?.memoryTrimOnTray??m().memoryTrimOnTray)}),type:`button`,children:(0,w.jsx)(W,{})})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`overview`),children:[(0,w.jsx)(j,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>X({id:`overview`,label:`overview`})}),(0,w.jsx)(N,{children:(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`recent_items`)}),(0,w.jsx)(z,{children:d(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(G,{max:50,min:0,onChange:e=>void xo(Number(e.target.value)),type:`number`,value:h?.recentLimit??m().recentLimit})})]})})]}),(0,w.jsxs)(M,{ref:Q(`gallery`),children:[(0,w.jsx)(j,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>X({id:`gallery`,label:`gallery`})}),(0,w.jsxs)(N,{children:[(h?.galleryRoots??[]).map(e=>(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:ge(e)}),(0,w.jsx)(z,{children:e})]}),(0,w.jsx)(I,{children:(0,w.jsx)(Oi,{onClick:()=>void jo((h?.galleryRoots??[]).filter(t=>t!==e)),title:d(`stop_scanning_this_folder`),type:`button`,children:(0,w.jsx)(x,{size:12})})})]},e)),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`scan_folders`)}),(0,w.jsx)(z,{children:(h?.galleryRoots??[]).length===0?d(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):d(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,w.jsx)(I,{children:(0,w.jsxs)(q,{onClick:()=>void Mo(),type:`button`,children:[(0,w.jsx)(rt,{size:13}),d(`choose_folder`)]})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`icons`),children:[(0,w.jsx)(j,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>X({id:`icons`,label:`icons`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`use_system_file_icons`)}),(0,w.jsx)(z,{children:d(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,w.jsx)(U,{$on:h?.systemIcons??m().systemIcons,disabled:!h,onClick:()=>void $({systemIcons:!h?.systemIcons}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`use_custom_folder_icons`)}),(0,w.jsx)(z,{children:d(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,w.jsx)(U,{$on:h?.customFolderIcons??m().customFolderIcons,disabled:!h,onClick:()=>void $({customFolderIcons:!h?.customFolderIcons}),type:`button`,children:(0,w.jsx)(W,{})})]})]})]}),(0,w.jsxs)(M,{ref:Q(`extension-icons`),children:[(0,w.jsx)(j,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>X({id:`extension-icons`,label:`icons_by_extension`})}),(0,w.jsxs)(N,{children:[Object.entries(h?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:e}),(0,w.jsx)(z,{children:Nn(d,t)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Pn,{source:t}),(0,w.jsx)(Oi,{onClick:()=>void mo(e,null),title:d(`remove_this_rule`),type:`button`,children:(0,w.jsx)(x,{size:12})})]})]},e)),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`add_a_rule`)}),(0,w.jsx)(z,{children:d(`extension_and_the_icon_to_draw_for_it`)})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(G,{onChange:e=>Ge(e.target.value),placeholder:`.psd`,spellCheck:!1,value:We}),(0,w.jsxs)(Yr,{children:[(0,w.jsx)(Oi,{onClick:()=>tt(e=>!e),title:d(`choose_the_icon`),type:`button`,children:(0,w.jsx)(Pn,{source:qe})}),et&&(0,w.jsx)(At,{allowDefault:!1,onClose:()=>tt(!1),onPick:e=>{$e(e??`file`),tt(!1)},value:qe})]}),(0,w.jsx)(Oi,{onClick:()=>void No(),title:d(`add_the_rule`),type:`button`,children:(0,w.jsx)(_,{size:13})})]})]})]})]}),(0,w.jsxs)(M,{ref:Q(`folder-index`),children:[(0,w.jsx)(j,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>X({id:`folder-index`,label:`folder_index`})}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,w.jsx)(z,{children:d(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,w.jsx)(U,{$on:h?.writeDirectoryIndex??m().writeDirectoryIndex,disabled:!h,onClick:()=>void $({writeDirectoryIndex:!h?.writeDirectoryIndex}),type:`button`,children:(0,w.jsx)(W,{})})]}),(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`folder_size_lifetime`)}),(0,w.jsx)(z,{children:d(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,w.jsx)(I,{children:(0,w.jsx)(G,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:h?.directoryIndexSizeDays??m().directoryIndexSizeDays})})]}),(0,w.jsxs)(Un,{children:[(0,w.jsxs)(Wn,{children:[(0,w.jsx)(L,{children:d(`directory_index_blacklist`)}),(0,w.jsx)(z,{children:d(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,w.jsx)(ci,{children:(h?.directoryIndexBlacklist??[]).map(e=>(0,w.jsxs)(li,{children:[(0,w.jsx)(ui,{"aria-label":d(`directory_index_blacklist_rule`),onBlur:Va,onChange:t=>Nr({from:e,value:t.target.value}),onFocus:()=>Nr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Va()):e.key===`Escape`&&Nr(null)},spellCheck:!1,value:Mr?.from===e?Mr.value:e}),(0,w.jsx)(di,{onClick:()=>Wa(e),title:d(`remove`),type:`button`,children:(0,w.jsx)(x,{size:10})})]},e))}),(0,w.jsxs)(pi,{children:[(0,w.jsx)(mi,{"aria-label":d(`directory_index_blacklist_rule`),onChange:e=>Lr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Ha())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Ir}),(0,w.jsxs)(H,{onClick:Ha,type:`button`,children:[(0,w.jsx)(_,{size:13}),d(`add_the_rule`)]})]}),(0,w.jsxs)(fi,{children:[(0,w.jsxs)(H,{onClick:Ga,type:`button`,children:[(0,w.jsx)(y,{size:13}),d(`restore_defaults`)]}),(0,w.jsxs)(H,{onClick:()=>void Ua(),type:`button`,children:[(0,w.jsx)(rt,{size:13}),d(`add_folder_2`)]})]})]})]}),!(h?.writeDirectoryIndex??m().writeDirectoryIndex)&&(0,w.jsx)(Ai,{children:Mn(d,e?.platform)})]}),(0,w.jsxs)(M,{ref:Q(`files`),children:[(0,w.jsx)(j,{note:`what_the_listings_include`,title:`files`}),(0,w.jsxs)(N,{children:[(0,w.jsxs)(P,{children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(L,{children:d(`show_hidden_files`)}),(0,w.jsxs)(z,{children:[d(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),p?.overridden&&(0,w.jsx)(Br,{disabled:Fe,onClick:()=>void lo(null),type:`button`,children:d(`follow_system`)})]})]}),(0,w.jsxs)(I,{children:[(0,w.jsx)(Wr,{$on:p?.showHidden??!1,children:p?.overridden?jn(d,p.showHidden):d(`follow_system`)}),(0,w.jsx)(U,{$on:p?.showHidden??!1,disabled:!p||Fe,onClick:()=>void lo(!(p?.showHidden??!1)),title:d(`show_hidden_files`),type:`button`,children:(0,w.jsx)(W,{})})]})]}),(0,w.jsxs)(P,{children:[(0,w.jsx)(L,{children:d(`protected_operating_system_files`)}),(0,w.jsx)(V,{children:jn(d,p?.showSystem)})]})]}),(0,w.jsx)(ki,{children:d(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,w.jsxs)(ar,{onClick:()=>pn(!0),type:`button`,children:[(0,w.jsx)(Ze,{size:13}),d(`open_source_attribution`)]})]}),(0,w.jsxs)(or,{"aria-label":d(`settings_sections`),onWheel:Ta,ref:ya,children:[(0,w.jsx)(sr,{children:d(`sections`)}),(0,w.jsx)(cr,{children:k.map(({id:e,label:t})=>(0,w.jsxs)(lr,{$active:zi===e,"data-section":e,onClick:()=>Ca(e),type:`button`,children:[(0,w.jsx)(Hn,{children:On[t]}),(0,w.jsx)(`span`,{children:d(t)})]},e))}),(0,w.jsx)(ur,{children:d(`changes_are_saved_as_you_make_them`)})]}),fn&&(0,w.jsx)(C.Suspense,{fallback:null,children:(0,w.jsx)(vn,{onClose:()=>pn(!1)})}),Li&&(0,w.jsx)(Me,{confirmLabel:d(`restore_defaults`),message:d(`restore_section_to_its_defaults`,{section:d(Li.label)}),onCancel:()=>X(null),onConfirm:()=>{let e=Li;X(null),Ea(e.id)},open:!0,title:d(`restore_defaults`)}),Y&&(0,qt.createPortal)((0,w.jsx)(mr,{children:(0,w.jsxs)(hr,{"aria-modal":`true`,role:`dialog`,children:[(0,w.jsxs)(gr,{children:[(0,w.jsx)(`h2`,{children:d(`software_update`)}),(0,w.jsx)(`p`,{children:J?.latest?d(`version_version`,{version:J.latest}):d(`preparing_the_update`)})]}),(0,w.jsx)(_r,{children:d(`changelog`)}),Y.changelog?(0,w.jsx)(vr,{onClick:br,children:(0,w.jsx)(c,{source:Y.changelog})}):(0,w.jsx)(yr,{children:Y.phase===`changelog`?d(`loading_the_changelog`):d(`the_changelog_could_not_be_loaded`)}),(0,w.jsxs)(xr,{children:[(0,w.jsx)(`span`,{children:fr(Y,d)}),(0,w.jsx)(`span`,{children:pr(Y)})]}),(0,w.jsx)(Sr,{children:(0,w.jsx)(Cr,{$percent:Math.max(0,Math.min(100,Y.percent))})}),Y.error&&(0,w.jsx)(B,{children:Y.error}),(0,w.jsxs)(wr,{children:[(Y.phase===`changelog`||Y.phase===`downloading`)&&(0,w.jsxs)(q,{onClick:()=>void $a(),type:`button`,children:[(0,w.jsx)(x,{size:13}),d(`cancel`)]}),Y.phase===`ready`&&(0,w.jsxs)(q,{onClick:()=>void eo(),type:`button`,children:[(0,w.jsx)(Ue,{size:13}),d(`install_update`)]}),Y.phase===`installing`&&(0,w.jsxs)(q,{disabled:!0,type:`button`,children:[(0,w.jsx)(y,{size:13}),d(`installing`)]}),(Y.phase===`ready`||Y.phase===`error`||Y.phase===`cancelled`||Y.phase===`installing`)&&(0,w.jsxs)(q,{onClick:()=>Ii(null),type:`button`,children:[(0,w.jsx)(x,{size:13}),d(`close`)]})]})]})}),document.body)]})}function An({approvalMinutes:e,denialSeconds:t}){let r=i(),[a,o]=(0,C.useState)([]),[s,c]=(0,C.useState)(!1),[l,u]=(0,C.useState)(()=>Date.now());(0,C.useEffect)(()=>{let e=window.setInterval(()=>u(Date.now()),1e3);return()=>window.clearInterval(e)},[]),(0,C.useEffect)(()=>{let e=()=>void We().then(o,()=>o([]));if(e(),n.available)return n.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,C.useEffect)(()=>{a.some(e=>e.expiresAt>0&&e.expiresAt<=l)&&We().then(o,()=>void 0)},[l,a]);let d=e=>{let t=Math.max(0,Math.ceil((e-l)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},ee=async(e,t,n)=>{c(!0);try{o(await v(e,t,n))}finally{c(!1)}},te=async()=>{if(window.confirm(r(`share_access_clear_devices_confirm`))){c(!0);try{o(await Ct())}finally{c(!1)}}},ne=async e=>{c(!0);try{o(await Wt(e))}finally{c(!1)}},re=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_allowed`)} · ${r(`share_access_expired`)}`:r(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_denied`)} · ${r(`share_access_expired`)}`:r(`share_access_denied`),ie=a.filter(e=>e.state===`allowed`||e.state===`denied`),ae=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,w.jsxs)(kr,{children:[ie.length>0&&(0,w.jsxs)(jr,{children:[(0,w.jsxs)(Lr,{children:[r(`devices`),` · `,ie.length]}),(0,w.jsx)(Pr,{disabled:s,onClick:()=>void te(),title:r(`share_access_clear_devices`),type:`button`,children:(0,w.jsx)(at,{size:13})})]}),ie.length===0&&(0,w.jsx)(Ar,{children:r(`share_access_no_devices`)}),ie.map(n=>(0,w.jsxs)(Mr,{children:[(0,w.jsxs)(Fr,{children:[(0,w.jsx)(Ir,{children:n.name||n.address||n.id}),(0,w.jsxs)(Lr,{children:[n.address,n.address?` · `:``,r(`share_access_last_seen`),`: `,new Date(n.lastSeen).toLocaleString()]}),(0,w.jsxs)(Lr,{title:ae(n),children:[re(n),` · `,n.expiresAt===0?r(`share_access_forever`):r(`share_access_expires_in`,{time:d(n.expiresAt)})]})]}),(0,w.jsxs)(Nr,{children:[(0,w.jsx)(Pe,{disabled:s,onChange:e=>{let[t,r]=e.split(`:`);ee(n.id,t,r===`forever`)},options:[{value:`allowed:timed`,label:r(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:r(`share_access_allow_forever`)},{value:`denied:timed`,label:r(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:r(`share_access_block_forever`)}],value:n.state===`allowed`?n.expiresAt===0?`allowed:forever`:`allowed:timed`:n.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,w.jsx)(Pr,{disabled:s,onClick:()=>void ne(n.id),title:r(`remove`),type:`button`,children:(0,w.jsx)(at,{size:13})})]})]},n.id))]})}function jn(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function Mn(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function Nn(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function Pn({source:e}){let t=p(e.startsWith(`file:`)?e.slice(5):null);return(0,w.jsx)(J,{children:t?(0,w.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,w.jsx)(Lt,{name:e,size:16})})}function Fn({path:e,active:t,onSelect:n,onRemove:r}){let a=i(),o=ue(e),s=De(o?null:e),c=o?e:s,l=ht(e.split(/[?#]/)[0]);return(0,w.jsxs)(K,{children:[(0,w.jsxs)(ri,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,w.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,w.jsx)(`img`,{alt:``,src:c})),l&&(0,w.jsx)(ai,{children:(0,w.jsx)(ot,{size:11})})]}),(0,w.jsx)(ii,{onClick:r,title:a(`remove`),type:`button`,children:(0,w.jsx)(x,{size:9})})]})}function In({value:e,options:t,onChange:n,disabled:r}){let a=i(),[o,s]=(0,C.useState)(null),c=(0,C.useRef)(null);return(0,C.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(Gr,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,w.jsx)(`span`,{children:Ln(a,e)}),(0,w.jsx)(Kr,{children:(0,w.jsx)(yt,{size:11})})]}),o&&(0,qt.createPortal)((0,w.jsx)(qr,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,w.jsxs)(Jr,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),s(null)},role:`option`,type:`button`,children:[(0,w.jsx)(`span`,{children:Ln(a,t)}),t===e&&(0,w.jsx)(Ot,{size:11})]},t))}),document.body)]})}function Ln(e,t){return t===En?e(`system_default`):Dn[t]??t}function j({title:e,note:t,global:n=!1,onReset:r}){let a=i();return(0,w.jsxs)(Bn,{children:[(0,w.jsxs)(`h2`,{children:[(0,w.jsx)(Hn,{children:On[e]}),a(e),n&&(0,w.jsx)(b,{})]}),(0,w.jsx)(`p`,{children:a(t)}),r&&(0,w.jsx)(Vn,{"aria-label":a(`restore_defaults`),onClick:r,title:a(`restore_defaults`),type:`button`,children:(0,w.jsx)(y,{size:12})})]})}var Rn=e.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,zn=e.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
    scrollbar-gutter: stable;
`,M=e.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,Bn=e.header`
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
`,Vn=e.button`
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
`,Hn=e.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,N=e.div`
    display: flex;
    flex-direction: column;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,Un=e.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,Wn=e.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,Gn=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,Kn=e.button`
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
`,qn=e.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,Jn=e.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,Yn=e.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,Xn=e.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,Zn=e.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,Qn=e.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,$n=e.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,er=e.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,tr=e.button`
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
`,nr=e.button`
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
`,rr=e.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,ir=e.input`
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
`,ar=e.button`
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
`,or=e.nav`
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
`,sr=e.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-muted);
`,cr=e.div`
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
`,lr=e.button`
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
`,ur=e.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function dr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function fr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function pr(e){return e.total>0?`${f(e.downloaded)} / ${f(e.total)}`:e.downloaded>0?f(e.downloaded):``}var mr=e.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,hr=e.div`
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
`,gr=e.div`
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
`,_r=e.span`
    margin-top: 4px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
`,vr=e.div`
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
`,yr=e.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function br(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),oe(t.href))}var xr=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Sr=e.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Cr=e.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,wr=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Tr=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Er=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Dr=e.div`
    height: 6px;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.18);
    overflow: hidden;
`,Or=e.div`
    /* A usage this small still has to be visible, so the fill never disappears completely. */
    width: max(${({$ratio:e})=>Math.min(Math.max(e,0),1)*100}%, 2px);
    height: 100%;
    border-radius: 3px;
    background: ${({$tone:e})=>e};
    transition: width 220ms ease;
`,kr=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Ar=e.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,jr=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,Mr=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Nr=e.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,Pr=e.button`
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
`,Fr=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Ir=e.span`
    color: var(--text-primary);
    font-size: 12px;
`,Lr=e.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,Rr=e.input`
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
`,zr=e.input`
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
`,P=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,F=e.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,I=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,L=e.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,R=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,z=e.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,B=e.span`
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
`,V=e.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,Br=e.button`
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
`,Vr=e.input`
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
`,H=e.button`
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
`,Hr=e.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,Ur=e.button`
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
`,Wr=e.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,U=e.button`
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
`,W=e.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,G=e.input`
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
`,Gr=e.button`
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
`,Kr=e.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,qr=e.div`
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
`,Jr=e.button`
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
`,Yr=e.span`
    position: relative;
    display: inline-flex;
`,Xr=e.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Zr=e.button`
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
`,Qr=e.input`
    width: 150px;
    accent-color: var(--accent-primary);
`,$r=e.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,ei=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,ti=e.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
`,ni=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,ri=e.button`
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
`,K=e.div`
    position: relative;
    width: 102px;
    height: 58px;
`,ii=e.button`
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
`,ai=e.span`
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
`,oi=e.button`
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
`,si=e.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,ci=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,li=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ui=e.input`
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
`,di=e.button`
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
`,fi=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,pi=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,mi=e.input`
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
`,hi=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,gi=e.button`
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
`,_i=e.input`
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
`,vi=e.div`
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
`,yi=e.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,bi=e.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,xi=e.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Si=e.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Ci=e.button`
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
`,wi=e.button`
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
`,Ti=e.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Ei=e.button`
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
`,Di=e.span`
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
`,Oi=e.button`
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
`,J=e.span`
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
`,ki=e.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,Ai=e.p`
    padding: 9px 11px;
    border: 1px solid rgba(251, 191, 36, 0.3);
    border-radius: var(--radius-sm);
    background: rgba(251, 191, 36, 0.08);
    font-size: 11px;
    line-height: 1.6;
    color: #fcd34d;
`;export{A as SettingsView};