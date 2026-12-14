const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-DbthycNR.js","assets/panel-AAnf0LTj.js","assets/scrollbars-BSfqfeHm.js","assets/scrollbars-BTXygTQ6.css","assets/dialog-DD1P8tdk.js"])))=>i.map(i=>d[i]);
import{$t as e,Bt as t,D as n,Dt as r,F as i,G as a,Gt as o,It as s,J as c,Jt as l,Kt as ee,L as u,Nt as te,O as ne,Rt as re,St as d,T as ie,Tt as f,Ut as ae,V as oe,Vt as se,Wt as ce,Xt as le,Y as ue,Yt as de,Z as fe,Zt as pe,_n as p,cn as me,ct as m,ft as he,gn as ge,it as _e,k as h,ln as ve,lt as g,mt as ye,ot as be,pn as _,pt as xe,q as Se,qt as Ce,r as we,s as Te,st as Ee,t as De,un as v,ut as Oe,v as ke,vn as Ae,vt as je,wt as y,xn as Me,xt as Ne,yt as Pe}from"./panel-AAnf0LTj.js";import{At as Fe,Bt as Ie,Dt as b,Ft as Le,G as Re,J as ze,Pt as Be,St as Ve,Tt as He,U as Ue,Ut as We,Y as Ge,Yt as Ke,_t as qe,ct as Je,d as Ye,dt as Xe,et as Ze,ft as Qe,gt as $e,ht as et,i as x,it as tt,lt as S,o as nt,pt as rt,q as C,s as it,tt as w,y as at}from"./scrollbars-BSfqfeHm.js";import{B as ot,H as st,K as ct,L as T,N as lt,R as ut,V as dt,W as ft,X as pt,ct as mt,d as ht,i as gt,q as _t,st as vt,tt as yt,z as bt}from"./files-BA5w9dDB.js";import{A as xt,C as St,F as Ct,I as wt,L as Tt,M as Et,N as Dt,P as Ot,a as kt,b as At,d as jt,i as Mt,j as Nt,k as Pt,t as Ft,x as It,y as Lt}from"./main-CLwWTO9-.js";import{A as Rt,B as zt,F as Bt,I as Vt,J as Ht,K as Ut,M as Wt,P as Gt,V as Kt,W as qt,X as Jt,Y as Yt,a as Xt,b as Zt,c as Qt,g as $t,h as en,i as tn,j as nn,l as rn,n as an,v as on,x as sn}from"./share-89aqgbbB.js";import{t as cn}from"./textSearch-DBinxMzq.js";var E=Me(Ae(),1),ln=Ke();async function un(){return _.available?(await _.request(`app.tags`)).tags:[]}async function dn(e){return!_.available||!e?!1:(await _.request(`app.tags.delete`,{name:e})).ok}async function fn(e,t){return!_.available||!e?[]:(await _.request(`app.tags.create`,{name:e,color:t})).tags}async function pn(e,t){return!_.available||!e?!1:(await _.request(`app.tags.color`,{name:e,color:t})).ok}async function mn(e,t){return!_.available||!e||!t?!1:(await _.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var D=v(),O=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],hn=5256e3,k=1;function gn({minutes:e,disabled:t,onChange:n}){let r=ve(),[i,a]=(0,E.useState)(()=>_n(e)),[o,s]=(0,E.useState)(()=>vn(e,_n(e))),[c,l]=(0,E.useState)(!1);(0,E.useEffect)(()=>{if(c)return;let t=_n(e);a(t),s(vn(e,t))},[e,c]);let ee=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(hn,Math.max(k,r*e.minutes)))};return(0,D.jsxs)(yn,{children:[(0,D.jsx)(bn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(hn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),ee(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,D.jsx)(Ue,{disabled:t,onChange:e=>{let t=O.find(t=>t.id===e)??O[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),ee(t,r)},options:O.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function _n(e){for(let t=O.length-1;t>=0;t--)if(e%O[t].minutes===0)return O[t];return O[0]}function vn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var yn=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,bn=p(C)`
    width: 72px;
    font-size: 12px;
`;function xn({value:e,fonts:t,defaultLabel:r,sample:i,disabled:a,onChange:o}){let s=ve(),[c,l]=(0,E.useState)(null),[ee,u]=(0,E.useState)(``),te=(0,E.useRef)(null),ne=(0,E.useRef)(null),re=(0,E.useMemo)(()=>{let e=ee.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,ee]);Xe(te,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,E.useEffect)(()=>{c&&ne.current?.focus()},[c]);let d=()=>{if(c){l(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;u(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},ie=e=>{o(e),l(null)};return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(Sn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:d,ref:te,type:`button`,children:[(0,D.jsx)(Cn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??r}),(0,D.jsx)(wn,{children:`▾`})]}),c&&(0,ln.createPortal)((0,D.jsxs)(Tn,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,D.jsxs)(En,{children:[(0,D.jsx)(f,{size:12}),(0,D.jsx)(A,{onChange:e=>u(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:ee})]}),(0,D.jsxs)(Dn,{children:[(0,D.jsxs)(On,{$active:!e,"aria-selected":!e,onClick:()=>ie(null),role:`option`,type:`button`,children:[(0,D.jsxs)(An,{children:[r,` `,(0,D.jsx)(Mn,{children:s(`default_2`)})]}),!e&&(0,D.jsx)(n,{size:11})]}),re.map(t=>(0,D.jsxs)(On,{$active:e===t,"aria-selected":e===t,onClick:()=>ie(t),role:`option`,type:`button`,children:[(0,D.jsxs)(kn,{children:[(0,D.jsx)(An,{children:t}),(0,D.jsx)(jn,{style:{fontFamily:`"${t}"`},children:i})]}),e===t&&(0,D.jsx)(n,{size:11})]},t)),re.length===0&&(0,D.jsx)(Nn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var Sn=p.button`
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
`,Cn=p.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,wn=p.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,Tn=p.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${Te}
`,En=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,A=p.input`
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
`,Dn=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,On=p.button`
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
`,kn=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,An=p.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jn=p.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mn=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,Nn=p.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Pn=(0,E.lazy)(()=>Ft(()=>import(`./AttributionDialog-DbthycNR.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3,4]))),Fn=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],In=`globalHotkey`,Ln=[...Fn,{id:In,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],Rn=`en`,zn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Bn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Vn=new Date(2026,10,5,16,8).getTime(),Hn=`system`,Un={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},j=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Wn={application:(0,D.jsx)(fe,{size:13}),share_access:(0,D.jsx)(r,{size:13}),startup:(0,D.jsx)(Ne,{size:13}),fonts:(0,D.jsx)(ue,{size:13}),time_format:(0,D.jsx)(h,{size:13}),updates:(0,D.jsx)(y,{size:13}),colors:(0,D.jsx)(ye,{size:13}),background:(0,D.jsx)(Pe,{size:13}),safety:(0,D.jsx)(g,{size:13}),tags:(0,D.jsx)(te,{size:13}),files_view:(0,D.jsx)(m,{size:13}),context_menu:(0,D.jsx)(Oe,{size:13}),shortcuts:(0,D.jsx)(be,{size:13}),memory:(0,D.jsx)(u,{size:13}),overview:(0,D.jsx)(he,{size:13}),gallery:(0,D.jsx)(ie,{size:13}),icons:(0,D.jsx)(_e,{size:13}),icons_by_extension:(0,D.jsx)(Se,{size:13}),folder_index:(0,D.jsx)(xe,{size:13}),files:(0,D.jsx)(a,{size:13})},Gn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function Kn({appInfo:r,focusSection:a,onSettingsChanged:u,find:te,onSearchMatches:ie}){let f=ve(),[ue,p]=(0,E.useState)([]),[m,he]=(0,E.useState)(null),[ge,_e]=(0,E.useState)(!1),[h,g]=(0,E.useState)(null),ye=e($e(h?.themeMode)),[be,_]=(0,E.useState)(``),[Se,we]=(0,E.useState)(`file`),[Te,De]=(0,E.useState)(!1),[v,Oe]=(0,E.useState)(null),[Ae,Me]=(0,E.useState)(!1),[Pe,Le]=(0,E.useState)(Pt),[Re,ze]=(0,E.useState)(!1),[Ke,Xe]=(0,E.useState)(null),[S,C]=(0,E.useState)(null),[mt,vt]=(0,E.useState)(null),[Ft,Vt]=(0,E.useState)(!1),[en,rn]=(0,E.useState)(null),[an,on]=(0,E.useState)(!1),[O,hn]=(0,E.useState)(null),[k,_n]=(0,E.useState)(null),[vn,yn]=(0,E.useState)(``),[bn,Sn]=(0,E.useState)(!1),[Cn,wn]=(0,E.useState)([]),[Tn,En]=(0,E.useState)(null),[A,Dn]=(0,E.useState)(!1),[On,kn]=(0,E.useState)(null),[An,jn]=(0,E.useState)(``),[Mn,Nn]=(0,E.useState)(Lt),[Fn,Un]=(0,E.useState)(null),[Kn,er]=(0,E.useState)(null),[rr,ir]=(0,E.useState)(``),[Wr,Gr]=(0,E.useState)(``),[Kr,qr]=(0,E.useState)(null),[Jr,Yr]=(0,E.useState)({}),[F,Xr]=(0,E.useState)(null),[I,ai]=(0,E.useState)(null),[oi,si]=(0,E.useState)(!1),[ci,vi]=(0,E.useState)(null),[q,Hi]=(0,E.useState)(null),[Xi,Y]=(0,E.useState)(null),Zi=(0,E.useRef)(!1),[Qi,$i]=(0,E.useState)(j[0].id),[ea,ta]=(0,E.useState)([]),[na,ra]=(0,E.useState)(null),[ia,aa]=(0,E.useState)(``),[oa,sa]=(0,E.useState)(!1),[ca,la]=(0,E.useState)(null),[ua,da]=(0,E.useState)(null),[fa,pa]=(0,E.useState)(``),[ma,ha]=(0,E.useState)(null),[ga,_a]=(0,E.useState)(null),[va,ya]=(0,E.useState)(null),[ba,xa]=(0,E.useState)(!1),[Sa,Ca]=(0,E.useState)(``),wa=(0,E.useRef)(null),Ta=(0,E.useRef)({}),X=h?.defaultView??gt(),Ea=h?.themePresets??[],Z=r?.platform===`windows`,Da=new Set(h?.contextMenuHidden??[]),Oa=nn(Z),ka=Oa.filter(e=>e.scope!==`folder`&&!Da.has(e.id)),Aa=Z?S?S.registered&&S.pathMatches:!1:h?.archiveHandler??T().archiveHandler,ja=S?.registered??h?.archiveHandler??T().archiveHandler,Ma=Z?mt?mt.registered&&mt.pathMatches:!1:h?.defaultFileManager??T().defaultFileManager,Na=Z?Pe.registered&&Pe.pathMatches:h?.linksEnabled??T().linksEnabled;cn(wa,te??null,`section`,ie??(()=>void 0),[h]),(0,E.useEffect)(()=>{let e=wa.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect().top;if(e.scrollTop+e.clientHeight>=e.scrollHeight-8){$i(j[j.length-1].id);return}let n=t+110,r=j[0].id;for(let{id:e}of j){let t=Ta.current[e];t&&t.getBoundingClientRect().top<=n&&(r=e)}$i(r)};return t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[]);let Q=e=>t=>{Ta.current[e]=t},Pa=(0,E.useRef)(null),Fa=(0,E.useRef)(null),Ia=(0,E.useRef)(0),La=()=>{if(Ia.current!==0)return;let e=()=>{let t=wa.current;if(!t||!Fa.current){Ia.current=0;return}let n=Math.min(Fa.current.top,t.scrollHeight-t.clientHeight),r=n-t.scrollTop;if(Math.abs(r)<.5){t.scrollTo({top:n,behavior:`instant`}),Fa.current=null,Ia.current=0;return}let i=Math.min(Math.abs(r)*.2,140);t.scrollTo({top:t.scrollTop+Math.sign(r)*i,behavior:`instant`}),Ia.current=requestAnimationFrame(e)};Ia.current=requestAnimationFrame(e)},Ra=e=>{let t=wa.current,n=Ta.current[e];t&&n&&(Fa.current={index:j.findIndex(t=>t.id===e),top:t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top},$i(e),La())};(0,E.useEffect)(()=>{let e=Pa.current,t=e?.querySelector(`[data-section="${Qi}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[Qi]),(0,E.useEffect)(()=>{let e=wa.current;if(!e)return;let t=()=>{Fa.current=null};return e.addEventListener(`wheel`,t,{passive:!0}),e.addEventListener(`pointerdown`,t,{passive:!0}),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,t),cancelAnimationFrame(Ia.current)}},[]);let za=(0,E.useRef)(0),Ba=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<za.current)return;za.current=r+220;let i=Fa.current?.index??j.findIndex(e=>e.id===Qi),a=Math.min(Math.max((i<0?0:i)+t,0),j.length-1);a!==(i<0?0:i)&&Ra(j[a].id)};(0,E.useEffect)(()=>{a&&Ra(a)},[a]),(0,E.useEffect)(()=>{me().then(e=>p(e.available),()=>p([]))},[]),(0,E.useEffect)(()=>{kt().then(ta,()=>ta([]))},[]),(0,E.useEffect)(()=>{Et().then(_a,()=>_a(null))},[]),(0,E.useEffect)(()=>{ae().then(ai,()=>void 0)},[]),(0,E.useEffect)(()=>{ht().then(he,()=>he(null)),st().then(g,()=>g(null)),Nt().then(Le,()=>Le(Pt)),ut().then(C,()=>C(null)),bt().then(vt,()=>vt(null)),un().then(wn,()=>wn([]))},[]),(0,E.useEffect)(()=>{let e=()=>void xt().then(Oe,()=>Oe(null));e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!h)return;let t={...h,...e};Object.keys(e).every(e=>t[e]===h[e])||(g(t),yt(),g(await ct(t)),u())},Va=async e=>{if(!h)return;if(e===`startup`){await Ko(`none`),await $({startHidden:!1});return}let t=Gn[e];if(!t?.length)return;let n=await dt(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Ha=e=>e?h?.backgroundLooks[e]??null:null,Ua=e=>{let t=Ha(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},Wa=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Ga=e=>{h&&$({backgroundSource:e,backgroundLooks:Wa(h),...Ua(e)})},Ka=e=>{h&&$({...e,backgroundLooks:Wa({...h,...e})})},qa=()=>{if(!h)return;let e={...h.backgroundLooks};h.backgroundSource&&delete e[h.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Ja=async e=>{let t=await Gt(e);if(!t||!h)return;let n=h.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:Wa(h),...Ua(r)})},Ya=async()=>{let e=Sa.trim();if(!h||!Be(e))return;let t=h.backgroundCustom,n=`url:${e}`;Ca(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:Wa(h),...Ua(n)})},Xa=e=>{if(!h)return;let t=h.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:h.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:Wa(h),...Ua(null)}:{}})},Za=async()=>{if(!h)return;let e=await Bt();if(!e)return;let t=r?.platform===`windows`?`\\`:`/`,n=`${e.replace(/[\\/]+$/,``)}${t}**`;h.protectedPaths.includes(n)||await $({protectedPaths:[...h.protectedPaths,n]})},Qa=()=>{let e=rr.trim();h&&e&&!h.protectedPaths.includes(e)&&(ir(``),$({protectedPaths:[...h.protectedPaths,e]}))},$a=()=>{if(!h||!Fn)return;let e=Fn.value.trim(),t=Fn.from;Un(null),e.length!==0&&e!==t&&$({protectedPaths:h.protectedPaths.map(n=>n===t?e:n)})},eo=e=>{h&&$({protectedPaths:h.protectedPaths.filter(t=>t!==e)})},to=async()=>{let e=await ot();e.length>0&&await $({protectedPaths:e})},no=()=>{if(!h||!Kn)return;let e=Kn.value.trim(),t=Kn.from;er(null),e&&e!==t&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.map(n=>n===t?e:n)})},ro=()=>{let e=Wr.trim();h&&e&&!h.directoryIndexBlacklist.includes(e)&&(Gr(``),$({directoryIndexBlacklist:[...h.directoryIndexBlacklist,e]}))},io=async()=>{if(!h)return;let e=await Bt();if(!e)return;let t=r?.platform===`windows`?`\\`:`/`,n=`${e.replace(/[\\/]+$/,``)}${t}**`;h.directoryIndexBlacklist.includes(n)||await $({directoryIndexBlacklist:[...h.directoryIndexBlacklist,n]})},ao=e=>{h&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.filter(t=>t!==e)})},oo=async()=>{let e=await dt();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},so=()=>{if(!h||Kr===null)return;let e=Kr.trim()||T().timeFormatPattern;qr(null),e!==h.timeFormatPattern&&$({timeFormatPattern:e})},co=et(h?.accentColor,Qe),lo=et(h?.secondaryColor,rt),uo=(e,t)=>{h&&(It(e),It(t),$({accentColor:e,secondaryColor:t}))},fo=async()=>{si(!0),vi(null);try{ai(await se())}catch{vi(f(`could_not_check_for_updates`))}finally{si(!1)}},po=async()=>{Zi.current=!1,vi(null),Hi({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await le();e.ok||mo(e.error??``)}catch(e){mo(He(e))}},mo=e=>Hi(t=>t&&{...t,phase:`error`,error:e}),ho=()=>{Hi(null),t().catch(e=>vi(He(e)))},go=async()=>{Hi(e=>e&&{...e,phase:`installing`});try{let e=await ce();e.ok||mo(e.error??f(`the_update_failed`))}catch(e){mo(He(e))}};(0,E.useEffect)(()=>ee(e=>Hi(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,E.useEffect)(()=>o(e=>Hi(t=>t&&{...t,changelog:e.text})),[]),(0,E.useEffect)(()=>{q?.phase!==`ready`||Zi.current||(Zi.current=!0,go())},[q?.phase]);let _o=async()=>{if(!h||!F)return;let e=F.name.trim()||`${F.accent.toUpperCase()} / ${F.secondary.toUpperCase()}`,t=[...h.themePresets,{name:e,accent:F.accent,secondary:F.secondary}];Xr(null),await $({themePresets:t})},vo=async e=>{h&&await $({themePresets:h.themePresets.filter((t,n)=>n!==e)})},yo=async()=>{let e=An.trim();if(e&&!A){Dn(!0),kn(null);try{wn(await fn(e,Mn)),jn(``)}catch{kn(f(`could_not_add_the_tag`))}finally{Dn(!1)}}},bo=async(e,t)=>{wn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await pn(e,t)||kn(f(`could_not_change_the_tag_s_color`))},xo=async e=>{if(A)return;Dn(!0),kn(null);let t=await dn(e);wn(await un()),t||kn(`"${e}" is still used by a folder whose index could not be updated.`),Dn(!1)},So=async()=>{let e=Tn;if(!e||A)return;let t=e.value.trim();t.length===0||t===e.name?En(null):(Dn(!0),kn(null),await mn(e.name,t)?(wn(await un()),En(null)):kn(`Could not rename "${e.name}".`),Dn(!1))},Co=async e=>{let t=new Set(X.columns??gt().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=at.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},wo=async e=>{if(!h)return;let t=h.contextMenuHidden.includes(e)?h.contextMenuHidden.filter(t=>t!==e):[...h.contextMenuHidden,e];await $({contextMenuHidden:t})},To=async()=>{if(Re)return;let e=!Na;ze(!0),Xe(null);try{let t=await Ct(e),n=t.registered&&t.pathMatches;Le(t),g(e=>e&&{...e,linksEnabled:n}),u(),n!==e&&Xe(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Xe(`The request to Windows failed. Try again.`)}finally{ze(!1)}},Eo=async e=>{if(!ge){_e(!0);try{he(await lt(e)),u()}finally{_e(!1)}}},Do=async()=>{if(an||!h)return;let e=!Ma;on(!0),hn(null);try{let t=await _t(e);vt(t);let n=Z?t.registered&&t.pathMatches:e;g(e=>e&&{...e,defaultFileManager:n}),u(),Z&&n!==e&&hn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{hn(`The request to Windows failed. Try again.`)}finally{on(!1)}},Oo=async()=>{if(!Ft){Vt(!0),rn(null);try{let e=await ft();C(e);let t=e.registered&&e.pathMatches;g(e=>e&&{...e,archiveHandler:t}),u(),t||rn(`Windows did not accept the archive registration. Try again.`)}catch{rn(`The request to Windows failed. Try again.`)}finally{Vt(!1)}}},ko=async()=>{if(!Ft){Vt(!0),rn(null);try{let e=await pt();C(e),g(e=>e&&{...e,archiveHandler:!1}),u(),e.registered&&rn(`The registration is still there. Try turning it off again.`)}catch{rn(`The request to Windows failed. Try again.`)}finally{Vt(!1)}}},Ao=async(e,t)=>{if(!h)return;let n={...h.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,E.useEffect)(()=>{tn().then(la,()=>void 0)},[]);let jo=Ut(h?.shortcuts),Mo=e=>e===In?Ht(h?.globalHotkey):jo[e],No=(0,E.useMemo)(()=>{let e=new Map;for(let{id:t}of Ln)for(let n of t===In?Ht(h?.globalHotkey):jo[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[jo,h?.globalHotkey]),Po=e=>{let t=new Set;for(let n of Mo(e))for(let r of No.get(n)??[]){if(r===e)continue;let n=Ln.find(e=>e.id===r);n&&t.add(f(n.label))}return[...t]},Fo=(e,t)=>{$(e===In?{globalHotkey:t.length>0?Yt(t):null}:{shortcuts:{...h?.shortcuts,[e]:Yt(t)}})},Io=(e,t)=>{let n=[...Mo(e)];n.splice(t,1),Fo(e,n)};(0,E.useEffect)(()=>{if(!k)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Mo(k.action)];k.index>=0?t[k.index]=e:t.includes(e)||t.push(e),_n(null),yn(``),Fo(k.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){_n(null),yn(``);return}if(e(n.key)){k.action===`openInNewTab`?t(zt(n)):yn(zt(n));return}let r=zt(n);r&&t(r)},r=t=>{e(t.key)&&yn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[k,h]);let Lo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},Ro=(e,t)=>{let n=t??Jr[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};Yr(t=>({...t,[e]:void 0})),$(i)},zo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;ra(null),await $({sharePortMode:`custom`,sharePort:n}),await sn(n,`custom`)},Bo=async e=>{let t=e===`custom`,n=t?h?.sharePort??T().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await sn(n,t?`custom`:`random`)};(0,E.useEffect)(()=>{Xt().then(sa,()=>void 0)},[]);let Vo=async()=>{ia.length!==0&&(sa(await Zt(ia)),aa(``))},Ho=async()=>{sa(await Zt(null))},Uo=async()=>{let e=await Gt([`.pfx`,`.p12`]);e&&(da(e),pa(``),ha(null))},Wo=async()=>{if(ua)try{la(await Qt(ua,fa.length>0?fa:null)),da(null),pa(``),ha(null)}catch(e){ha(He(e))}},Go=async()=>{try{la(await $t()),ha(null)}catch(e){ha(He(e))}},Ko=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;xa(!0),ya(null);try{let e=await wt(t);_a(e),ya(e.error),e.error||await $({startupMode:t})}finally{xa(!1)}},qo=async e=>{await $({galleryRoots:e.length>0?e:null})},Jo=async()=>{let e=await Bt(),t=h?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await qo([...t,e])},Yo=async()=>{let e=be.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await Ao(e,Se),_(``))},Xo=async(e,t)=>{let n={...h?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return h?(0,D.jsxs)(tr,{children:[(0,D.jsxs)(nr,{ref:wa,children:[(0,D.jsxs)(N,{ref:Q(`application`),children:[(0,D.jsx)(M,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>Y({id:`application`,label:`application`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsx)(B,{children:f(`version`)}),(0,D.jsx)(W,{children:r?`v${r.version}`:`—`})]}),(0,D.jsxs)(L,{children:[(0,D.jsx)(B,{children:f(`platform`)}),(0,D.jsx)(W,{children:r?.platform??`—`})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`language`)}),(0,D.jsx)(H,{children:f(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)($n,{disabled:!h,onChange:e=>void $({language:e}),options:[Hn,...ue.length>0?ue:[Rn]],value:h?.language??Rn})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`picker_window_size`)}),(0,D.jsx)(H,{children:f(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ii,{inputMode:`numeric`,onBlur:e=>Ro(`width`,e.currentTarget.value),onChange:e=>Yr(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Jr.width??String(h?.pickerWindowWidth??T().pickerWindowWidth)}),(0,D.jsx)(W,{children:`×`}),(0,D.jsx)(ii,{inputMode:`numeric`,onBlur:e=>Ro(`height`,e.currentTarget.value),onChange:e=>Yr(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Jr.height??String(h?.pickerWindowHeight??T().pickerWindowHeight)})]})]}),Z&&(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`windows_properties`)}),(0,D.jsx)(H,{children:f(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(G,{$on:h?.systemPropertiesSheet??T().systemPropertiesSheet,disabled:!h,onClick:()=>void $({systemPropertiesSheet:!h?.systemPropertiesSheet}),type:`button`,children:(0,D.jsx)(K,{})})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`web_server_port`)}),(0,D.jsx)(H,{children:f(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(Ue,{disabled:!h,onChange:e=>void Bo(e),options:[{value:`random`,label:f(`random`)},{value:`custom`,label:f(`custom_port`)}],value:h?.sharePortMode??T().sharePortMode,width:160})})]}),h?.sharePortMode===`custom`&&(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`custom_port`)}),(0,D.jsx)(H,{children:f(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(ii,{inputMode:`numeric`,onBlur:e=>void zo(e.currentTarget.value),onChange:e=>ra(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:na??(h?.sharePort?String(h.sharePort):``)})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`link_paths`)}),(0,D.jsx)(H,{children:f(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(Ue,{disabled:!h,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:f(`relative`)},{value:`absolute`,label:f(`absolute`)}],value:h?.linkPathMode??T().linkPathMode,width:160})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`open_yafm_links`)}),(0,D.jsx)(H,{children:f(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Pe.registered&&!Pe.pathMatches&&(0,D.jsx)(U,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Pe.registeredPath??`?`})}),Ke&&(0,D.jsx)(U,{children:Ke})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ri,{$on:Na,children:f(Na?`active`:`off`)}),(0,D.jsx)(G,{$on:Na,disabled:Re,onClick:()=>void To(),title:f(Na?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,D.jsx)(K,{})})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`use_as_the_default_file_manager`)}),(0,D.jsx)(H,{children:f(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),mt?.registered&&!mt.pathMatches&&(0,D.jsx)(U,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:mt.registeredPath??`?`})}),O&&(0,D.jsx)(U,{children:O})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ri,{$on:Ma,children:f(Ma?`active`:`off`)}),(0,D.jsx)(G,{$on:Ma,disabled:!h||an,onClick:()=>void Do(),title:f(Ma?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,D.jsx)(K,{})})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`open_archives_with_this_app`)}),(0,D.jsx)(H,{children:f(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,D.jsx)(H,{children:f(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),S?.registered&&!S.pathMatches&&(0,D.jsx)(U,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:S.registeredPath??`?`})}),en&&(0,D.jsx)(U,{children:en})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ri,{$on:Aa,children:f(Aa?`active`:`off`)}),(0,D.jsxs)(J,{disabled:!h||Ft||Aa,onClick:()=>void Oo(),type:`button`,children:[(0,D.jsx)(ke,{size:13}),f(`register`)]}),r?.platform===`windows`&&(0,D.jsxs)(J,{onClick:()=>void de(`ms-settings:defaultapps`),type:`button`,children:[(0,D.jsx)(fe,{size:13}),f(`default_apps`)]}),(0,D.jsxs)(ti,{disabled:!h||Ft||!ja,onClick:()=>void ko(),type:`button`,children:[(0,D.jsx)(i,{size:13}),f(`unregister`)]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`reopen_the_tabs_that_were_open`)}),(0,D.jsx)(H,{children:f(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,D.jsx)(G,{$on:h?.restoreTabs??T().restoreTabs,disabled:!h,onClick:()=>void $({restoreTabs:!h?.restoreTabs}),type:`button`,children:(0,D.jsx)(K,{})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`share-access`),children:[(0,D.jsx)(M,{note:`share_access_note`,title:`share_access`,onReset:()=>Y({id:`share-access`,label:`share_access`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`share_access_require_approval`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`share_access_note`)})]}),(0,D.jsx)(G,{$on:h?.shareAccessEnabled??T().shareAccessEnabled,disabled:!h,onClick:()=>void $({shareAccessEnabled:!(h?.shareAccessEnabled??T().shareAccessEnabled)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsx)(R,{children:(0,D.jsx)(B,{children:f(`share_access_approval_minutes`)})}),(0,D.jsx)(z,{children:(0,D.jsx)(Zr,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:h?.shareApprovalMinutes??T().shareApprovalMinutes})})]}),(0,D.jsxs)(L,{children:[(0,D.jsx)(R,{children:(0,D.jsx)(B,{children:f(`share_access_denial_seconds`)})}),(0,D.jsx)(z,{children:(0,D.jsx)(Zr,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:h?.shareDenialSeconds??T().shareDenialSeconds})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(V,{children:(0,D.jsx)(B,{children:f(`password`)})}),(0,D.jsx)(H,{children:f(`share_access_password_note`)}),oa&&(0,D.jsx)(H,{children:f(`share_access_password_is_set`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(Qr,{autoComplete:`new-password`,onChange:e=>aa(e.target.value),placeholder:f(`password`),type:`password`,value:ia}),(0,D.jsxs)(J,{disabled:ia.length===0,onClick:()=>void Vo(),type:`button`,children:[(0,D.jsx)(n,{size:13}),f(`save`)]}),oa&&(0,D.jsxs)(ti,{onClick:()=>void Ho(),type:`button`,children:[(0,D.jsx)(i,{size:13}),f(`clear`)]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`share_access_https`)}),(0,D.jsx)(H,{children:f(`share_access_https_note`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ri,{$on:h?.shareHttps??T().shareHttps,children:h?.shareHttps?f(`active`):f(`off`)}),(0,D.jsx)(G,{$on:h?.shareHttps??T().shareHttps,disabled:!h,onClick:()=>void $({shareHttps:!(h?.shareHttps??T().shareHttps)}),title:h?.shareHttps?f(`share_access_https_off`):f(`share_access_https_on`),type:`button`,children:(0,D.jsx)(K,{})})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`share_access_certificate`)}),(0,D.jsx)(H,{children:ca?`${ca.subject} · ${f(`share_access_expires`)}: ${new Date(ca.expiresAt).toLocaleString()}`:f(`share_access_certificate_self_signed`)}),ca&&(0,D.jsx)(H,{children:ca.selfSigned?f(`share_access_certificate_self_signed`):f(`share_access_certificate_imported`)}),ma&&(0,D.jsx)(U,{children:ma})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(w,{onClick:()=>void Uo(),type:`button`,children:f(`share_access_import_certificate`)}),(0,D.jsx)(w,{onClick:()=>void Go(),type:`button`,children:f(`share_access_reset_certificate`)})]})]}),ua&&(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`password`)}),(0,D.jsx)(H,{children:ua})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(Qr,{autoComplete:`off`,onChange:e=>pa(e.target.value),placeholder:f(`password`),type:`password`,value:fa}),(0,D.jsx)(w,{onClick:()=>void Wo(),type:`button`,children:f(`ok`)}),(0,D.jsx)(w,{onClick:()=>da(null),type:`button`,children:f(`cancel`)})]})]}),(0,D.jsx)(L,{children:(0,D.jsxs)(R,{children:[(0,D.jsx)(V,{children:(0,D.jsx)(B,{children:f(`devices`)})}),(0,D.jsx)(H,{children:f(`share_access_devices_note`)})]})}),(0,D.jsx)(qn,{approvalMinutes:h?.shareApprovalMinutes??T().shareApprovalMinutes,denialSeconds:h?.shareDenialSeconds??T().shareDenialSeconds})]})]}),(0,D.jsxs)(N,{ref:Q(`startup`),children:[(0,D.jsx)(M,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>Y({id:`startup`,label:`startup`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`start_with_the_computer`)}),(0,D.jsx)(H,{children:f(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),va&&(0,D.jsx)(U,{children:va}),ga&&!ga.supported&&(0,D.jsx)(U,{children:f(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(Ue,{disabled:!h||ba||ga!==null&&!ga.supported,onChange:e=>void Ko(e),options:[{value:`none`,label:f(`none`)},{value:`shortcut`,label:f(`shortcut`)},{value:`task`,label:f(`scheduled_task`)}],value:ga?.mode??h?.startupMode??T().startupMode,width:170})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`start_hidden_in_the_tray`)}),(0,D.jsx)(H,{children:f(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(G,{$on:h?.startHidden??T().startHidden,disabled:!h,onClick:()=>void $({startHidden:!h?.startHidden}),type:`button`,children:(0,D.jsx)(K,{})})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`fonts`),children:[(0,D.jsx)(M,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>Y({id:`fonts`,label:`fonts`})}),(0,D.jsxs)(P,{children:[Mt.map(e=>(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(e.label)}),(0,D.jsx)(H,{children:f(`falls_back_to_font_until_another_family_is_chosen`,{font:f(e.fallback)})})]}),(0,D.jsx)(z,{children:(0,D.jsx)(xn,{defaultLabel:f(e.fallback),disabled:!h,fonts:ea,onChange:t=>void Xo(e.id,t),sample:e.sample,value:h?.fonts?.[e.id]??null})})]},e.id)),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`reset`)}),(0,D.jsx)(H,{children:f(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(J,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,D.jsx)(y,{size:13}),f(`reset`)]})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`time`),children:[(0,D.jsx)(M,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>Y({id:`time`,label:`time_format`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(or,{children:[(0,D.jsxs)(sr,{children:[(0,D.jsx)(B,{children:f(`format`)}),(0,D.jsx)(H,{children:f(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,D.jsx)(Oi,{children:Bn.map(e=>(0,D.jsx)(ki,{$active:(h?.timeFormat??T().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:f(e.label)},e.id))}),(h?.timeFormat??T().timeFormat)===`custom`&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ai,{"aria-label":f(`pattern`),onBlur:so,onChange:e=>qr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),so()):e.key===`Escape`&&qr(null)},spellCheck:!1,value:Kr??h?.timeFormatPattern??T().timeFormatPattern}),(0,D.jsx)(H,{children:f(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,D.jsxs)(ji,{children:[(0,D.jsx)(`span`,{children:f(`preview`)}),(0,D.jsx)(`code`,{children:Fe(Vn,h?.timeFormat,Kr??h?.timeFormatPattern)})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`relative_times`)}),(0,D.jsx)(H,{children:f(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ri,{$on:h?.relativeTime??T().relativeTime,children:h?.relativeTime??T().relativeTime?f(`active`):f(`off`)}),(0,D.jsx)(G,{$on:h?.relativeTime??T().relativeTime,disabled:!h,onClick:()=>void $({relativeTime:!(h?.relativeTime??T().relativeTime)}),title:f(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,D.jsx)(K,{})})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`switch_to_the_full_time_after`)}),(0,D.jsx)(H,{children:f(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(gn,{disabled:!(h?.relativeTime??T().relativeTime),minutes:h?.relativeTimeWindowMinutes??T().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`updates`),children:[(0,D.jsx)(M,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsx)(B,{children:f(`current_version`)}),(0,D.jsx)(W,{children:r?`v${r.version}`:`—`})]}),(0,D.jsxs)(L,{children:[(0,D.jsx)(B,{children:f(`latest_version`)}),(0,D.jsx)(W,{children:I?`v${I.latest}`:`—`})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:I?I.available?f(`version_version_is_available`,{version:I.latest}):f(`you_are_on_the_latest_version`):f(`not_checked_yet`)}),(0,D.jsx)(H,{children:I?.available?f(`the_installer_downloads_installs_itself_and_closes_the_app`):f(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,D.jsxs)(z,{children:[I?.available&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(J,{onClick:()=>void l(),type:`button`,children:[(0,D.jsx)(Ee,{size:13}),f(`open_release_page`)]}),Z&&(0,D.jsxs)(J,{disabled:q!==null,onClick:()=>void po(),type:`button`,children:[(0,D.jsx)(oe,{size:13}),f(`download_and_install`)]})]}),(0,D.jsxs)(J,{disabled:oi||q!==null,onClick:()=>void fo(),type:`button`,children:[(0,D.jsx)(y,{size:13}),f(oi?`checking`:`check_for_updates`)]}),(0,D.jsxs)(J,{onClick:()=>void Ce(),type:`button`,children:[(0,D.jsx)(c,{size:13}),f(`open_log_folder`)]}),(0,D.jsxs)(J,{onClick:()=>void Dt(),type:`button`,children:[(0,D.jsx)(c,{size:13}),f(`open_crash_dumps`)]})]})]}),ci&&(0,D.jsx)(L,{children:(0,D.jsx)(U,{children:ci})})]})]}),(0,D.jsxs)(N,{ref:Q(`colors`),children:[(0,D.jsx)(M,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>Y({id:`colors`,label:`colors`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(or,{children:[(0,D.jsxs)(sr,{children:[(0,D.jsx)(B,{children:f(`theme`)}),(0,D.jsx)(H,{children:f(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,D.jsx)(Oi,{children:zn.map(e=>(0,D.jsx)(ki,{$active:(h?.themeMode??T().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:f(e.label)},e.id))})]}),(0,D.jsxs)(or,{children:[(0,D.jsxs)(sr,{children:[(0,D.jsx)(B,{children:f(`presets`)}),(0,D.jsx)(H,{children:f(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,D.jsxs)(cr,{children:[Ye.map(e=>(0,D.jsxs)(lr,{$on:co.toLowerCase()===e.accent&&lo.toLowerCase()===e.secondary,onClick:()=>uo(e.accent,e.secondary),title:`${f(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,D.jsxs)(ur,{$accent:e.accent,$secondary:e.secondary,children:[(0,D.jsx)(dr,{}),(0,D.jsx)(fr,{}),(0,D.jsx)(pr,{style:{background:e.accent}}),(0,D.jsx)(mr,{style:{background:e.secondary}}),(0,D.jsx)(hr,{})]}),(0,D.jsx)(gr,{children:f(e.name)})]},e.name)),Ea.map((e,t)=>(0,D.jsxs)(_r,{children:[(0,D.jsxs)(lr,{$on:co.toLowerCase()===e.accent.toLowerCase()&&lo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>uo(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,D.jsxs)(ur,{$accent:e.accent,$secondary:e.secondary,children:[(0,D.jsx)(dr,{}),(0,D.jsx)(fr,{}),(0,D.jsx)(pr,{style:{background:e.accent}}),(0,D.jsx)(mr,{style:{background:e.secondary}}),(0,D.jsx)(hr,{})]}),(0,D.jsx)(gr,{children:e.name})]}),(0,D.jsx)(vr,{onClick:()=>void vo(t),title:f(`remove_preset`),type:`button`,children:(0,D.jsx)(i,{size:9})})]},`${e.name}-${t}`)),F?(0,D.jsxs)(br,{children:[(0,D.jsxs)(ur,{$accent:F.accent,$secondary:F.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,D.jsx)(dr,{}),(0,D.jsx)(fr,{}),(0,D.jsx)(pr,{style:{background:F.accent}}),(0,D.jsx)(mr,{style:{background:F.secondary}}),(0,D.jsx)(hr,{})]}),(0,D.jsx)(xr,{autoFocus:!0,maxLength:24,onChange:e=>Xr({...F,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),_o()):e.key===`Escape`&&(e.preventDefault(),Xr(null))},placeholder:f(`preset_name`),spellCheck:!1,value:F.name}),(0,D.jsxs)(w,{onClick:()=>void _o(),type:`button`,children:[(0,D.jsx)(n,{size:13}),f(`save`)]}),(0,D.jsxs)(w,{onClick:()=>Xr(null),type:`button`,children:[(0,D.jsx)(i,{size:13}),f(`cancel`)]})]}):(0,D.jsxs)(yr,{disabled:!h,onClick:()=>Xr({name:``,accent:co,secondary:lo}),title:f(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,D.jsx)(d,{size:12}),f(`add_preset`)]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`accent_color`)}),(0,D.jsx)(H,{children:f(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(At,{ariaLabel:f(`accent_color`),disabled:!h,variant:`well`,value:co,onChange:e=>void $({accentColor:e})}),(0,D.jsx)(ni,{children:co.toUpperCase()})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`secondary_color`)}),(0,D.jsx)(H,{children:f(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(At,{ariaLabel:f(`secondary_color`),disabled:!h,variant:`well`,value:lo,onChange:e=>void $({secondaryColor:e})}),(0,D.jsx)(ni,{children:lo.toUpperCase()})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`reset_colors`)}),(0,D.jsx)(H,{children:f(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(w,{disabled:!h,onClick:()=>{It(co),It(lo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,D.jsx)(y,{size:13}),f(`reset`)]})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`background`),children:[(0,D.jsx)(M,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>Y({id:`background`,label:`background`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(or,{children:[(0,D.jsxs)(sr,{children:[(0,D.jsx)(B,{children:f(`wallpaper`)}),(0,D.jsx)(H,{children:f(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,D.jsx)(gi,{children:(0,D.jsx)(_i,{$active:!h?.backgroundSource,onClick:()=>Ga(null),title:f(`none`),type:`button`,children:(0,D.jsx)(xi,{children:f(`none`)})})}),(0,D.jsxs)(pi,{children:[nt.map(e=>(0,D.jsxs)(mi,{children:[(0,D.jsx)(hi,{children:f(e.name)}),(0,D.jsx)(gi,{children:e.variants.map(t=>(0,D.jsx)(_i,{$active:h?.backgroundSource===t.id,onClick:()=>Ga(t.id),title:`${f(e.name)} · ${f(t.preset)}`,type:`button`,children:(0,D.jsx)(`img`,{alt:``,src:ye===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,D.jsxs)(mi,{children:[(0,D.jsx)(hi,{children:f(`motion`)}),(0,D.jsx)(gi,{children:it.map(e=>(0,D.jsxs)(_i,{$active:h?.backgroundSource===e.id,onClick:()=>Ga(e.id),title:f(e.name),type:`button`,children:[(0,D.jsx)(`img`,{alt:``,src:e.poster}),(0,D.jsx)(yi,{children:(0,D.jsx)(re,{size:11})})]},e.id))})]}),(0,D.jsxs)(mi,{children:[(0,D.jsx)(hi,{children:f(`custom`)}),(0,D.jsxs)(gi,{children:[(h?.backgroundCustom??[]).map(e=>(0,D.jsx)(Qn,{active:h?.backgroundSource===`file:${e}`||h?.backgroundSource===`url:${e}`||h?.backgroundSource===e,onRemove:()=>Xa(e),onSelect:()=>Ga(Be(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,D.jsxs)(bi,{onClick:()=>void Ja(qe),type:`button`,children:[(0,D.jsx)(d,{size:12}),f(`image_2`)]}),(0,D.jsxs)(bi,{onClick:()=>void Ja([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,D.jsx)(d,{size:12}),f(`video`)]})]})]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`image_or_video_url`)}),(0,D.jsx)(H,{children:f(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ii,{onChange:e=>Ca(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ya()},placeholder:`https://…`,value:Sa}),(0,D.jsxs)(w,{disabled:!Be(Sa),onClick:()=>void Ya(),type:`button`,children:[(0,D.jsx)(d,{size:13}),f(`add`)]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsx)(B,{children:f(`blur`)}),(0,D.jsxs)(z,{children:[(0,D.jsx)(fi,{$fill:Ge(h?.backgroundBlur??T().backgroundBlur,0,40),max:40,min:0,onChange:e=>Ka({backgroundBlur:Number(e.target.value)}),type:`range`,value:h?.backgroundBlur??T().backgroundBlur}),(0,D.jsxs)(W,{children:[h?.backgroundBlur??T().backgroundBlur,`px`]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsx)(B,{children:f(`saturation`)}),(0,D.jsxs)(z,{children:[(0,D.jsx)(fi,{$fill:Ge(h?.backgroundSaturation??T().backgroundSaturation,0,200),max:200,min:0,onChange:e=>Ka({backgroundSaturation:Number(e.target.value)}),type:`range`,value:h?.backgroundSaturation??T().backgroundSaturation}),(0,D.jsxs)(W,{children:[h?.backgroundSaturation??T().backgroundSaturation,`%`]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsx)(B,{children:f(`brightness`)}),(0,D.jsxs)(z,{children:[(0,D.jsx)(fi,{$fill:Ge(h?.backgroundBrightness??T().backgroundBrightness,40,150),max:150,min:40,onChange:e=>Ka({backgroundBrightness:Number(e.target.value)}),type:`range`,value:h?.backgroundBrightness??T().backgroundBrightness}),(0,D.jsxs)(W,{children:[h?.backgroundBrightness??T().backgroundBrightness,`%`]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`reset_the_look`)}),(0,D.jsx)(H,{children:f(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(w,{disabled:!h||h.backgroundBlur===0&&h.backgroundSaturation===100&&h.backgroundBrightness===100&&!Ha(h.backgroundSource),onClick:qa,type:`button`,children:[(0,D.jsx)(y,{size:13}),f(`reset`)]})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`safety`),children:[(0,D.jsx)(M,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>Y({id:`safety`,label:`safety`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(or,{children:[(0,D.jsxs)(sr,{children:[(0,D.jsx)(B,{children:f(`protected_folders`)}),(0,D.jsx)(H,{children:f(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,D.jsx)(Si,{children:(h?.protectedPaths??[]).map(e=>(0,D.jsxs)(Ci,{children:[(0,D.jsx)(wi,{"aria-label":f(`protected_path`),onBlur:$a,onChange:t=>Un({from:e,value:t.target.value}),onFocus:()=>Un({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),$a()):e.key===`Escape`&&Un(null)},spellCheck:!1,value:(Fn?.from===e?Fn.value:e)??``}),(0,D.jsx)(Ze,{onClick:()=>eo(e),title:f(`remove`),type:`button`,children:(0,D.jsx)(i,{size:10})})]},e))}),(0,D.jsxs)(Ei,{children:[(0,D.jsx)(Di,{"aria-label":f(`new_protected_rule`),onChange:e=>ir(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Qa())},placeholder:`*.log`,spellCheck:!1,value:rr}),(0,D.jsxs)(w,{onClick:Qa,type:`button`,children:[(0,D.jsx)(d,{size:13}),f(`add_the_rule`)]})]}),(0,D.jsxs)(Ti,{children:[(0,D.jsxs)(w,{onClick:()=>void to(),type:`button`,children:[(0,D.jsx)(y,{size:13}),f(`restore_defaults`)]}),(0,D.jsxs)(w,{onClick:()=>void Za(),type:`button`,children:[(0,D.jsx)(c,{size:13}),f(`add_folder_2`)]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`confirmation_delay`)}),(0,D.jsx)(H,{children:f(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(fi,{$fill:Ge(h?.deleteDelaySeconds??T().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:h?.deleteDelaySeconds??T().deleteDelaySeconds}),(0,D.jsxs)(W,{children:[h?.deleteDelaySeconds??T().deleteDelaySeconds,`s`]})]})]})]})]}),(0,D.jsxs)(N,{ref:Q(`tags`),children:[(0,D.jsx)(M,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(At,{ariaLabel:f(`color_of_the_new_tag`),value:Mn,onChange:Nn}),(0,D.jsx)(ii,{onChange:e=>jn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),yo())},placeholder:f(`new_tag`),spellCheck:!1,value:An})]}),(0,D.jsx)(H,{children:f(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(w,{disabled:A||An.trim().length===0,onClick:()=>void yo(),type:`button`,children:[(0,D.jsx)(d,{size:13}),f(`add`)]})})]}),On&&(0,D.jsx)(L,{children:(0,D.jsx)(U,{children:On})}),Cn.length===0&&(0,D.jsx)(L,{children:(0,D.jsx)(H,{children:f(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),Cn.map(e=>(0,D.jsx)(L,{children:Tn?.name===e.name?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(At,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:A,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void bo(e.name,t)}),(0,D.jsx)(ei,{autoFocus:!0,disabled:A,onChange:t=>En({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),So()):e.key===`Escape`&&(e.preventDefault(),En(null))},value:Tn.value})]}),(0,D.jsx)(H,{children:f(`press_enter_to_save_escape_to_cancel`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsxs)(w,{disabled:A,onClick:()=>void So(),type:`button`,children:[(0,D.jsx)(n,{size:13}),f(`save`)]}),(0,D.jsxs)(w,{disabled:A,onClick:()=>En(null),type:`button`,children:[(0,D.jsx)(i,{size:13}),f(`cancel`)]})]})]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(At,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:A,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void bo(e.name,t)}),(0,D.jsx)(B,{children:e.name})]}),(0,D.jsx)(H,{children:Ie(f,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsxs)(w,{disabled:A,onClick:()=>En({name:e.name,value:e.name}),type:`button`,children:[(0,D.jsx)(je,{size:13}),f(`edit`)]}),(0,D.jsxs)(ti,{disabled:A,onClick:()=>void xo(e.name),type:`button`,children:[(0,D.jsx)(s,{size:13}),f(`remove`)]})]})]})},e.name))]})]}),(0,D.jsxs)(N,{ref:Q(`files-view`),children:[(0,D.jsx)(M,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>Y({id:`files-view`,label:`files_view`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`default_view`)}),(0,D.jsx)(H,{children:f(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(ui,{children:[(0,D.jsx)(di,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:f(`list`)}),(0,D.jsx)(di,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:f(`grid`)})]})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`list_icon_size`)}),(0,D.jsx)(H,{children:f(`the_icon_in_the_list_rows`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(fi,{$fill:Ge(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,D.jsxs)(W,{children:[X.iconSize,`px`]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`grid_size`)}),(0,D.jsx)(H,{children:f(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(fi,{$fill:Ge(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,D.jsxs)(W,{children:[X.gridSize,`px`]})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`selection_checkboxes`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,D.jsx)(G,{$on:h?.showCheckboxes??T().showCheckboxes,disabled:!h,onClick:()=>void $({showCheckboxes:!(h?.showCheckboxes??T().showCheckboxes)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`open_with_a_single_click`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,D.jsx)(G,{$on:h?.openOnSingleClick??T().openOnSingleClick,disabled:!h,onClick:()=>void $({openOnSingleClick:!(h?.openOnSingleClick??T().openOnSingleClick)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`open_the_file_tray_while_dragging`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,D.jsx)(G,{$on:h?.trayAutoShow??T().trayAutoShow,disabled:!h,onClick:()=>void $({trayAutoShow:!(h?.trayAutoShow??T().trayAutoShow)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`confirm_before_deleting`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,D.jsx)(G,{$on:h?.confirmDelete??T().confirmDelete,disabled:!h,onClick:()=>void $({confirmDelete:!(h?.confirmDelete??T().confirmDelete)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`automatic_rename_suffix`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(Ue,{disabled:!h,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:h?.conflictNameStyle??T().conflictNameStyle,width:160})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`default_conflict_handling`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(Ue,{disabled:!h,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:f(`no_action_selected`)},{value:`overwrite`,label:f(`overwrite`)},{value:`rename`,label:f(`rename`)},{value:`skip`,label:f(`skip`)}],value:h?.conflictDefaultAction??T().conflictDefaultAction,width:160})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`remember_the_last_conflict_choice`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(G,{$on:h?.conflictRememberChoice??T().conflictRememberChoice,disabled:!h,onClick:()=>void $({conflictRememberChoice:!(h?.conflictRememberChoice??T().conflictRememberChoice)}),type:`button`,children:(0,D.jsx)(K,{})})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`play_audio_in_video_previews`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,D.jsx)(G,{$on:h?.previewVideoAudio??T().previewVideoAudio,disabled:!h,onClick:()=>void $({previewVideoAudio:!(h?.previewVideoAudio??T().previewVideoAudio)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`autoplay_video_previews`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,D.jsx)(G,{$on:h?.previewVideoAutoplay??T().previewVideoAutoplay,disabled:!h,onClick:()=>void $({previewVideoAutoplay:!(h?.previewVideoAutoplay??T().previewVideoAutoplay)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`preview_panel_under_the_list`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,D.jsx)(G,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsx)(L,{children:(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`columns`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,D.jsx)(L,{children:(0,D.jsxs)(Mi,{children:[at.map(e=>(0,D.jsxs)(Ni,{children:[(0,D.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Co(e.id),type:`checkbox`}),(0,D.jsx)(`span`,{children:f(e.label)})]},e.id)),(0,D.jsxs)(Ni,{children:[(0,D.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Co(`linkTarget`),type:`checkbox`}),(0,D.jsx)(`span`,{children:f(`link_target_after_the_name`)})]})]})}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`extract_nested_archives`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,D.jsx)(G,{$on:h?.extractNestedArchives??T().extractNestedArchives,disabled:!h,onClick:()=>void $({extractNestedArchives:!(h?.extractNestedArchives??T().extractNestedArchives)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`delete_nested_archives`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,D.jsx)(G,{$on:h?.deleteNestedArchives??T().deleteNestedArchives,disabled:!h||!(h?.extractNestedArchives??T().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(h?.deleteNestedArchives??T().deleteNestedArchives)}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsxs)(V,{children:[(0,D.jsx)(B,{children:f(`free_the_archive_s_space_while_extracting`)}),(0,D.jsx)(x,{})]}),(0,D.jsx)(H,{children:f(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,D.jsx)(G,{$on:h?.extractInPlace??T().extractInPlace,disabled:!h,onClick:()=>void $({extractInPlace:!(h?.extractInPlace??T().extractInPlace)}),type:`button`,children:(0,D.jsx)(K,{})})]})]}),(0,D.jsxs)(Ui,{children:[f(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,D.jsx)(x,{}),` `,f(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,D.jsxs)(N,{ref:Q(`context-menu`),children:[(0,D.jsx)(M,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>Y({id:`context-menu`,label:`context_menu`})}),(0,D.jsxs)(P,{children:[Rt.map(e=>{let t=Oa.filter(t=>t.scope===e.id);return t.length===0?null:(0,D.jsx)(L,{children:(0,D.jsxs)(Wi,{children:[(0,D.jsx)(Gi,{children:f(e.label)}),(0,D.jsx)(Mi,{children:t.map(e=>(0,D.jsxs)(Ni,{children:[(0,D.jsx)(`input`,{checked:!Da.has(e.id),disabled:!h,onChange:()=>void wo(e.id),type:`checkbox`}),(0,D.jsx)(`span`,{children:f(Wt(e,Z))})]},e.id))})]})},e.id)}),(0,D.jsx)(L,{children:(0,D.jsxs)(Wi,{children:[(0,D.jsx)(Gi,{children:f(`preview`)}),(0,D.jsx)(Ki,{children:ka.map(e=>(0,D.jsxs)(qi,{children:[(0,D.jsx)(Ji,{children:e.icon}),(0,D.jsx)(Yi,{children:f(Wt(e,Z))}),e.submenu&&(0,D.jsx)(ne,{size:12})]},e.id))})]})})]})]}),(0,D.jsxs)(N,{ref:Q(`shortcuts`),children:[(0,D.jsx)(M,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>Y({id:`shortcuts`,label:`shortcuts`})}),(0,D.jsxs)(P,{children:[Ln.map(({id:e,label:t,note:n})=>{let r=Mo(e),a=k?.action===e,o=Po(e);return(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(t)}),(0,D.jsx)(H,{children:f(n)}),o.length>0&&(0,D.jsx)(Bi,{children:f(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:o.join(`, `)})})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(Pi,{children:[r.map((t,n)=>(0,D.jsxs)(Fi,{$conflict:(No.get(t)?.length??0)>1,$listening:a&&k.index===n,children:[(0,D.jsx)(Ii,{onClick:()=>_n({action:e,index:n}),title:f(`click_to_record_this_shortcut_again`),type:`button`,children:a&&k.index===n?vn.length>0?`${qt(vn)} + …`:f(`press_a_key`):qt(t)}),(0,D.jsx)(Li,{onClick:()=>Io(e,n),title:f(`remove`),type:`button`,children:(0,D.jsx)(i,{size:9})})]},t+`-`+n)),r.length===0&&(0,D.jsx)(Ri,{children:f(`none`)}),(0,D.jsx)(zi,{$listening:a&&k.index<0,onClick:()=>_n({action:e,index:-1}),title:f(`add`),type:`button`,children:a&&k.index<0?vn.length>0?`${qt(vn)} + …`:f(`press_a_key`):(0,D.jsx)(d,{size:11})})]})})]},e)}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`reset`)}),(0,D.jsx)(H,{children:f(`back_to_the_default_combination_for_every_action`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(J,{onClick:()=>void $({shortcuts:Jt(Kt()),globalHotkey:null}),type:`button`,children:[(0,D.jsx)(y,{size:13}),f(`reset`)]})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`memory`),children:[(0,D.jsx)(M,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(Hr,{children:[(0,D.jsxs)(Ur,{children:[(0,D.jsx)(B,{children:f(`process_memory`)}),(0,D.jsx)(W,{children:v?`${b(v.private)} · ${Or(v.private,v.available)}`:`—`})]}),(0,D.jsx)(Je,{duration:220,floor:2,height:6,radius:3,ratio:v?v.private/Math.max(v.available,1):0,tone:We(v?v.private/Math.max(v.available,1):0)}),(0,D.jsx)(H,{children:v?f(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:b(v.available),resident:b(v.workingSet)}):f(`reading_the_current_usage`)})]}),(0,D.jsxs)(Hr,{children:[(0,D.jsxs)(Ur,{children:[(0,D.jsx)(B,{children:f(`managed_heap`)}),(0,D.jsx)(W,{children:v?`${b(v.managed)} · ${Or(v.managed,v.private)}`:`—`})]}),(0,D.jsx)(Je,{duration:220,floor:2,height:6,radius:3,ratio:v?v.managed/Math.max(v.private,1):0,tone:`var(--accent-secondary)`}),(0,D.jsx)(H,{children:f(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,D.jsxs)(Hr,{children:[(0,D.jsxs)(Ur,{children:[(0,D.jsx)(B,{children:f(`native_and_runtime`)}),(0,D.jsx)(W,{children:v?`${b(Math.max(0,v.private-v.managed))} · ${Or(Math.max(0,v.private-v.managed),v.private)}`:`—`})]}),(0,D.jsx)(Je,{duration:220,floor:2,height:6,radius:3,ratio:v?Math.max(0,v.private-v.managed)/Math.max(v.private,1):0,tone:`var(--accent-primary)`}),(0,D.jsx)(H,{children:f(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`free_memory`)}),(0,D.jsx)(H,{children:f(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(J,{onClick:()=>void Tt().then(Oe),type:`button`,children:[(0,D.jsx)(xe,{size:13}),f(`trim_now`)]})})]}),Z&&(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`release_webview_memory`)}),(0,D.jsx)(H,{children:f(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(J,{disabled:Ae,onClick:()=>{Me(!0),Ot().finally(()=>Me(!1))},type:`button`,children:[(0,D.jsx)(xe,{size:13}),f(`release_now`)]})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`automatic_trim`)}),(0,D.jsx)(H,{children:f(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(G,{$on:h?.memoryAutoTrim??T().memoryAutoTrim,disabled:!h,onClick:()=>void $({memoryAutoTrim:!(h?.memoryAutoTrim??T().memoryAutoTrim)}),type:`button`,children:(0,D.jsx)(K,{})})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`heap_threshold_mb`)}),(0,D.jsx)(H,{children:f(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(Zr,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:h?.memoryTrimThresholdMb??T().memoryTrimThresholdMb})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`check_every_seconds`)}),(0,D.jsx)(H,{children:f(`seconds_between_background_memory_checks`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(Zr,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:h?.memoryTrimIntervalSeconds??T().memoryTrimIntervalSeconds})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`trim_when_hidden_to_the_tray`)}),(0,D.jsx)(H,{children:f(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(G,{$on:h?.memoryTrimOnTray??T().memoryTrimOnTray,disabled:!h,onClick:()=>void $({memoryTrimOnTray:!(h?.memoryTrimOnTray??T().memoryTrimOnTray)}),type:`button`,children:(0,D.jsx)(K,{})})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`overview`),children:[(0,D.jsx)(M,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>Y({id:`overview`,label:`overview`})}),(0,D.jsx)(P,{children:(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`recent_items`)}),(0,D.jsx)(H,{children:f(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(ii,{max:50,min:0,onChange:e=>void Lo(Number(e.target.value)),type:`number`,value:h?.recentLimit??T().recentLimit})})]})})]}),(0,D.jsxs)(N,{ref:Q(`gallery`),children:[(0,D.jsx)(M,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>Y({id:`gallery`,label:`gallery`})}),(0,D.jsxs)(P,{children:[(h?.galleryRoots??[]).map(e=>(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:Ve(e)}),(0,D.jsx)(H,{children:e})]}),(0,D.jsx)(z,{children:(0,D.jsx)(Vi,{onClick:()=>void qo((h?.galleryRoots??[]).filter(t=>t!==e)),title:f(`stop_scanning_this_folder`),type:`button`,children:(0,D.jsx)(i,{size:12})})})]},e)),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`scan_folders`)}),(0,D.jsx)(H,{children:(h?.galleryRoots??[]).length===0?f(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):f(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,D.jsx)(z,{children:(0,D.jsxs)(J,{onClick:()=>void Jo(),type:`button`,children:[(0,D.jsx)(c,{size:13}),f(`choose_folder`)]})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`icons`),children:[(0,D.jsx)(M,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>Y({id:`icons`,label:`icons`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`use_system_file_icons`)}),(0,D.jsx)(H,{children:f(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,D.jsx)(G,{$on:h?.systemIcons??T().systemIcons,disabled:!h,onClick:()=>void $({systemIcons:!h?.systemIcons}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`use_custom_folder_icons`)}),(0,D.jsx)(H,{children:f(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,D.jsx)(G,{$on:h?.customFolderIcons??T().customFolderIcons,disabled:!h,onClick:()=>void $({customFolderIcons:!h?.customFolderIcons}),type:`button`,children:(0,D.jsx)(K,{})})]})]})]}),(0,D.jsxs)(N,{ref:Q(`extension-icons`),children:[(0,D.jsx)(M,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>Y({id:`extension-icons`,label:`icons_by_extension`})}),(0,D.jsxs)(P,{children:[Object.entries(h?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:e}),(0,D.jsx)(H,{children:Xn(f,t)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(Zn,{source:t}),(0,D.jsx)(Vi,{onClick:()=>void Ao(e,null),title:f(`remove_this_rule`),type:`button`,children:(0,D.jsx)(i,{size:12})})]})]},e)),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`add_a_rule`)}),(0,D.jsx)(H,{children:f(`extension_and_the_icon_to_draw_for_it`)})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ii,{onChange:e=>_(e.target.value),placeholder:`.psd`,spellCheck:!1,value:be}),(0,D.jsxs)(li,{children:[(0,D.jsx)(Vi,{onClick:()=>De(e=>!e),title:f(`choose_the_icon`),type:`button`,children:(0,D.jsx)(Zn,{source:Se})}),Te&&(0,D.jsx)(jt,{allowDefault:!1,onClose:()=>De(!1),onPick:e=>{we(e??`file`),De(!1)},value:Se})]}),(0,D.jsx)(Vi,{onClick:()=>void Yo(),title:f(`add_the_rule`),type:`button`,children:(0,D.jsx)(d,{size:13})})]})]})]})]}),(0,D.jsxs)(N,{ref:Q(`folder-index`),children:[(0,D.jsx)(M,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>Y({id:`folder-index`,label:`folder_index`})}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,D.jsx)(H,{children:f(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,D.jsx)(G,{$on:h?.writeDirectoryIndex??T().writeDirectoryIndex,disabled:!h,onClick:()=>void $({writeDirectoryIndex:!h?.writeDirectoryIndex}),type:`button`,children:(0,D.jsx)(K,{})})]}),(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`folder_size_lifetime`)}),(0,D.jsx)(H,{children:f(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,D.jsx)(z,{children:(0,D.jsx)(ii,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:h?.directoryIndexSizeDays??T().directoryIndexSizeDays})})]}),(0,D.jsxs)(or,{children:[(0,D.jsxs)(sr,{children:[(0,D.jsx)(B,{children:f(`directory_index_blacklist`)}),(0,D.jsx)(H,{children:f(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,D.jsx)(Si,{children:(h?.directoryIndexBlacklist??[]).map(e=>(0,D.jsxs)(Ci,{children:[(0,D.jsx)(wi,{"aria-label":f(`directory_index_blacklist_rule`),onBlur:no,onChange:t=>er({from:e,value:t.target.value}),onFocus:()=>er({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),no()):e.key===`Escape`&&er(null)},spellCheck:!1,value:(Kn?.from===e?Kn.value:e)??``}),(0,D.jsx)(Ze,{onClick:()=>ao(e),title:f(`remove`),type:`button`,children:(0,D.jsx)(i,{size:10})})]},e))}),(0,D.jsxs)(Ei,{children:[(0,D.jsx)(Di,{"aria-label":f(`directory_index_blacklist_rule`),onChange:e=>Gr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ro())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Wr}),(0,D.jsxs)(w,{onClick:ro,type:`button`,children:[(0,D.jsx)(d,{size:13}),f(`add_the_rule`)]})]}),(0,D.jsxs)(Ti,{children:[(0,D.jsxs)(w,{onClick:oo,type:`button`,children:[(0,D.jsx)(y,{size:13}),f(`restore_defaults`)]}),(0,D.jsxs)(w,{onClick:()=>void io(),type:`button`,children:[(0,D.jsx)(c,{size:13}),f(`add_folder_2`)]})]})]})]}),!(h?.writeDirectoryIndex??T().writeDirectoryIndex)&&(0,D.jsx)(tt,{lineHeight:1.6,padding:`9px 11px`,size:11,children:Yn(f,r?.platform)})]}),(0,D.jsxs)(N,{ref:Q(`files`),children:[(0,D.jsx)(M,{note:`what_the_listings_include`,title:`files`}),(0,D.jsxs)(P,{children:[(0,D.jsxs)(L,{children:[(0,D.jsxs)(R,{children:[(0,D.jsx)(B,{children:f(`show_hidden_files`)}),(0,D.jsxs)(H,{children:[f(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),m?.overridden&&(0,D.jsx)($r,{disabled:ge,onClick:()=>void Eo(null),type:`button`,children:f(`follow_system`)})]})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(ri,{$on:m?.showHidden??!1,children:m?.overridden?Jn(f,m.showHidden):f(`follow_system`)}),(0,D.jsx)(G,{$on:m?.showHidden??!1,disabled:!m||ge,onClick:()=>void Eo(!(m?.showHidden??!1)),title:f(`show_hidden_files`),type:`button`,children:(0,D.jsx)(K,{})})]})]}),(0,D.jsxs)(L,{children:[(0,D.jsx)(B,{children:f(`protected_operating_system_files`)}),(0,D.jsx)(W,{children:Jn(f,m?.showSystem)})]})]}),(0,D.jsx)(Ui,{children:f(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,D.jsxs)(Sr,{onClick:()=>Sn(!0),type:`button`,children:[(0,D.jsx)(Ee,{size:13}),f(`open_source_attribution`)]})]}),(0,D.jsxs)(Cr,{"aria-label":f(`settings_sections`),onWheel:Ba,ref:Pa,children:[(0,D.jsx)(wr,{children:f(`sections`)}),(0,D.jsx)(Tr,{children:j.map(({id:e,label:t})=>(0,D.jsxs)(Er,{$active:Qi===e,"data-section":e,onClick:()=>Ra(e),type:`button`,children:[(0,D.jsx)(ar,{children:Wn[t]}),(0,D.jsx)(`span`,{children:f(t)})]},e))}),(0,D.jsx)(Dr,{children:f(`changes_are_saved_as_you_make_them`)})]}),bn&&(0,D.jsx)(E.Suspense,{fallback:null,children:(0,D.jsx)(Pn,{onClose:()=>Sn(!1)})}),Xi&&(0,D.jsx)(St,{confirmLabel:f(`restore_defaults`),message:f(`restore_section_to_its_defaults`,{section:f(Xi.label)}),onCancel:()=>Y(null),onConfirm:()=>{let e=Xi;Y(null),Va(e.id)},open:!0,title:f(`restore_defaults`)}),q&&(0,ln.createPortal)((0,D.jsx)(jr,{children:(0,D.jsxs)(Mr,{"aria-modal":`true`,role:`dialog`,children:[(0,D.jsxs)(Nr,{children:[(0,D.jsx)(`h2`,{children:f(`software_update`)}),(0,D.jsx)(`p`,{children:I?.latest?f(`version_version`,{version:I.latest}):f(`preparing_the_update`)})]}),(0,D.jsx)(Pr,{children:f(`changelog`)}),q.changelog?(0,D.jsx)(Fr,{onClick:Lr,children:(0,D.jsx)(pe,{source:q.changelog})}):(0,D.jsx)(Ir,{children:q.phase===`changelog`?f(`loading_the_changelog`):f(`the_changelog_could_not_be_loaded`)}),(0,D.jsxs)(Rr,{children:[(0,D.jsx)(`span`,{children:kr(q,f)}),(0,D.jsx)(`span`,{children:Ar(q)})]}),(0,D.jsx)(zr,{children:(0,D.jsx)(Br,{$percent:Math.max(0,Math.min(100,q.percent))})}),q.error&&(0,D.jsx)(U,{children:q.error}),(0,D.jsxs)(Vr,{children:[(q.phase===`changelog`||q.phase===`downloading`)&&(0,D.jsxs)(J,{onClick:()=>void ho(),type:`button`,children:[(0,D.jsx)(i,{size:13}),f(`cancel`)]}),q.phase===`ready`&&(0,D.jsxs)(J,{onClick:()=>void go(),type:`button`,children:[(0,D.jsx)(Ne,{size:13}),f(`install_update`)]}),q.phase===`installing`&&(0,D.jsxs)(J,{disabled:!0,type:`button`,children:[(0,D.jsx)(y,{size:13}),f(`installing`)]}),(q.phase===`ready`||q.phase===`error`||q.phase===`cancelled`||q.phase===`installing`)&&(0,D.jsxs)(J,{onClick:()=>Hi(null),type:`button`,children:[(0,D.jsx)(i,{size:13}),f(`close`)]})]})]})}),document.body)]}):null}function qn({approvalMinutes:e,denialSeconds:t}){let n=ve(),[r,i]=(0,E.useState)([]),[a,o]=(0,E.useState)(!1),[c,l]=(0,E.useState)(()=>Date.now());(0,E.useEffect)(()=>{let e=window.setInterval(()=>l(Date.now()),1e3);return()=>window.clearInterval(e)},[]),(0,E.useEffect)(()=>{let e=()=>void rn().then(i,()=>i([]));if(e(),_.available)return _.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,E.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=c)&&rn().then(i,()=>void 0)},[c,r]);let ee=e=>{let t=Math.max(0,Math.ceil((e-c)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await on(e,t,n))}finally{o(!1)}},te=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await an())}finally{o(!1)}}},ne=async e=>{o(!0);try{i(await en(e))}finally{o(!1)}},re=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),d=r.filter(e=>e.state===`allowed`||e.state===`denied`),ie=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,D.jsxs)(Wr,{children:[d.length>0&&(0,D.jsxs)(Kr,{children:[(0,D.jsxs)(I,{children:[n(`devices`),` · `,d.length]}),(0,D.jsx)(Yr,{disabled:a,onClick:()=>void te(),title:n(`share_access_clear_devices`),type:`button`,children:(0,D.jsx)(s,{size:13})})]}),d.length===0&&(0,D.jsx)(Gr,{children:n(`share_access_no_devices`)}),d.map(r=>(0,D.jsxs)(qr,{children:[(0,D.jsxs)(F,{children:[(0,D.jsx)(Xr,{children:r.name||r.address||r.id}),(0,D.jsxs)(I,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,D.jsxs)(I,{title:ie(r),children:[re(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:ee(r.expiresAt)})]})]}),(0,D.jsxs)(Jr,{children:[(0,D.jsx)(Ue,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,D.jsx)(Yr,{disabled:a,onClick:()=>void ne(r.id),title:n(`remove`),type:`button`,children:(0,D.jsx)(s,{size:13})})]})]},r.id))]})}function Jn(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function Yn(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function Xn(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function Zn({source:e}){let t=vt(e.startsWith(`file:`)?e.slice(5):null);return(0,D.jsx)(Hi,{children:t?(0,D.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,D.jsx)(Vt,{name:e,size:16})})}function Qn({path:e,active:t,onSelect:n,onRemove:r}){let a=ve(),o=Be(e),s=mt(o?null:e),c=o?e:s,l=Le(e.split(/[?#]/)[0]);return(0,D.jsxs)(vi,{children:[(0,D.jsxs)(_i,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,D.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,D.jsx)(`img`,{alt:``,src:c})),l&&(0,D.jsx)(yi,{children:(0,D.jsx)(re,{size:11})})]}),(0,D.jsx)(q,{onClick:r,title:a(`remove`),type:`button`,children:(0,D.jsx)(i,{size:9})})]})}function $n({value:e,options:t,onChange:r,disabled:i}){let a=ve(),[o,s]=(0,E.useState)(null),c=(0,E.useRef)(null);return(0,E.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(ai,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:i,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,D.jsx)(`span`,{children:er(a,e)}),(0,D.jsx)(oi,{children:(0,D.jsx)(ne,{size:11})})]}),o&&(0,ln.createPortal)((0,D.jsx)(si,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:t.map(t=>(0,D.jsxs)(ci,{$active:t===e,"aria-selected":t===e,onClick:()=>{r(t),s(null)},role:`option`,type:`button`,children:[(0,D.jsx)(`span`,{children:er(a,t)}),t===e&&(0,D.jsx)(n,{size:11})]},t))}),document.body)]})}function er(e,t){return t===Hn?e(`system_default`):Un[t]??t}function M({title:e,note:t,global:n=!1,onReset:r}){let i=ve();return(0,D.jsxs)(rr,{children:[(0,D.jsxs)(`h2`,{children:[(0,D.jsx)(ar,{children:Wn[e]}),i(e),n&&(0,D.jsx)(x,{})]}),(0,D.jsx)(`p`,{children:i(t)}),r&&(0,D.jsx)(ir,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,D.jsx)(y,{size:12})})]})}var tr=p.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,nr=p.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,N=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,rr=p.header`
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
`,ir=p.button`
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
`,ar=p.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,P=p.div`
    display: flex;
    flex-direction: column;
    ${De}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,or=p.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,sr=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,cr=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,lr=p.button`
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
`,ur=p.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,dr=p.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,fr=p.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,pr=p.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,mr=p.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,hr=p.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,gr=p.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,_r=p.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,vr=p(Ze)`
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
`,yr=p.button`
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
`,br=p.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,xr=p(C)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,Sr=p.button`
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
`,Cr=p.nav`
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
`,wr=p.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${S}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Tr=p.div`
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
`,Er=p.button`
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

    ${({$active:e})=>e&&ge`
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
`,Dr=p.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function Or(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function kr(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function Ar(e){return e.total>0?`${b(e.downloaded)} / ${b(e.total)}`:e.downloaded>0?b(e.downloaded):``}var jr=p.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Mr=p.div`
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
`,Nr=p.div`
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
`,Pr=p.span`
    margin-top: 4px;
    ${S}
`,Fr=p.div`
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
`,Ir=p.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Lr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),de(t.href))}var Rr=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,zr=p.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Br=p.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Vr=p.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Hr=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Ur=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Wr=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Gr=p.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,Kr=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,qr=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Jr=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,Yr=p(Ze)`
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
`,F=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Xr=p.span`
    color: var(--text-primary);
    font-size: 12px;
`,I=p.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,Zr=p(C)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,Qr=p(C)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,L=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,R=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,z=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,B=p.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,V=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,H=p.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,U=p.span`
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
`,W=p.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,$r=p.button`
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
`,ei=p(C)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ti=p(w)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,ni=p.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ri=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,G=p.button`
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
`,K=p.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,ii=p(C)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,ai=p.button`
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
`,oi=p.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,si=p.div`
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
`,ci=p.button`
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
`,li=p.span`
    position: relative;
    display: inline-flex;
`,ui=p.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,di=p.button`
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
`,fi=p(ze)`
    width: 150px;
`,pi=p.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,mi=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,hi=p.span`
    ${S}
    letter-spacing: 0.1em;
`,gi=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,_i=p.button`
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
`,vi=p.div`
    position: relative;
    width: 102px;
    height: 58px;
`,q=p.button`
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
`,yi=p.span`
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
`,bi=p.button`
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
`,xi=p.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,Si=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,Ci=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,wi=p.input`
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
`,Ti=p.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Ei=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Di=p(Re)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,Oi=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,ki=p.button`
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
`,Ai=p(C)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,ji=p.div`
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
`,Mi=p.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Ni=p.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Pi=p.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Fi=p.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Ii=p.button`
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
`,Li=p.button`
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
`,Ri=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,zi=p.button`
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
`,Bi=p.span`
    font-size: 10px;
    color: #fbbf24;
`,J=p(w)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Vi=p.button`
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
`,Hi=p.span`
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
`,Ui=p.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,Wi=p.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,Gi=p.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Ki=p.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${we}
`,qi=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,Ji=p.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,Yi=p.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{Kn as SettingsView};