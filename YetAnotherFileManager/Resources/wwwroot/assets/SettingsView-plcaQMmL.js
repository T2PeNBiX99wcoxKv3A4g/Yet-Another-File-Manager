const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-CSsp56zu.js","assets/dist-CYaT4qoF.js","assets/dialog-BAjBwiua.js","assets/panel-B7GEJYAG.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,E as n,P as r,S as i,a,c as o,d as s,f as c,i as l,j as ee,k as u,l as te,m as ne,n as re,o as ie,s as ae,t as oe,u as se,x as ce}from"./dist-CYaT4qoF.js";import{C as le,L as ue,O as de,a as fe,d as pe,g as d,i as me,j as he,m as ge,n as _e,o as ve,t as ye,y as be}from"./theme-YO8pYj1b.js";import{B as xe,F as Se,G as Ce,H as we,J as Te,U as Ee,V as De,W as Oe,X as ke,c as Ae,m as je,ot as Me,q as Ne,st as f,tt as Pe,z as p}from"./dialogs-DPM42Ktr.js";import{At as Fe,B as Ie,Ct as Le,Dt as Re,F as ze,Ft as Be,G as Ve,I as He,K as Ue,L as We,Mt as Ge,N as Ke,Nt as qe,Ot as Je,Pt as Ye,S as Xe,St as Ze,Tt as Qe,U as m,W as $e,X as et,Y as tt,Z as nt,_ as rt,a as it,bt as at,ct as h,dt as ot,g as st,gt as ct,i as lt,jt as ut,kt as dt,lt as g,mt as ft,ot as pt,p as mt,pt as ht,q as gt,s as _,st as _t,t as vt,ut as yt,v as bt,wt as xt,xt as St,yt as Ct,z as wt}from"./main-D39V9nbz.js";import{t as Tt}from"./textSearch-SOGvYCAj.js";import{l as Et,u as v}from"./dialog-BAjBwiua.js";import{F as Dt,L as Ot,P as kt,j as At}from"./dragResize-qYMCfTzt.js";import{C as jt,Ct as y,G as Mt,L as Nt,Mt as Pt,N as Ft,Pt as It,T as Lt,U as Rt,V as zt,W as Bt,_t as Vt,at as Ht,bt as b,ct as Ut,et as Wt,ht as Gt,it as x,j as S,kt as Kt,lt as qt,m as Jt,mt as Yt,nt as Xt,q as Zt,rt as Qt,s as $t,t as en,ut as tn,vt as C,w as nn,x as rn,xt as an}from"./panel-B7GEJYAG.js";var w=r(ee(),1),on=ue();async function sn(){return n.available?(await n.request(`app.tags`)).tags:[]}async function cn(e){return!n.available||!e?!1:(await n.request(`app.tags.delete`,{name:e})).ok}async function ln(e,t){return!n.available||!e?[]:(await n.request(`app.tags.create`,{name:e,color:t})).tags}async function un(e,t){return!n.available||!e?!1:(await n.request(`app.tags.color`,{name:e,color:t})).ok}async function dn(e,t){return!n.available||!e||!t?!1:(await n.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var T=t(),E=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],fn=5256e3,pn=1;function mn({minutes:e,disabled:t,onChange:n}){let r=i(),[a,o]=(0,w.useState)(()=>D(e)),[s,c]=(0,w.useState)(()=>hn(e,D(e))),[l,ee]=(0,w.useState)(!1);(0,w.useEffect)(()=>{if(l)return;let t=D(e);o(t),c(hn(e,t))},[e,l]);let u=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(fn,Math.max(pn,r*e.minutes)))};return(0,T.jsxs)(gn,{children:[(0,T.jsx)(_n,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(fn/a.minutes),min:1,onBlur:()=>ee(!1),onChange:e=>{c(e.target.value),u(a,e.target.value)},onFocus:()=>ee(!0),type:`number`,value:s}),(0,T.jsx)(_t,{disabled:t,onChange:e=>{let t=E.find(t=>t.id===e)??E[0],n=Math.max(1,(Number.parseInt(s,10)||1)*a.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));o(t),c(r),u(t,r)},options:E.map(e=>({value:e.id,label:r(e.label)})),value:a.id,width:92})]})}function D(e){for(let t=E.length-1;t>=0;t--)if(e%E[t].minutes===0)return E[t];return E[0]}function hn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var gn=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,_n=e(g)`
    width: 72px;
    font-size: 12px;
`;function vn({value:e,fonts:t,defaultLabel:n,sample:r,disabled:a,onChange:o}){let s=i(),[c,l]=(0,w.useState)(null),[ee,u]=(0,w.useState)(``),te=(0,w.useRef)(null),ne=(0,w.useRef)(null),re=(0,w.useMemo)(()=>{let e=ee.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,ee]);Ot(te,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,w.useEffect)(()=>{c&&ne.current?.focus()},[c]);let ie=()=>{if(c){l(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;u(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ae=e=>{o(e),l(null)};return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(yn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ie,ref:te,type:`button`,children:[(0,T.jsx)(bn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),(0,T.jsx)(xn,{children:`▾`})]}),c&&(0,on.createPortal)((0,T.jsxs)(Sn,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,T.jsxs)(Cn,{children:[(0,T.jsx)(an,{size:12}),(0,T.jsx)(wn,{onChange:e=>u(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:ee})]}),(0,T.jsxs)(O,{children:[(0,T.jsxs)(Tn,{$active:!e,"aria-selected":!e,onClick:()=>ae(null),role:`option`,type:`button`,children:[(0,T.jsxs)(k,{children:[n,` `,(0,T.jsx)(On,{children:s(`default_2`)})]}),!e&&(0,T.jsx)(jt,{size:11})]}),re.map(t=>(0,T.jsxs)(Tn,{$active:e===t,"aria-selected":e===t,onClick:()=>ae(t),role:`option`,type:`button`,children:[(0,T.jsxs)(En,{children:[(0,T.jsx)(k,{children:t}),(0,T.jsx)(Dn,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&(0,T.jsx)(jt,{size:11})]},t)),re.length===0&&(0,T.jsx)(kn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var yn=e.button`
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
`,bn=e.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,xn=e.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,Sn=e.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${$t}
`,Cn=e.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,wn=e.input`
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
`,O=e.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,Tn=e.button`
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
`,En=e.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,k=e.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Dn=e.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,On=e.span`
    color: var(--text-muted);
    font-size: 10px;
`,kn=e.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,An=(0,w.lazy)(()=>vt(()=>import(`./AttributionDialog-CSsp56zu.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3]))),jn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Mn=`globalHotkey`,Nn=[...jn,{id:Mn,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Pn=`en`,Fn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],In=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Ln=new Date(2026,10,5,16,8).getTime(),Rn=`system`,zn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},A=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Bn={application:(0,T.jsx)(Zt,{size:13}),share_access:(0,T.jsx)(y,{size:13}),startup:(0,T.jsx)(Vt,{size:13}),fonts:(0,T.jsx)(Mt,{size:13}),time_format:(0,T.jsx)(Lt,{size:13}),updates:(0,T.jsx)(b,{size:13}),colors:(0,T.jsx)(tn,{size:13}),background:(0,T.jsx)(Gt,{size:13}),safety:(0,T.jsx)(Ht,{size:13}),tags:(0,T.jsx)(Kt,{size:13}),files_view:(0,T.jsx)(x,{size:13}),shortcuts:(0,T.jsx)(Xt,{size:13}),memory:(0,T.jsx)(Ft,{size:13}),overview:(0,T.jsx)(Ut,{size:13}),gallery:(0,T.jsx)(rn,{size:13}),icons:(0,T.jsx)(Wt,{size:13}),icons_by_extension:(0,T.jsx)(Rt,{size:13}),folder_index:(0,T.jsx)(qt,{size:13}),files:(0,T.jsx)(zt,{size:13})},Vn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function Hn({appInfo:e,focusSection:t,onSettingsChanged:n,find:r,onSearchMatches:ee}){let u=i(),[ue,Me]=(0,w.useState)([]),[f,Ie]=(0,w.useState)(null),[ze,Ve]=(0,w.useState)(!1),[m,h]=(0,w.useState)(null),st=ne(fe(m?.themeMode)),[ct,g]=(0,w.useState)(``),[vt,yt]=(0,w.useState)(`file`),[Dt,Ot]=(0,w.useState)(!1),[y,Mt]=(0,w.useState)(null),[Ft,Lt]=(0,w.useState)(!1),[Rt,zt]=(0,w.useState)(Re),[Ht,Ut]=(0,w.useState)(!1),[Wt,Gt]=(0,w.useState)(null),[x,Kt]=(0,w.useState)(null),[Xt,$t]=(0,w.useState)(null),[en,tn]=(0,w.useState)(!1),[nn,rn]=(0,w.useState)(null),[an,E]=(0,w.useState)(!1),[fn,pn]=(0,w.useState)(null),[D,hn]=(0,w.useState)(null),[gn,_n]=(0,w.useState)(``),[yn,bn]=(0,w.useState)(!1),[xn,Sn]=(0,w.useState)([]),[Cn,wn]=(0,w.useState)(null),[O,Tn]=(0,w.useState)(!1),[En,k]=(0,w.useState)(null),[Dn,On]=(0,w.useState)(``),[kn,jn]=(0,w.useState)(tt),[zn,Hn]=(0,w.useState)(null),[Xn,$n]=(0,w.useState)(null),[er,Br]=(0,w.useState)(``),[Vr,Hr]=(0,w.useState)(``),[Ur,Wr]=(0,w.useState)(null),[Gr,Kr]=(0,w.useState)({}),[P,F]=(0,w.useState)(null),[q,ei]=(0,w.useState)(null),[ti,ni]=(0,w.useState)(!1),[fi,pi]=(0,w.useState)(null),[Y,Ri]=(0,w.useState)(null),[zi,X]=(0,w.useState)(null),Bi=(0,w.useRef)(!1),[Vi,Hi]=(0,w.useState)(A[0].id),[Ui,Wi]=(0,w.useState)([]),[Gi,Ki]=(0,w.useState)(null),[qi,Ji]=(0,w.useState)(``),[Yi,Xi]=(0,w.useState)(!1),[Zi,Qi]=(0,w.useState)(null),[$i,ea]=(0,w.useState)(null),[ta,na]=(0,w.useState)(``),[ra,ia]=(0,w.useState)(null),[aa,oa]=(0,w.useState)(null),[sa,ca]=(0,w.useState)(null),[la,ua]=(0,w.useState)(!1),[da,fa]=(0,w.useState)(``),pa=(0,w.useRef)(null),ma=(0,w.useRef)({}),Z=m?.defaultView??Ae(),ha=m?.themePresets??[],ga=e?.platform===`windows`,_a=ga?x?x.registered&&x.pathMatches:!1:m?.archiveHandler??p().archiveHandler,va=x?.registered??m?.archiveHandler??p().archiveHandler,ya=ga?Xt?Xt.registered&&Xt.pathMatches:!1:m?.defaultFileManager??p().defaultFileManager,ba=ga?Rt.registered&&Rt.pathMatches:m?.linksEnabled??p().linksEnabled;Tt(pa,r??null,`section`,ee??(()=>void 0),[m]),(0,w.useEffect)(()=>{let e=pa.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect().top;if(e.scrollTop+e.clientHeight>=e.scrollHeight-8){Hi(A[A.length-1].id);return}let n=t+110,r=A[0].id;for(let{id:e}of A){let t=ma.current[e];t&&t.getBoundingClientRect().top<=n&&(r=e)}Hi(r)};return t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[]);let Q=e=>t=>{ma.current[e]=t},xa=(0,w.useRef)(null),Sa=(0,w.useRef)(null),Ca=(0,w.useRef)(0),wa=()=>{if(Ca.current!==0)return;let e=()=>{let t=pa.current;if(!t||!Sa.current){Ca.current=0;return}let n=Math.min(Sa.current.top,t.scrollHeight-t.clientHeight),r=n-t.scrollTop;if(Math.abs(r)<.5){t.scrollTop=n,Sa.current=null,Ca.current=0;return}let i=Math.min(Math.abs(r)*.2,140);t.scrollTop+=Math.sign(r)*i,Ca.current=requestAnimationFrame(e)};Ca.current=requestAnimationFrame(e)},Ta=e=>{let t=pa.current,n=ma.current[e];t&&n&&(Sa.current={index:A.findIndex(t=>t.id===e),top:t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top},Hi(e),wa())};(0,w.useEffect)(()=>{let e=xa.current,t=e?.querySelector(`[data-section="${Vi}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[Vi]),(0,w.useEffect)(()=>{let e=pa.current;if(!e)return;let t=()=>{Sa.current=null};return e.addEventListener(`wheel`,t,{passive:!0}),e.addEventListener(`pointerdown`,t,{passive:!0}),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,t),cancelAnimationFrame(Ca.current)}},[]);let Ea=(0,w.useRef)(0),Da=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Ea.current)return;Ea.current=r+220;let i=Sa.current?.index??A.findIndex(e=>e.id===Vi),a=Math.min(Math.max((i<0?0:i)+t,0),A.length-1);a!==(i<0?0:i)&&Ta(A[a].id)};(0,w.useEffect)(()=>{t&&Ta(t)},[t]),(0,w.useEffect)(()=>{ce().then(e=>Me(e.available),()=>Me([]))},[]),(0,w.useEffect)(()=>{it().then(Wi,()=>Wi([]))},[]),(0,w.useEffect)(()=>{Fe().then(oa,()=>oa(null))},[]),(0,w.useEffect)(()=>{l().then(ei,()=>void 0)},[]),(0,w.useEffect)(()=>{je().then(Ie,()=>Ie(null)),Oe().then(h,()=>h(null)),dt().then(zt,()=>zt(Re)),xe().then(Kt,()=>Kt(null)),De().then($t,()=>$t(null)),sn().then(Sn,()=>Sn([]))},[]),(0,w.useEffect)(()=>{let e=()=>void Je().then(Mt,()=>Mt(null));e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e};Object.keys(e).every(e=>t[e]===m[e])||(h(t),Pe(),h(await Ne(t)),n())},Oa=async e=>{if(!m)return;if(e===`startup`){await Mo(`none`),await $({startHidden:!1});return}let t=Vn[e];if(!t?.length)return;let n=await Ee(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},ka=e=>e?m?.backgroundLooks[e]??null:null,Aa=e=>{let t=ka(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},ja=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Ma=e=>{m&&$({backgroundSource:e,backgroundLooks:ja(m),...Aa(e)})},Na=e=>{m&&$({...e,backgroundLooks:ja({...m,...e})})},Pa=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Fa=async e=>{let t=await ht(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:ja(m),...Aa(r)})},Ia=async()=>{let e=da.trim();if(!m||!le(e))return;let t=m.backgroundCustom,n=`url:${e}`;fa(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:ja(m),...Aa(n)})},La=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:ja(m),...Aa(null)}:{}})},Ra=async()=>{if(!m)return;let t=await ft();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},za=()=>{let e=er.trim();m&&e&&!m.protectedPaths.includes(e)&&(Br(``),$({protectedPaths:[...m.protectedPaths,e]}))},Ba=()=>{if(!m||!zn)return;let e=zn.value.trim(),t=zn.from;Hn(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},Va=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},Ha=async()=>{let e=await we();e.length>0&&await $({protectedPaths:e})},Ua=()=>{if(!m||!Xn)return;let e=Xn.value.trim(),t=Xn.from;$n(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},Wa=()=>{let e=Vr.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(Hr(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},Ga=async()=>{if(!m)return;let t=await ft();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},Ka=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},qa=async()=>{let e=await Ee();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},Ja=()=>{if(!m||Ur===null)return;let e=Ur.trim()||p().timeFormatPattern;Wr(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},Ya=me(m?.accentColor,ye),Xa=me(m?.secondaryColor,_e),Za=(e,t)=>{m&&(nt(e),nt(t),$({accentColor:e,secondaryColor:t}))},Qa=async()=>{ni(!0),pi(null);try{ei(await re())}catch{pi(u(`could_not_check_for_updates`))}finally{ni(!1)}},$a=async()=>{Bi.current=!1,pi(null),Ri({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await s();e.ok||eo(e.error??``)}catch(e){eo(ge(e))}},eo=e=>Ri(t=>t&&{...t,phase:`error`,error:e}),to=()=>{Ri(null),oe().catch(e=>pi(ge(e)))},no=async()=>{Ri(e=>e&&{...e,phase:`installing`});try{let e=await a();e.ok||eo(e.error??u(`the_update_failed`))}catch(e){eo(ge(e))}};(0,w.useEffect)(()=>ae(e=>Ri(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,w.useEffect)(()=>ie(e=>Ri(t=>t&&{...t,changelog:e.text})),[]),(0,w.useEffect)(()=>{Y?.phase!==`ready`||Bi.current||(Bi.current=!0,no())},[Y?.phase]);let ro=async()=>{if(!m||!P)return;let e=P.name.trim()||`${P.accent.toUpperCase()} / ${P.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:P.accent,secondary:P.secondary}];F(null),await $({themePresets:t})},io=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},ao=async()=>{let e=Dn.trim();if(e&&!O){Tn(!0),k(null);try{Sn(await ln(e,kn)),On(``)}catch{k(u(`could_not_add_the_tag`))}finally{Tn(!1)}}},oo=async(e,t)=>{Sn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await un(e,t)||k(u(`could_not_change_the_tag_s_color`))},so=async e=>{if(O)return;Tn(!0),k(null);let t=await cn(e);Sn(await sn()),t||k(`"${e}" is still used by a folder whose index could not be updated.`),Tn(!1)},co=async()=>{let e=Cn;if(!e||O)return;let t=e.value.trim();t.length===0||t===e.name?wn(null):(Tn(!0),k(null),await dn(e.name,t)?(Sn(await sn()),wn(null)):k(`Could not rename "${e.name}".`),Tn(!1))},lo=async e=>{let t=new Set(Z.columns??Ae().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Ke.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...Z,columns:n}})},uo=async()=>{if(Ht)return;let e=!ba;Ut(!0),Gt(null);try{let t=await qe(e),r=t.registered&&t.pathMatches;zt(t),h(e=>e&&{...e,linksEnabled:r}),n(),r!==e&&Gt(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Gt(`The request to Windows failed. Try again.`)}finally{Ut(!1)}},fo=async e=>{if(!ze){Ve(!0);try{Ie(await Se(e)),n()}finally{Ve(!1)}}},po=async()=>{if(an||!m)return;let e=!ya;E(!0),pn(null);try{let t=await Te(e);$t(t);let r=ga?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:r}),n(),ga&&r!==e&&pn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{pn(`The request to Windows failed. Try again.`)}finally{E(!1)}},mo=async()=>{if(!en){tn(!0),rn(null);try{let e=await Ce();Kt(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),n(),t||rn(`Windows did not accept the archive registration. Try again.`)}catch{rn(`The request to Windows failed. Try again.`)}finally{tn(!1)}}},ho=async()=>{if(!en){tn(!0),rn(null);try{let e=await ke();Kt(e),h(e=>e&&{...e,archiveHandler:!1}),n(),e.registered&&rn(`The registration is still there. Try turning it off again.`)}catch{rn(`The request to Windows failed. Try again.`)}finally{tn(!1)}}},go=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,w.useEffect)(()=>{He().then(Qi,()=>void 0)},[]);let _o=Ze(m?.shortcuts),vo=e=>e===Mn?Le(m?.globalHotkey):_o[e],yo=(0,w.useMemo)(()=>{let e=new Map;for(let{id:t}of Nn)for(let n of t===Mn?Le(m?.globalHotkey):_o[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[_o,m?.globalHotkey]),bo=e=>{let t=new Set;for(let n of vo(e))for(let r of yo.get(n)??[]){if(r===e)continue;let n=Nn.find(e=>e.id===r);n&&t.add(u(n.label))}return[...t]},xo=(e,t)=>{$(e===Mn?{globalHotkey:t.length>0?xt(t):null}:{shortcuts:{...m?.shortcuts,[e]:xt(t)}})},So=(e,t)=>{let n=[...vo(e)];n.splice(t,1),xo(e,n)};(0,w.useEffect)(()=>{if(!D)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...vo(D.action)];D.index>=0?t[D.index]=e:t.includes(e)||t.push(e),hn(null),_n(``),xo(D.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){hn(null),_n(``);return}if(e(n.key)){D.action===`openInNewTab`?t(Ct(n)):_n(Ct(n));return}let r=Ct(n);r&&t(r)},r=t=>{e(t.key)&&_n(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[D,m]);let Co=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},wo=(e,t)=>{let n=t??Gr[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};Kr(t=>({...t,[e]:void 0})),$(i)},To=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;Ki(null),await $({sharePortMode:`custom`,sharePort:n}),await gt(n,`custom`)},Eo=async e=>{let t=e===`custom`,n=t?m?.sharePort??p().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await gt(n,t?`custom`:`random`)};(0,w.useEffect)(()=>{We().then(Xi,()=>void 0)},[]);let Do=async()=>{qi.length!==0&&(Xi(await Ue(qi)),Ji(``))},Oo=async()=>{Xi(await Ue(null))},ko=async()=>{let e=await ht([`.pfx`,`.p12`]);e&&(ea(e),na(``),ia(null))},Ao=async()=>{if($i)try{Qi(await wt($i,ta.length>0?ta:null)),ea(null),na(``),ia(null)}catch(e){ia(ge(e))}},jo=async()=>{try{Qi(await $e()),ia(null)}catch(e){ia(ge(e))}},Mo=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;ua(!0),ca(null);try{let e=await Ye(t);oa(e),ca(e.error),e.error||await $({startupMode:t})}finally{ua(!1)}},No=async e=>{await $({galleryRoots:e.length>0?e:null})},Po=async()=>{let e=await ft(),t=m?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await No([...t,e])},Fo=async()=>{let e=ct.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await go(e,vt),g(``))},Io=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return(0,T.jsxs)(Zn,{children:[(0,T.jsxs)(Qn,{ref:pa,children:[(0,T.jsxs)(M,{ref:Q(`application`),children:[(0,T.jsx)(j,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>X({id:`application`,label:`application`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:u(`version`)}),(0,T.jsx)(U,{children:e?`v${e.version}`:`—`})]}),(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:u(`platform`)}),(0,T.jsx)(U,{children:e?.platform??`—`})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`language`)}),(0,T.jsx)(V,{children:u(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(Yn,{disabled:!m,onChange:e=>void $({language:e}),options:[Rn,...ue.length>0?ue:[Pn]],value:m?.language??Pn})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`picker_window_size`)}),(0,T.jsx)(V,{children:u(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(K,{inputMode:`numeric`,onBlur:e=>wo(`width`,e.currentTarget.value),onChange:e=>Kr(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Gr.width??String(m?.pickerWindowWidth??p().pickerWindowWidth)}),(0,T.jsx)(U,{children:`×`}),(0,T.jsx)(K,{inputMode:`numeric`,onBlur:e=>wo(`height`,e.currentTarget.value),onChange:e=>Kr(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Gr.height??String(m?.pickerWindowHeight??p().pickerWindowHeight)})]})]}),ga&&(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`windows_properties`)}),(0,T.jsx)(V,{children:u(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(W,{$on:m?.systemPropertiesSheet??p().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:(0,T.jsx)(G,{})})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`web_server_port`)}),(0,T.jsx)(V,{children:u(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(_t,{disabled:!m,onChange:e=>void Eo(e),options:[{value:`random`,label:u(`random`)},{value:`custom`,label:u(`custom_port`)}],value:m?.sharePortMode??p().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`custom_port`)}),(0,T.jsx)(V,{children:u(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(K,{inputMode:`numeric`,onBlur:e=>void To(e.currentTarget.value),onChange:e=>Ki(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:Gi??(m?.sharePort?String(m.sharePort):``)})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`link_paths`)}),(0,T.jsx)(V,{children:u(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(_t,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:u(`relative`)},{value:`absolute`,label:u(`absolute`)}],value:m?.linkPathMode??p().linkPathMode,width:160})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`open_yafm_links`)}),(0,T.jsx)(V,{children:u(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Rt.registered&&!Rt.pathMatches&&(0,T.jsx)(H,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Rt.registeredPath??`?`})}),Wt&&(0,T.jsx)(H,{children:Wt})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)($r,{$on:ba,children:u(ba?`active`:`off`)}),(0,T.jsx)(W,{$on:ba,disabled:Ht,onClick:()=>void uo(),title:u(ba?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,T.jsx)(G,{})})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`use_as_the_default_file_manager`)}),(0,T.jsx)(V,{children:u(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),Xt?.registered&&!Xt.pathMatches&&(0,T.jsx)(H,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Xt.registeredPath??`?`})}),fn&&(0,T.jsx)(H,{children:fn})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)($r,{$on:ya,children:u(ya?`active`:`off`)}),(0,T.jsx)(W,{$on:ya,disabled:!m||an,onClick:()=>void po(),title:u(ya?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,T.jsx)(G,{})})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`open_archives_with_this_app`)}),(0,T.jsx)(V,{children:u(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,T.jsx)(V,{children:u(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),x?.registered&&!x.pathMatches&&(0,T.jsx)(H,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:x.registeredPath??`?`})}),nn&&(0,T.jsx)(H,{children:nn})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)($r,{$on:_a,children:u(_a?`active`:`off`)}),(0,T.jsxs)(J,{disabled:!m||en||_a,onClick:()=>void mo(),type:`button`,children:[(0,T.jsx)(Jt,{size:13}),u(`register`)]}),e?.platform===`windows`&&(0,T.jsxs)(J,{onClick:()=>void se(`ms-settings:defaultapps`),type:`button`,children:[(0,T.jsx)(Zt,{size:13}),u(`default_apps`)]}),(0,T.jsxs)(Zr,{disabled:!m||en||!va,onClick:()=>void ho(),type:`button`,children:[(0,T.jsx)(S,{size:13}),u(`unregister`)]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`reopen_the_tabs_that_were_open`)}),(0,T.jsx)(V,{children:u(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,T.jsx)(W,{$on:m?.restoreTabs??p().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:(0,T.jsx)(G,{})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`share-access`),children:[(0,T.jsx)(j,{note:`share_access_note`,title:`share_access`,onReset:()=>X({id:`share-access`,label:`share_access`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`share_access_require_approval`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`share_access_note`)})]}),(0,T.jsx)(W,{$on:m?.shareAccessEnabled??p().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??p().shareAccessEnabled)}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsx)(L,{children:(0,T.jsx)(z,{children:u(`share_access_approval_minutes`)})}),(0,T.jsx)(R,{children:(0,T.jsx)(qr,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??p().shareApprovalMinutes})})]}),(0,T.jsxs)(I,{children:[(0,T.jsx)(L,{children:(0,T.jsx)(z,{children:u(`share_access_denial_seconds`)})}),(0,T.jsx)(R,{children:(0,T.jsx)(qr,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??p().shareDenialSeconds})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(B,{children:(0,T.jsx)(z,{children:u(`password`)})}),(0,T.jsx)(V,{children:u(`share_access_password_note`)}),Yi&&(0,T.jsx)(V,{children:u(`share_access_password_is_set`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(Jr,{autoComplete:`new-password`,onChange:e=>Ji(e.target.value),placeholder:u(`password`),type:`password`,value:qi}),(0,T.jsxs)(J,{disabled:qi.length===0,onClick:()=>void Do(),type:`button`,children:[(0,T.jsx)(jt,{size:13}),u(`save`)]}),Yi&&(0,T.jsxs)(Zr,{onClick:()=>void Oo(),type:`button`,children:[(0,T.jsx)(S,{size:13}),u(`clear`)]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`share_access_https`)}),(0,T.jsx)(V,{children:u(`share_access_https_note`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)($r,{$on:m?.shareHttps??p().shareHttps,children:m?.shareHttps?u(`active`):u(`off`)}),(0,T.jsx)(W,{$on:m?.shareHttps??p().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??p().shareHttps)}),title:m?.shareHttps?u(`share_access_https_off`):u(`share_access_https_on`),type:`button`,children:(0,T.jsx)(G,{})})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`share_access_certificate`)}),(0,T.jsx)(V,{children:Zi?`${Zi.subject} · ${u(`share_access_expires`)}: ${new Date(Zi.expiresAt).toLocaleString()}`:u(`share_access_certificate_self_signed`)}),Zi&&(0,T.jsx)(V,{children:Zi.selfSigned?u(`share_access_certificate_self_signed`):u(`share_access_certificate_imported`)}),ra&&(0,T.jsx)(H,{children:ra})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(v,{onClick:()=>void ko(),type:`button`,children:u(`share_access_import_certificate`)}),(0,T.jsx)(v,{onClick:()=>void jo(),type:`button`,children:u(`share_access_reset_certificate`)})]})]}),$i&&(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`password`)}),(0,T.jsx)(V,{children:$i})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(Jr,{autoComplete:`off`,onChange:e=>na(e.target.value),placeholder:u(`password`),type:`password`,value:ta}),(0,T.jsx)(v,{onClick:()=>void Ao(),type:`button`,children:u(`ok`)}),(0,T.jsx)(v,{onClick:()=>ea(null),type:`button`,children:u(`cancel`)})]})]}),(0,T.jsx)(I,{children:(0,T.jsxs)(L,{children:[(0,T.jsx)(B,{children:(0,T.jsx)(z,{children:u(`devices`)})}),(0,T.jsx)(V,{children:u(`share_access_devices_note`)})]})}),(0,T.jsx)(Un,{approvalMinutes:m?.shareApprovalMinutes??p().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??p().shareDenialSeconds})]})]}),(0,T.jsxs)(M,{ref:Q(`startup`),children:[(0,T.jsx)(j,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>X({id:`startup`,label:`startup`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`start_with_the_computer`)}),(0,T.jsx)(V,{children:u(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),sa&&(0,T.jsx)(H,{children:sa}),aa&&!aa.supported&&(0,T.jsx)(H,{children:u(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(_t,{disabled:!m||la||aa!==null&&!aa.supported,onChange:e=>void Mo(e),options:[{value:`none`,label:u(`none`)},{value:`shortcut`,label:u(`shortcut`)},{value:`task`,label:u(`scheduled_task`)}],value:aa?.mode??m?.startupMode??p().startupMode,width:170})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`start_hidden_in_the_tray`)}),(0,T.jsx)(V,{children:u(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(W,{$on:m?.startHidden??p().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:(0,T.jsx)(G,{})})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`fonts`),children:[(0,T.jsx)(j,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>X({id:`fonts`,label:`fonts`})}),(0,T.jsxs)(N,{children:[lt.map(e=>(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(e.label)}),(0,T.jsx)(V,{children:u(`falls_back_to_font_until_another_family_is_chosen`,{font:u(e.fallback)})})]}),(0,T.jsx)(R,{children:(0,T.jsx)(vn,{defaultLabel:u(e.fallback),disabled:!m,fonts:Ui,onChange:t=>void Io(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`reset`)}),(0,T.jsx)(V,{children:u(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(J,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,T.jsx)(b,{size:13}),u(`reset`)]})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`time`),children:[(0,T.jsx)(j,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>X({id:`time`,label:`time_format`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(nr,{children:[(0,T.jsxs)(rr,{children:[(0,T.jsx)(z,{children:u(`format`)}),(0,T.jsx)(V,{children:u(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,T.jsx)(Ci,{children:In.map(e=>(0,T.jsx)(wi,{$active:(m?.timeFormat??p().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:u(e.label)},e.id))}),(m?.timeFormat??p().timeFormat)===`custom`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Ti,{"aria-label":u(`pattern`),onBlur:Ja,onChange:e=>Wr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ja()):e.key===`Escape`&&Wr(null)},spellCheck:!1,value:Ur??m?.timeFormatPattern??p().timeFormatPattern}),(0,T.jsx)(V,{children:u(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,T.jsxs)(Ei,{children:[(0,T.jsx)(`span`,{children:u(`preview`)}),(0,T.jsx)(`code`,{children:be(Ln,m?.timeFormat,Ur??m?.timeFormatPattern)})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`relative_times`)}),(0,T.jsx)(V,{children:u(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)($r,{$on:m?.relativeTime??p().relativeTime,children:m?.relativeTime??p().relativeTime?u(`active`):u(`off`)}),(0,T.jsx)(W,{$on:m?.relativeTime??p().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??p().relativeTime)}),title:u(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,T.jsx)(G,{})})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`switch_to_the_full_time_after`)}),(0,T.jsx)(V,{children:u(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(mn,{disabled:!(m?.relativeTime??p().relativeTime),minutes:m?.relativeTimeWindowMinutes??p().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`updates`),children:[(0,T.jsx)(j,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:u(`current_version`)}),(0,T.jsx)(U,{children:e?`v${e.version}`:`—`})]}),(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:u(`latest_version`)}),(0,T.jsx)(U,{children:q?`v${q.latest}`:`—`})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:q?q.available?u(`version_version_is_available`,{version:q.latest}):u(`you_are_on_the_latest_version`):u(`not_checked_yet`)}),(0,T.jsx)(V,{children:q?.available?u(`the_installer_downloads_installs_itself_and_closes_the_app`):u(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,T.jsxs)(R,{children:[q?.available&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(J,{onClick:()=>void te(),type:`button`,children:[(0,T.jsx)(Qt,{size:13}),u(`open_release_page`)]}),ga&&(0,T.jsxs)(J,{disabled:Y!==null,onClick:()=>void $a(),type:`button`,children:[(0,T.jsx)(Nt,{size:13}),u(`download_and_install`)]})]}),(0,T.jsxs)(J,{disabled:ti||Y!==null,onClick:()=>void Qa(),type:`button`,children:[(0,T.jsx)(b,{size:13}),u(ti?`checking`:`check_for_updates`)]}),(0,T.jsxs)(J,{onClick:()=>void o(),type:`button`,children:[(0,T.jsx)(Bt,{size:13}),u(`open_log_folder`)]}),(0,T.jsxs)(J,{onClick:()=>void ut(),type:`button`,children:[(0,T.jsx)(Bt,{size:13}),u(`open_crash_dumps`)]})]})]}),fi&&(0,T.jsx)(I,{children:(0,T.jsx)(H,{children:fi})})]})]}),(0,T.jsxs)(M,{ref:Q(`colors`),children:[(0,T.jsx)(j,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>X({id:`colors`,label:`colors`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(nr,{children:[(0,T.jsxs)(rr,{children:[(0,T.jsx)(z,{children:u(`theme`)}),(0,T.jsx)(V,{children:u(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,T.jsx)(Ci,{children:Fn.map(e=>(0,T.jsx)(wi,{$active:(m?.themeMode??p().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:u(e.label)},e.id))})]}),(0,T.jsxs)(nr,{children:[(0,T.jsxs)(rr,{children:[(0,T.jsx)(z,{children:u(`presets`)}),(0,T.jsx)(V,{children:u(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,T.jsxs)(ir,{children:[Xe.map(e=>(0,T.jsxs)(ar,{$on:Ya.toLowerCase()===e.accent&&Xa.toLowerCase()===e.secondary,onClick:()=>Za(e.accent,e.secondary),title:`${u(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,T.jsxs)(or,{$accent:e.accent,$secondary:e.secondary,children:[(0,T.jsx)(sr,{}),(0,T.jsx)(cr,{}),(0,T.jsx)(lr,{style:{background:e.accent}}),(0,T.jsx)(ur,{style:{background:e.secondary}}),(0,T.jsx)(dr,{})]}),(0,T.jsx)(fr,{children:u(e.name)})]},e.name)),ha.map((e,t)=>(0,T.jsxs)(pr,{children:[(0,T.jsxs)(ar,{$on:Ya.toLowerCase()===e.accent.toLowerCase()&&Xa.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>Za(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,T.jsxs)(or,{$accent:e.accent,$secondary:e.secondary,children:[(0,T.jsx)(sr,{}),(0,T.jsx)(cr,{}),(0,T.jsx)(lr,{style:{background:e.accent}}),(0,T.jsx)(ur,{style:{background:e.secondary}}),(0,T.jsx)(dr,{})]}),(0,T.jsx)(fr,{children:e.name})]}),(0,T.jsx)(mr,{onClick:()=>void io(t),title:u(`remove_preset`),type:`button`,children:(0,T.jsx)(S,{size:9})})]},`${e.name}-${t}`)),P?(0,T.jsxs)(gr,{children:[(0,T.jsxs)(or,{$accent:P.accent,$secondary:P.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,T.jsx)(sr,{}),(0,T.jsx)(cr,{}),(0,T.jsx)(lr,{style:{background:P.accent}}),(0,T.jsx)(ur,{style:{background:P.secondary}}),(0,T.jsx)(dr,{})]}),(0,T.jsx)(_r,{autoFocus:!0,maxLength:24,onChange:e=>F({...P,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),ro()):e.key===`Escape`&&(e.preventDefault(),F(null))},placeholder:u(`preset_name`),spellCheck:!1,value:P.name}),(0,T.jsxs)(v,{onClick:()=>void ro(),type:`button`,children:[(0,T.jsx)(jt,{size:13}),u(`save`)]}),(0,T.jsxs)(v,{onClick:()=>F(null),type:`button`,children:[(0,T.jsx)(S,{size:13}),u(`cancel`)]})]}):(0,T.jsxs)(hr,{disabled:!m,onClick:()=>F({name:``,accent:Ya,secondary:Xa}),title:u(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,T.jsx)(C,{size:12}),u(`add_preset`)]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`accent_color`)}),(0,T.jsx)(V,{children:u(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(et,{ariaLabel:u(`accent_color`),disabled:!m,variant:`well`,value:Ya,onChange:e=>void $({accentColor:e})}),(0,T.jsx)(Qr,{children:Ya.toUpperCase()})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`secondary_color`)}),(0,T.jsx)(V,{children:u(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(et,{ariaLabel:u(`secondary_color`),disabled:!m,variant:`well`,value:Xa,onChange:e=>void $({secondaryColor:e})}),(0,T.jsx)(Qr,{children:Xa.toUpperCase()})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`reset_colors`)}),(0,T.jsx)(V,{children:u(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(v,{disabled:!m,onClick:()=>{nt(Ya),nt(Xa),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,T.jsx)(b,{size:13}),u(`reset`)]})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`background`),children:[(0,T.jsx)(j,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>X({id:`background`,label:`background`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(nr,{children:[(0,T.jsxs)(rr,{children:[(0,T.jsx)(z,{children:u(`wallpaper`)}),(0,T.jsx)(V,{children:u(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,T.jsx)(ui,{children:(0,T.jsx)(di,{$active:!m?.backgroundSource,onClick:()=>Ma(null),title:u(`none`),type:`button`,children:(0,T.jsx)(gi,{children:u(`none`)})})}),(0,T.jsxs)(si,{children:[rt.map(e=>(0,T.jsxs)(ci,{children:[(0,T.jsx)(li,{children:u(e.name)}),(0,T.jsx)(ui,{children:e.variants.map(t=>(0,T.jsx)(di,{$active:m?.backgroundSource===t.id,onClick:()=>Ma(t.id),title:`${u(e.name)} · ${u(t.preset)}`,type:`button`,children:(0,T.jsx)(`img`,{alt:``,src:st===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,T.jsxs)(ci,{children:[(0,T.jsx)(li,{children:u(`motion`)}),(0,T.jsx)(ui,{children:bt.map(e=>(0,T.jsxs)(di,{$active:m?.backgroundSource===e.id,onClick:()=>Ma(e.id),title:u(e.name),type:`button`,children:[(0,T.jsx)(`img`,{alt:``,src:e.poster}),(0,T.jsx)(mi,{children:(0,T.jsx)(It,{size:11})})]},e.id))})]}),(0,T.jsxs)(ci,{children:[(0,T.jsx)(li,{children:u(`custom`)}),(0,T.jsxs)(ui,{children:[(m?.backgroundCustom??[]).map(e=>(0,T.jsx)(Jn,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>La(e),onSelect:()=>Ma(le(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,T.jsxs)(hi,{onClick:()=>void Fa(ve),type:`button`,children:[(0,T.jsx)(C,{size:12}),u(`image_2`)]}),(0,T.jsxs)(hi,{onClick:()=>void Fa([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,T.jsx)(C,{size:12}),u(`video`)]})]})]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`image_or_video_url`)}),(0,T.jsx)(V,{children:u(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(K,{onChange:e=>fa(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ia()},placeholder:`https://…`,value:da}),(0,T.jsxs)(v,{disabled:!le(da),onClick:()=>void Ia(),type:`button`,children:[(0,T.jsx)(C,{size:13}),u(`add`)]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:u(`blur`)}),(0,T.jsxs)(R,{children:[(0,T.jsx)(oi,{$fill:ot(m?.backgroundBlur??p().backgroundBlur,0,40),max:40,min:0,onChange:e=>Na({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??p().backgroundBlur}),(0,T.jsxs)(U,{children:[m?.backgroundBlur??p().backgroundBlur,`px`]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:u(`saturation`)}),(0,T.jsxs)(R,{children:[(0,T.jsx)(oi,{$fill:ot(m?.backgroundSaturation??p().backgroundSaturation,0,200),max:200,min:0,onChange:e=>Na({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??p().backgroundSaturation}),(0,T.jsxs)(U,{children:[m?.backgroundSaturation??p().backgroundSaturation,`%`]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:u(`brightness`)}),(0,T.jsxs)(R,{children:[(0,T.jsx)(oi,{$fill:ot(m?.backgroundBrightness??p().backgroundBrightness,40,150),max:150,min:40,onChange:e=>Na({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??p().backgroundBrightness}),(0,T.jsxs)(U,{children:[m?.backgroundBrightness??p().backgroundBrightness,`%`]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`reset_the_look`)}),(0,T.jsx)(V,{children:u(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(v,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!ka(m.backgroundSource),onClick:Pa,type:`button`,children:[(0,T.jsx)(b,{size:13}),u(`reset`)]})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`safety`),children:[(0,T.jsx)(j,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>X({id:`safety`,label:`safety`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(nr,{children:[(0,T.jsxs)(rr,{children:[(0,T.jsx)(z,{children:u(`protected_folders`)}),(0,T.jsx)(V,{children:u(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,T.jsx)(_i,{children:(m?.protectedPaths??[]).map(e=>(0,T.jsxs)(vi,{children:[(0,T.jsx)(yi,{"aria-label":u(`protected_path`),onBlur:Ba,onChange:t=>Hn({from:e,value:t.target.value}),onFocus:()=>Hn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ba()):e.key===`Escape`&&Hn(null)},spellCheck:!1,value:zn?.from===e?zn.value:e}),(0,T.jsx)(Et,{onClick:()=>Va(e),title:u(`remove`),type:`button`,children:(0,T.jsx)(S,{size:10})})]},e))}),(0,T.jsxs)(xi,{children:[(0,T.jsx)(Si,{"aria-label":u(`new_protected_rule`),onChange:e=>Br(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),za())},placeholder:`*.log`,spellCheck:!1,value:er}),(0,T.jsxs)(v,{onClick:za,type:`button`,children:[(0,T.jsx)(C,{size:13}),u(`add_the_rule`)]})]}),(0,T.jsxs)(bi,{children:[(0,T.jsxs)(v,{onClick:()=>void Ha(),type:`button`,children:[(0,T.jsx)(b,{size:13}),u(`restore_defaults`)]}),(0,T.jsxs)(v,{onClick:()=>void Ra(),type:`button`,children:[(0,T.jsx)(Bt,{size:13}),u(`add_folder_2`)]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`confirmation_delay`)}),(0,T.jsx)(V,{children:u(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(oi,{$fill:ot(m?.deleteDelaySeconds??p().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??p().deleteDelaySeconds}),(0,T.jsxs)(U,{children:[m?.deleteDelaySeconds??p().deleteDelaySeconds,`s`]})]})]})]})]}),(0,T.jsxs)(M,{ref:Q(`tags`),children:[(0,T.jsx)(j,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(et,{ariaLabel:u(`color_of_the_new_tag`),value:kn,onChange:jn}),(0,T.jsx)(K,{onChange:e=>On(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ao())},placeholder:u(`new_tag`),spellCheck:!1,value:Dn})]}),(0,T.jsx)(V,{children:u(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(v,{disabled:O||Dn.trim().length===0,onClick:()=>void ao(),type:`button`,children:[(0,T.jsx)(C,{size:13}),u(`add`)]})})]}),En&&(0,T.jsx)(I,{children:(0,T.jsx)(H,{children:En})}),xn.length===0&&(0,T.jsx)(I,{children:(0,T.jsx)(V,{children:u(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),xn.map(e=>(0,T.jsx)(I,{children:Cn?.name===e.name?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(et,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:O,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void oo(e.name,t)}),(0,T.jsx)(Xr,{autoFocus:!0,disabled:O,onChange:t=>wn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),co()):e.key===`Escape`&&(e.preventDefault(),wn(null))},value:Cn.value})]}),(0,T.jsx)(V,{children:u(`press_enter_to_save_escape_to_cancel`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsxs)(v,{disabled:O,onClick:()=>void co(),type:`button`,children:[(0,T.jsx)(jt,{size:13}),u(`save`)]}),(0,T.jsxs)(v,{disabled:O,onClick:()=>wn(null),type:`button`,children:[(0,T.jsx)(S,{size:13}),u(`cancel`)]})]})]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(et,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:O,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void oo(e.name,t)}),(0,T.jsx)(z,{children:e.name})]}),(0,T.jsx)(V,{children:de(u,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsxs)(v,{disabled:O,onClick:()=>wn({name:e.name,value:e.name}),type:`button`,children:[(0,T.jsx)(Yt,{size:13}),u(`edit`)]}),(0,T.jsxs)(Zr,{disabled:O,onClick:()=>void so(e.name),type:`button`,children:[(0,T.jsx)(Pt,{size:13}),u(`remove`)]})]})]})},e.name))]})]}),(0,T.jsxs)(M,{ref:Q(`files-view`),children:[(0,T.jsx)(j,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>X({id:`files-view`,label:`files_view`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`default_view`)}),(0,T.jsx)(V,{children:u(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(ii,{children:[(0,T.jsx)(ai,{$on:Z.mode===`list`,onClick:()=>void $({defaultView:{...Z,mode:`list`}}),type:`button`,children:u(`list`)}),(0,T.jsx)(ai,{$on:Z.mode===`grid`,onClick:()=>void $({defaultView:{...Z,mode:`grid`}}),type:`button`,children:u(`grid`)})]})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`list_icon_size`)}),(0,T.jsx)(V,{children:u(`the_icon_in_the_list_rows`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(oi,{$fill:ot(Z.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...Z,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:Z.iconSize}),(0,T.jsxs)(U,{children:[Z.iconSize,`px`]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`grid_size`)}),(0,T.jsx)(V,{children:u(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(oi,{$fill:ot(Z.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...Z,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:Z.gridSize}),(0,T.jsxs)(U,{children:[Z.gridSize,`px`]})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`selection_checkboxes`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,T.jsx)(W,{$on:m?.showCheckboxes??p().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??p().showCheckboxes)}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`open_with_a_single_click`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,T.jsx)(W,{$on:m?.openOnSingleClick??p().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??p().openOnSingleClick)}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`open_the_file_tray_while_dragging`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,T.jsx)(W,{$on:m?.trayAutoShow??p().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??p().trayAutoShow)}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`confirm_before_deleting`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,T.jsx)(W,{$on:m?.confirmDelete??p().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??p().confirmDelete)}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`automatic_rename_suffix`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(_t,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??p().conflictNameStyle,width:160})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`default_conflict_handling`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(_t,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:u(`no_action_selected`)},{value:`overwrite`,label:u(`overwrite`)},{value:`rename`,label:u(`rename`)},{value:`skip`,label:u(`skip`)}],value:m?.conflictDefaultAction??p().conflictDefaultAction,width:160})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`remember_the_last_conflict_choice`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(W,{$on:m?.conflictRememberChoice??p().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??p().conflictRememberChoice)}),type:`button`,children:(0,T.jsx)(G,{})})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`play_audio_in_video_previews`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,T.jsx)(W,{$on:m?.previewVideoAudio??p().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??p().previewVideoAudio)}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`autoplay_video_previews`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,T.jsx)(W,{$on:m?.previewVideoAutoplay??p().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??p().previewVideoAutoplay)}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`preview_panel_under_the_list`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,T.jsx)(W,{$on:Z.showImages??!0,onClick:()=>void $({defaultView:{...Z,showImages:!(Z.showImages??!0)}}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsx)(I,{children:(0,T.jsxs)(L,{children:[(0,T.jsxs)(B,{children:[(0,T.jsx)(z,{children:u(`columns`)}),(0,T.jsx)(_,{})]}),(0,T.jsx)(V,{children:u(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,T.jsx)(I,{children:(0,T.jsxs)(Di,{children:[Ke.map(e=>(0,T.jsxs)(Oi,{children:[(0,T.jsx)(`input`,{checked:(Z.columns??[]).includes(e.id),onChange:()=>void lo(e.id),type:`checkbox`}),(0,T.jsx)(`span`,{children:u(e.label)})]},e.id)),(0,T.jsxs)(Oi,{children:[(0,T.jsx)(`input`,{checked:(Z.columns??[]).includes(`linkTarget`),onChange:()=>void lo(`linkTarget`),type:`checkbox`}),(0,T.jsx)(`span`,{children:u(`link_target_after_the_name`)})]})]})})]}),(0,T.jsxs)(Li,{children:[u(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,T.jsx)(_,{}),` `,u(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,T.jsxs)(M,{ref:Q(`shortcuts`),children:[(0,T.jsx)(j,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>X({id:`shortcuts`,label:`shortcuts`})}),(0,T.jsxs)(N,{children:[Nn.map(({id:e,label:t,note:n})=>{let r=vo(e),i=D?.action===e,a=bo(e);return(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(t)}),(0,T.jsx)(V,{children:u(n)}),a.length>0&&(0,T.jsx)(Fi,{children:u(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(ki,{children:[r.map((t,n)=>(0,T.jsxs)(Ai,{$conflict:(yo.get(t)?.length??0)>1,$listening:i&&D.index===n,children:[(0,T.jsx)(ji,{onClick:()=>hn({action:e,index:n}),title:u(`click_to_record_this_shortcut_again`),type:`button`,children:i&&D.index===n?gn.length>0?`${St(gn)} + …`:u(`press_a_key`):St(t)}),(0,T.jsx)(Mi,{onClick:()=>So(e,n),title:u(`remove`),type:`button`,children:(0,T.jsx)(S,{size:9})})]},t+`-`+n)),r.length===0&&(0,T.jsx)(Ni,{children:u(`none`)}),(0,T.jsx)(Pi,{$listening:i&&D.index<0,onClick:()=>hn({action:e,index:-1}),title:u(`add`),type:`button`,children:i&&D.index<0?gn.length>0?`${St(gn)} + …`:u(`press_a_key`):(0,T.jsx)(C,{size:11})})]})})]},e)}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`reset`)}),(0,T.jsx)(V,{children:u(`back_to_the_default_combination_for_every_action`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(J,{onClick:()=>void $({shortcuts:Qe(at()),globalHotkey:null}),type:`button`,children:[(0,T.jsx)(b,{size:13}),u(`reset`)]})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`memory`),children:[(0,T.jsx)(j,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(Rr,{children:[(0,T.jsxs)(zr,{children:[(0,T.jsx)(z,{children:u(`process_memory`)}),(0,T.jsx)(U,{children:y?`${d(y.private)} · ${wr(y.private,y.available)}`:`—`})]}),(0,T.jsx)(kt,{duration:220,floor:2,height:6,radius:3,ratio:y?y.private/Math.max(y.available,1):0,tone:he(y?y.private/Math.max(y.available,1):0)}),(0,T.jsx)(V,{children:y?u(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:d(y.available),resident:d(y.workingSet)}):u(`reading_the_current_usage`)})]}),(0,T.jsxs)(Rr,{children:[(0,T.jsxs)(zr,{children:[(0,T.jsx)(z,{children:u(`managed_heap`)}),(0,T.jsx)(U,{children:y?`${d(y.managed)} · ${wr(y.managed,y.private)}`:`—`})]}),(0,T.jsx)(kt,{duration:220,floor:2,height:6,radius:3,ratio:y?y.managed/Math.max(y.private,1):0,tone:`var(--accent-secondary)`}),(0,T.jsx)(V,{children:u(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,T.jsxs)(Rr,{children:[(0,T.jsxs)(zr,{children:[(0,T.jsx)(z,{children:u(`native_and_runtime`)}),(0,T.jsx)(U,{children:y?`${d(Math.max(0,y.private-y.managed))} · ${wr(Math.max(0,y.private-y.managed),y.private)}`:`—`})]}),(0,T.jsx)(kt,{duration:220,floor:2,height:6,radius:3,ratio:y?Math.max(0,y.private-y.managed)/Math.max(y.private,1):0,tone:`var(--accent-primary)`}),(0,T.jsx)(V,{children:u(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`free_memory`)}),(0,T.jsx)(V,{children:u(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(J,{onClick:()=>void Be().then(Mt),type:`button`,children:[(0,T.jsx)(qt,{size:13}),u(`trim_now`)]})})]}),ga&&(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`release_webview_memory`)}),(0,T.jsx)(V,{children:u(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(J,{disabled:Ft,onClick:()=>{Lt(!0),Ge().finally(()=>Lt(!1))},type:`button`,children:[(0,T.jsx)(qt,{size:13}),u(`release_now`)]})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`automatic_trim`)}),(0,T.jsx)(V,{children:u(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(W,{$on:m?.memoryAutoTrim??p().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??p().memoryAutoTrim)}),type:`button`,children:(0,T.jsx)(G,{})})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`heap_threshold_mb`)}),(0,T.jsx)(V,{children:u(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(qr,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??p().memoryTrimThresholdMb})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`check_every_seconds`)}),(0,T.jsx)(V,{children:u(`seconds_between_background_memory_checks`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(qr,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??p().memoryTrimIntervalSeconds})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`trim_when_hidden_to_the_tray`)}),(0,T.jsx)(V,{children:u(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(W,{$on:m?.memoryTrimOnTray??p().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??p().memoryTrimOnTray)}),type:`button`,children:(0,T.jsx)(G,{})})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`overview`),children:[(0,T.jsx)(j,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>X({id:`overview`,label:`overview`})}),(0,T.jsx)(N,{children:(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`recent_items`)}),(0,T.jsx)(V,{children:u(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(K,{max:50,min:0,onChange:e=>void Co(Number(e.target.value)),type:`number`,value:m?.recentLimit??p().recentLimit})})]})})]}),(0,T.jsxs)(M,{ref:Q(`gallery`),children:[(0,T.jsx)(j,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>X({id:`gallery`,label:`gallery`})}),(0,T.jsxs)(N,{children:[(m?.galleryRoots??[]).map(e=>(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:pe(e)}),(0,T.jsx)(V,{children:e})]}),(0,T.jsx)(R,{children:(0,T.jsx)(Ii,{onClick:()=>void No((m?.galleryRoots??[]).filter(t=>t!==e)),title:u(`stop_scanning_this_folder`),type:`button`,children:(0,T.jsx)(S,{size:12})})})]},e)),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`scan_folders`)}),(0,T.jsx)(V,{children:(m?.galleryRoots??[]).length===0?u(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):u(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,T.jsx)(R,{children:(0,T.jsxs)(J,{onClick:()=>void Po(),type:`button`,children:[(0,T.jsx)(Bt,{size:13}),u(`choose_folder`)]})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`icons`),children:[(0,T.jsx)(j,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>X({id:`icons`,label:`icons`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`use_system_file_icons`)}),(0,T.jsx)(V,{children:u(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,T.jsx)(W,{$on:m?.systemIcons??p().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`use_custom_folder_icons`)}),(0,T.jsx)(V,{children:u(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,T.jsx)(W,{$on:m?.customFolderIcons??p().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:(0,T.jsx)(G,{})})]})]})]}),(0,T.jsxs)(M,{ref:Q(`extension-icons`),children:[(0,T.jsx)(j,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>X({id:`extension-icons`,label:`icons_by_extension`})}),(0,T.jsxs)(N,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:e}),(0,T.jsx)(V,{children:Kn(u,t)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(qn,{source:t}),(0,T.jsx)(Ii,{onClick:()=>void go(e,null),title:u(`remove_this_rule`),type:`button`,children:(0,T.jsx)(S,{size:12})})]})]},e)),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`add_a_rule`)}),(0,T.jsx)(V,{children:u(`extension_and_the_icon_to_draw_for_it`)})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)(K,{onChange:e=>g(e.target.value),placeholder:`.psd`,spellCheck:!1,value:ct}),(0,T.jsxs)(ri,{children:[(0,T.jsx)(Ii,{onClick:()=>Ot(e=>!e),title:u(`choose_the_icon`),type:`button`,children:(0,T.jsx)(qn,{source:vt})}),Dt&&(0,T.jsx)(mt,{allowDefault:!1,onClose:()=>Ot(!1),onPick:e=>{yt(e??`file`),Ot(!1)},value:vt})]}),(0,T.jsx)(Ii,{onClick:()=>void Fo(),title:u(`add_the_rule`),type:`button`,children:(0,T.jsx)(C,{size:13})})]})]})]})]}),(0,T.jsxs)(M,{ref:Q(`folder-index`),children:[(0,T.jsx)(j,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>X({id:`folder-index`,label:`folder_index`})}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,T.jsx)(V,{children:u(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,T.jsx)(W,{$on:m?.writeDirectoryIndex??p().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:(0,T.jsx)(G,{})})]}),(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`folder_size_lifetime`)}),(0,T.jsx)(V,{children:u(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,T.jsx)(R,{children:(0,T.jsx)(K,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??p().directoryIndexSizeDays})})]}),(0,T.jsxs)(nr,{children:[(0,T.jsxs)(rr,{children:[(0,T.jsx)(z,{children:u(`directory_index_blacklist`)}),(0,T.jsx)(V,{children:u(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,T.jsx)(_i,{children:(m?.directoryIndexBlacklist??[]).map(e=>(0,T.jsxs)(vi,{children:[(0,T.jsx)(yi,{"aria-label":u(`directory_index_blacklist_rule`),onBlur:Ua,onChange:t=>$n({from:e,value:t.target.value}),onFocus:()=>$n({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Ua()):e.key===`Escape`&&$n(null)},spellCheck:!1,value:Xn?.from===e?Xn.value:e}),(0,T.jsx)(Et,{onClick:()=>Ka(e),title:u(`remove`),type:`button`,children:(0,T.jsx)(S,{size:10})})]},e))}),(0,T.jsxs)(xi,{children:[(0,T.jsx)(Si,{"aria-label":u(`directory_index_blacklist_rule`),onChange:e=>Hr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Wa())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Vr}),(0,T.jsxs)(v,{onClick:Wa,type:`button`,children:[(0,T.jsx)(C,{size:13}),u(`add_the_rule`)]})]}),(0,T.jsxs)(bi,{children:[(0,T.jsxs)(v,{onClick:qa,type:`button`,children:[(0,T.jsx)(b,{size:13}),u(`restore_defaults`)]}),(0,T.jsxs)(v,{onClick:()=>void Ga(),type:`button`,children:[(0,T.jsx)(Bt,{size:13}),u(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??p().writeDirectoryIndex)&&(0,T.jsx)(At,{lineHeight:1.6,padding:`9px 11px`,size:11,children:Gn(u,e?.platform)})]}),(0,T.jsxs)(M,{ref:Q(`files`),children:[(0,T.jsx)(j,{note:`what_the_listings_include`,title:`files`}),(0,T.jsxs)(N,{children:[(0,T.jsxs)(I,{children:[(0,T.jsxs)(L,{children:[(0,T.jsx)(z,{children:u(`show_hidden_files`)}),(0,T.jsxs)(V,{children:[u(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),f?.overridden&&(0,T.jsx)(Yr,{disabled:ze,onClick:()=>void fo(null),type:`button`,children:u(`follow_system`)})]})]}),(0,T.jsxs)(R,{children:[(0,T.jsx)($r,{$on:f?.showHidden??!1,children:f?.overridden?Wn(u,f.showHidden):u(`follow_system`)}),(0,T.jsx)(W,{$on:f?.showHidden??!1,disabled:!f||ze,onClick:()=>void fo(!(f?.showHidden??!1)),title:u(`show_hidden_files`),type:`button`,children:(0,T.jsx)(G,{})})]})]}),(0,T.jsxs)(I,{children:[(0,T.jsx)(z,{children:u(`protected_operating_system_files`)}),(0,T.jsx)(U,{children:Wn(u,f?.showSystem)})]})]}),(0,T.jsx)(Li,{children:u(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,T.jsxs)(vr,{onClick:()=>bn(!0),type:`button`,children:[(0,T.jsx)(Qt,{size:13}),u(`open_source_attribution`)]})]}),(0,T.jsxs)(yr,{"aria-label":u(`settings_sections`),onWheel:Da,ref:xa,children:[(0,T.jsx)(br,{children:u(`sections`)}),(0,T.jsx)(xr,{children:A.map(({id:e,label:t})=>(0,T.jsxs)(Sr,{$active:Vi===e,"data-section":e,onClick:()=>Ta(e),type:`button`,children:[(0,T.jsx)(tr,{children:Bn[t]}),(0,T.jsx)(`span`,{children:u(t)})]},e))}),(0,T.jsx)(Cr,{children:u(`changes_are_saved_as_you_make_them`)})]}),yn&&(0,T.jsx)(w.Suspense,{fallback:null,children:(0,T.jsx)(An,{onClose:()=>bn(!1)})}),zi&&(0,T.jsx)(pt,{confirmLabel:u(`restore_defaults`),message:u(`restore_section_to_its_defaults`,{section:u(zi.label)}),onCancel:()=>X(null),onConfirm:()=>{let e=zi;X(null),Oa(e.id)},open:!0,title:u(`restore_defaults`)}),Y&&(0,on.createPortal)((0,T.jsx)(Dr,{children:(0,T.jsxs)(Or,{"aria-modal":`true`,role:`dialog`,children:[(0,T.jsxs)(kr,{children:[(0,T.jsx)(`h2`,{children:u(`software_update`)}),(0,T.jsx)(`p`,{children:q?.latest?u(`version_version`,{version:q.latest}):u(`preparing_the_update`)})]}),(0,T.jsx)(Ar,{children:u(`changelog`)}),Y.changelog?(0,T.jsx)(jr,{onClick:Nr,children:(0,T.jsx)(c,{source:Y.changelog})}):(0,T.jsx)(Mr,{children:Y.phase===`changelog`?u(`loading_the_changelog`):u(`the_changelog_could_not_be_loaded`)}),(0,T.jsxs)(Pr,{children:[(0,T.jsx)(`span`,{children:Tr(Y,u)}),(0,T.jsx)(`span`,{children:Er(Y)})]}),(0,T.jsx)(Fr,{children:(0,T.jsx)(Ir,{$percent:Math.max(0,Math.min(100,Y.percent))})}),Y.error&&(0,T.jsx)(H,{children:Y.error}),(0,T.jsxs)(Lr,{children:[(Y.phase===`changelog`||Y.phase===`downloading`)&&(0,T.jsxs)(J,{onClick:()=>void to(),type:`button`,children:[(0,T.jsx)(S,{size:13}),u(`cancel`)]}),Y.phase===`ready`&&(0,T.jsxs)(J,{onClick:()=>void no(),type:`button`,children:[(0,T.jsx)(Vt,{size:13}),u(`install_update`)]}),Y.phase===`installing`&&(0,T.jsxs)(J,{disabled:!0,type:`button`,children:[(0,T.jsx)(b,{size:13}),u(`installing`)]}),(Y.phase===`ready`||Y.phase===`error`||Y.phase===`cancelled`||Y.phase===`installing`)&&(0,T.jsxs)(J,{onClick:()=>Ri(null),type:`button`,children:[(0,T.jsx)(S,{size:13}),u(`close`)]})]})]})}),document.body)]})}function Un({approvalMinutes:e,denialSeconds:t}){let r=i(),[a,o]=(0,w.useState)([]),[s,c]=(0,w.useState)(!1),[l,ee]=(0,w.useState)(()=>Date.now());(0,w.useEffect)(()=>{let e=window.setInterval(()=>ee(Date.now()),1e3);return()=>window.clearInterval(e)},[]),(0,w.useEffect)(()=>{let e=()=>void Ie().then(o,()=>o([]));if(e(),n.available)return n.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,w.useEffect)(()=>{a.some(e=>e.expiresAt>0&&e.expiresAt<=l)&&Ie().then(o,()=>void 0)},[l,a]);let u=e=>{let t=Math.max(0,Math.ceil((e-l)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},te=async(e,t,n)=>{c(!0);try{o(await Ve(e,t,n))}finally{c(!1)}},ne=async()=>{if(window.confirm(r(`share_access_clear_devices_confirm`))){c(!0);try{o(await ze())}finally{c(!1)}}},re=async e=>{c(!0);try{o(await m(e))}finally{c(!1)}},ie=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_allowed`)} · ${r(`share_access_expired`)}`:r(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_denied`)} · ${r(`share_access_expired`)}`:r(`share_access_denied`),ae=a.filter(e=>e.state===`allowed`||e.state===`denied`),oe=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,T.jsxs)(Br,{children:[ae.length>0&&(0,T.jsxs)(Hr,{children:[(0,T.jsxs)(F,{children:[r(`devices`),` · `,ae.length]}),(0,T.jsx)(Gr,{disabled:s,onClick:()=>void ne(),title:r(`share_access_clear_devices`),type:`button`,children:(0,T.jsx)(Pt,{size:13})})]}),ae.length===0&&(0,T.jsx)(Vr,{children:r(`share_access_no_devices`)}),ae.map(n=>(0,T.jsxs)(Ur,{children:[(0,T.jsxs)(Kr,{children:[(0,T.jsx)(P,{children:n.name||n.address||n.id}),(0,T.jsxs)(F,{children:[n.address,n.address?` · `:``,r(`share_access_last_seen`),`: `,new Date(n.lastSeen).toLocaleString()]}),(0,T.jsxs)(F,{title:oe(n),children:[ie(n),` · `,n.expiresAt===0?r(`share_access_forever`):r(`share_access_expires_in`,{time:u(n.expiresAt)})]})]}),(0,T.jsxs)(Wr,{children:[(0,T.jsx)(_t,{disabled:s,onChange:e=>{let[t,r]=e.split(`:`);te(n.id,t,r===`forever`)},options:[{value:`allowed:timed`,label:r(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:r(`share_access_allow_forever`)},{value:`denied:timed`,label:r(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:r(`share_access_block_forever`)}],value:n.state===`allowed`?n.expiresAt===0?`allowed:forever`:`allowed:timed`:n.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,T.jsx)(Gr,{disabled:s,onClick:()=>void re(n.id),title:r(`remove`),type:`button`,children:(0,T.jsx)(Pt,{size:13})})]})]},n.id))]})}function Wn(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function Gn(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function Kn(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function qn({source:e}){let t=Me(e.startsWith(`file:`)?e.slice(5):null);return(0,T.jsx)(Y,{children:t?(0,T.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,T.jsx)(ct,{name:e,size:16})})}function Jn({path:e,active:t,onSelect:n,onRemove:r}){let a=i(),o=le(e),s=f(o?null:e),c=o?e:s,l=st(e.split(/[?#]/)[0]);return(0,T.jsxs)(fi,{children:[(0,T.jsxs)(di,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,T.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,T.jsx)(`img`,{alt:``,src:c})),l&&(0,T.jsx)(mi,{children:(0,T.jsx)(It,{size:11})})]}),(0,T.jsx)(pi,{onClick:r,title:a(`remove`),type:`button`,children:(0,T.jsx)(S,{size:9})})]})}function Yn({value:e,options:t,onChange:n,disabled:r}){let a=i(),[o,s]=(0,w.useState)(null),c=(0,w.useRef)(null);return(0,w.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(q,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,T.jsx)(`span`,{children:Xn(a,e)}),(0,T.jsx)(ei,{children:(0,T.jsx)(nn,{size:11})})]}),o&&(0,on.createPortal)((0,T.jsx)(ti,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,T.jsxs)(ni,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),s(null)},role:`option`,type:`button`,children:[(0,T.jsx)(`span`,{children:Xn(a,t)}),t===e&&(0,T.jsx)(jt,{size:11})]},t))}),document.body)]})}function Xn(e,t){return t===Rn?e(`system_default`):zn[t]??t}function j({title:e,note:t,global:n=!1,onReset:r}){let a=i();return(0,T.jsxs)($n,{children:[(0,T.jsxs)(`h2`,{children:[(0,T.jsx)(tr,{children:Bn[e]}),a(e),n&&(0,T.jsx)(_,{})]}),(0,T.jsx)(`p`,{children:a(t)}),r&&(0,T.jsx)(er,{"aria-label":a(`restore_defaults`),onClick:r,title:a(`restore_defaults`),type:`button`,children:(0,T.jsx)(b,{size:12})})]})}var Zn=e.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,Qn=e.div`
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
`,$n=e.header`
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
`,er=e.button`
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
`,tr=e.i`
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
    ${en}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,nr=e.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,rr=e.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,ir=e.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,ar=e.button`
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
`,or=e.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,sr=e.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,cr=e.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,lr=e.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,ur=e.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,dr=e.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,fr=e.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,pr=e.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,mr=e(Et)`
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
`,hr=e.button`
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
`,gr=e.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,_r=e(g)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,vr=e.button`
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
`,yr=e.nav`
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
`,br=e.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${Dt}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,xr=e.div`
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
`,Sr=e.button`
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
`,Cr=e.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function wr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Tr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function Er(e){return e.total>0?`${d(e.downloaded)} / ${d(e.total)}`:e.downloaded>0?d(e.downloaded):``}var Dr=e.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Or=e.div`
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
`,kr=e.div`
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
`,Ar=e.span`
    margin-top: 4px;
    ${Dt}
`,jr=e.div`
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
`,Mr=e.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Nr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),se(t.href))}var Pr=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Fr=e.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Ir=e.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Lr=e.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Rr=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,zr=e.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Br=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Vr=e.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,Hr=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,Ur=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Wr=e.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,Gr=e(Et)`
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
`,Kr=e.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,P=e.span`
    color: var(--text-primary);
    font-size: 12px;
`,F=e.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,qr=e(g)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,Jr=e(g)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,I=e.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,L=e.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,R=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,z=e.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,B=e.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,V=e.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,H=e.span`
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
`,U=e.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,Yr=e.button`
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
`,Xr=e(g)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,Zr=e(v)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,Qr=e.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,$r=e.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,W=e.button`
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
`,G=e.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,K=e(g)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,q=e.button`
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
`,ei=e.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,ti=e.div`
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
`,ni=e.button`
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
`,ri=e.span`
    position: relative;
    display: inline-flex;
`,ii=e.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,ai=e.button`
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
`,oi=e(yt)`
    width: 150px;
`,si=e.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,ci=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,li=e.span`
    ${Dt}
    letter-spacing: 0.1em;
`,ui=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,di=e.button`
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
`,fi=e.div`
    position: relative;
    width: 102px;
    height: 58px;
`,pi=e.button`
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
`,mi=e.span`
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
`,hi=e.button`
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
`,gi=e.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,_i=e.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,vi=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,yi=e.input`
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
`,bi=e.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,xi=e.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Si=e(h)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Ci=e.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,wi=e.button`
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
`,Ti=e(g)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Ei=e.div`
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
`,Di=e.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Oi=e.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,ki=e.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Ai=e.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,ji=e.button`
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
`,Mi=e.button`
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
`,Ni=e.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Pi=e.button`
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
`,Fi=e.span`
    font-size: 10px;
    color: #fbbf24;
`,J=e(v)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Ii=e.button`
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
`,Y=e.span`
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
`,Li=e.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`;export{Hn as SettingsView};