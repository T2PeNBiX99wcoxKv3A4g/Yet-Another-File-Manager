const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-C8ZgskBS.js","assets/panel-CBwC6A6q.js","assets/scrollbars-D-H5wWkW.js","assets/scrollbars-BTXygTQ6.css","assets/dialog-BQ7qZRF_.js"])))=>i.map(i=>d[i]);
import{Bt as e,C as t,Ct as n,G as r,Gt as i,Ht as a,It as o,Kt as s,L as c,Lt as ee,Mt as te,N as l,Pt as ne,T as re,U as ie,Ut as ae,V as u,Vt as oe,W as se,Wt as ce,Yt as le,_n as ue,_t as de,an as fe,at as pe,bt as d,ct as f,et as me,fn as he,ht as ge,in as _e,it as p,j as m,kt as h,ln as g,lt as ve,m as ye,mn as be,mt as xe,nt as Se,on as Ce,ot as we,pn as _,q as Te,qt as Ee,r as De,rt as Oe,s as v,t as ke,ut as Ae,vt as y,w as je,x as Me,xt as Ne,zt as Pe}from"./panel-CBwC6A6q.js";import{$ as Fe,Et as Ie,H as Le,Ht as Re,J as ze,Jt as Be,K as b,Nt as Ve,Pt as He,W as Ue,a as We,ct as Ge,dt as Ke,et as x,ft as qe,gt as Je,ht as Ye,kt as Xe,mt as Ze,o as Qe,q as S,r as C,rt as $e,st as et,u as tt,ut as nt,v as rt,wt as it,xt as at,zt as ot}from"./scrollbars-D-H5wWkW.js";import{$ as st,B as ct,F as w,G as lt,H as ut,I as dt,J as ft,L as pt,R as mt,W as ht,at as gt,i as _t,it as vt,j as yt,u as bt,z as xt}from"./files-C-YTZMKl.js";import{A as St,C as Ct,F as wt,I as Tt,L as Et,M as Dt,N as Ot,P as kt,a as At,b as jt,d as Mt,i as Nt,j as Pt,k as Ft,t as It,x as Lt,y as Rt}from"./main-DOpZvkoz.js";import{A as zt,B as Bt,F as Vt,I as Ht,J as Ut,K as Wt,M as Gt,P as Kt,V as qt,W as Jt,X as Yt,Y as Xt,a as Zt,b as Qt,c as $t,g as en,h as tn,i as nn,j as rn,l as an,n as on,v as sn,x as cn}from"./share-B69MlHqz.js";import{t as ln}from"./textSearch-BPDB-5Ar.js";var T=ue(be(),1),un=Be();async function dn(){return g.available?(await g.request(`app.tags`)).tags:[]}async function fn(e){return!g.available||!e?!1:(await g.request(`app.tags.delete`,{name:e})).ok}async function pn(e,t){return!g.available||!e?[]:(await g.request(`app.tags.create`,{name:e,color:t})).tags}async function mn(e,t){return!g.available||!e?!1:(await g.request(`app.tags.color`,{name:e,color:t})).ok}async function hn(e,t){return!g.available||!e||!t?!1:(await g.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var E=Ce(),D=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],gn=5256e3,O=1;function _n({minutes:e,disabled:t,onChange:n}){let r=fe(),[i,a]=(0,T.useState)(()=>vn(e)),[o,s]=(0,T.useState)(()=>yn(e,vn(e))),[c,ee]=(0,T.useState)(!1);(0,T.useEffect)(()=>{if(c)return;let t=vn(e);a(t),s(yn(e,t))},[e,c]);let te=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(gn,Math.max(O,r*e.minutes)))};return(0,E.jsxs)(bn,{children:[(0,E.jsx)(xn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(gn/i.minutes),min:1,onBlur:()=>ee(!1),onChange:e=>{s(e.target.value),te(i,e.target.value)},onFocus:()=>ee(!0),type:`number`,value:o}),(0,E.jsx)(Le,{disabled:t,onChange:e=>{let t=D.find(t=>t.id===e)??D[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),te(t,r)},options:D.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function vn(e){for(let t=D.length-1;t>=0;t--)if(e%D[t].minutes===0)return D[t];return D[0]}function yn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var bn=_.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,xn=_(b)`
    width: 72px;
    font-size: 12px;
`;function Sn({value:e,fonts:n,defaultLabel:r,sample:i,disabled:a,onChange:o}){let s=fe(),[c,ee]=(0,T.useState)(null),[te,l]=(0,T.useState)(``),ne=(0,T.useRef)(null),re=(0,T.useRef)(null),ie=(0,T.useMemo)(()=>{let e=te.trim().toLowerCase();return e.length===0?n:n.filter(t=>t.toLowerCase().includes(e))},[n,te]);nt(ne,()=>ee(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,T.useEffect)(()=>{c&&re.current?.focus()},[c]);let ae=()=>{if(c){ee(null);return}let e=ne.current?.getBoundingClientRect();if(!e)return;l(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;ee({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},u=e=>{o(e),ee(null)};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(Cn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ae,ref:ne,type:`button`,children:[(0,E.jsx)(wn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??r}),(0,E.jsx)(Tn,{children:`▾`})]}),c&&(0,un.createPortal)((0,E.jsxs)(En,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,E.jsxs)(Dn,{children:[(0,E.jsx)(Ne,{size:12}),(0,E.jsx)(k,{onChange:e=>l(e.target.value),placeholder:s(`filter_fonts`),ref:re,value:te})]}),(0,E.jsxs)(On,{children:[(0,E.jsxs)(kn,{$active:!e,"aria-selected":!e,onClick:()=>u(null),role:`option`,type:`button`,children:[(0,E.jsxs)(jn,{children:[r,` `,(0,E.jsx)(Nn,{children:s(`default_2`)})]}),!e&&(0,E.jsx)(t,{size:11})]}),ie.map(n=>(0,E.jsxs)(kn,{$active:e===n,"aria-selected":e===n,onClick:()=>u(n),role:`option`,type:`button`,children:[(0,E.jsxs)(An,{children:[(0,E.jsx)(jn,{children:n}),(0,E.jsx)(Mn,{style:{fontFamily:`"${n}"`},children:i})]}),e===n&&(0,E.jsx)(t,{size:11})]},n)),ie.length===0&&(0,E.jsx)(Pn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var Cn=_.button`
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
`,wn=_.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tn=_.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,En=_.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${v}
`,Dn=_.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,k=_.input`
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
`,On=_.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,kn=_.button`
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
`,An=_.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,jn=_.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mn=_.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nn=_.span`
    color: var(--text-muted);
    font-size: 10px;
`,Pn=_.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Fn=(0,T.lazy)(()=>It(()=>import(`./AttributionDialog-C8ZgskBS.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3,4]))),In=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Ln=`globalHotkey`,Rn=[...In,{id:Ln,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],zn=`en`,Bn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Vn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Hn=new Date(2026,10,5,16,8).getTime(),Un=`system`,Wn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},A=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Gn={application:(0,E.jsx)(Te,{size:13}),share_access:(0,E.jsx)(n,{size:13}),startup:(0,E.jsx)(de,{size:13}),fonts:(0,E.jsx)(r,{size:13}),time_format:(0,E.jsx)(re,{size:13}),updates:(0,E.jsx)(d,{size:13}),colors:(0,E.jsx)(Ae,{size:13}),background:(0,E.jsx)(ge,{size:13}),safety:(0,E.jsx)(pe,{size:13}),tags:(0,E.jsx)(h,{size:13}),files_view:(0,E.jsx)(p,{size:13}),context_menu:(0,E.jsx)(we,{size:13}),shortcuts:(0,E.jsx)(Se,{size:13}),memory:(0,E.jsx)(l,{size:13}),overview:(0,E.jsx)(f,{size:13}),gallery:(0,E.jsx)(Me,{size:13}),icons:(0,E.jsx)(me,{size:13}),icons_by_extension:(0,E.jsx)(ie,{size:13}),folder_index:(0,E.jsx)(ve,{size:13}),files:(0,E.jsx)(u,{size:13})},Kn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function qn({appInfo:n,focusSection:r,onSettingsChanged:l,find:re,onSearchMatches:ie}){let u=fe(),[ue,pe]=(0,T.useState)([]),[f,me]=(0,T.useState)(null),[he,ge]=(0,T.useState)(!1),[p,h]=(0,T.useState)(null),g=le(Ye(p?.themeMode)),[be,Se]=(0,T.useState)(``),[Ce,we]=(0,T.useState)(`file`),[_,De]=(0,T.useState)(!1),[v,ke]=(0,T.useState)(null),[Ae,Me]=(0,T.useState)(!1),[Ne,Be]=(0,T.useState)(Ft),[b,He]=(0,T.useState)(!1),[Ue,Ge]=(0,T.useState)(null),[S,nt]=(0,T.useState)(null),[gt,vt]=(0,T.useState)(null),[It,Ht]=(0,T.useState)(!1),[tn,an]=(0,T.useState)(null),[on,sn]=(0,T.useState)(!1),[D,gn]=(0,T.useState)(null),[O,vn]=(0,T.useState)(null),[yn,bn]=(0,T.useState)(``),[xn,Cn]=(0,T.useState)(!1),[wn,Tn]=(0,T.useState)([]),[En,Dn]=(0,T.useState)(null),[k,On]=(0,T.useState)(!1),[kn,An]=(0,T.useState)(null),[jn,Mn]=(0,T.useState)(``),[Nn,Pn]=(0,T.useState)(Rt),[In,Wn]=(0,T.useState)(null),[qn,tr]=(0,T.useState)(null),[ir,ar]=(0,T.useState)(``),[Gr,Kr]=(0,T.useState)(``),[qr,Jr]=(0,T.useState)(null),[Yr,Xr]=(0,T.useState)({}),[P,Zr]=(0,T.useState)(null),[F,oi]=(0,T.useState)(null),[si,ci]=(0,T.useState)(!1),[li,yi]=(0,T.useState)(null),[K,J]=(0,T.useState)(null),[Xi,Y]=(0,T.useState)(null),Zi=(0,T.useRef)(!1),[Qi,$i]=(0,T.useState)(A[0].id),[ea,ta]=(0,T.useState)([]),[na,ra]=(0,T.useState)(null),[ia,aa]=(0,T.useState)(``),[oa,sa]=(0,T.useState)(!1),[ca,la]=(0,T.useState)(null),[ua,da]=(0,T.useState)(null),[fa,pa]=(0,T.useState)(``),[ma,ha]=(0,T.useState)(null),[ga,_a]=(0,T.useState)(null),[va,ya]=(0,T.useState)(null),[ba,xa]=(0,T.useState)(!1),[Sa,Ca]=(0,T.useState)(``),wa=(0,T.useRef)(null),Ta=(0,T.useRef)({}),X=p?.defaultView??_t(),Ea=p?.themePresets??[],Z=n?.platform===`windows`,Da=new Set(p?.contextMenuHidden??[]),Oa=rn(Z),ka=Oa.filter(e=>e.scope!==`folder`&&!Da.has(e.id)),Aa=Z?S?S.registered&&S.pathMatches:!1:p?.archiveHandler??w().archiveHandler,ja=S?.registered??p?.archiveHandler??w().archiveHandler,Ma=Z?gt?gt.registered&&gt.pathMatches:!1:p?.defaultFileManager??w().defaultFileManager,Na=Z?Ne.registered&&Ne.pathMatches:p?.linksEnabled??w().linksEnabled;ln(wa,re??null,`section`,ie??(()=>void 0),[p]),(0,T.useEffect)(()=>{let e=wa.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect().top;if(e.scrollTop+e.clientHeight>=e.scrollHeight-8){$i(A[A.length-1].id);return}let n=t+110,r=A[0].id;for(let{id:e}of A){let t=Ta.current[e];t&&t.getBoundingClientRect().top<=n&&(r=e)}$i(r)};return t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[]);let Q=e=>t=>{Ta.current[e]=t},Pa=(0,T.useRef)(null),Fa=(0,T.useRef)(null),Ia=(0,T.useRef)(0),La=()=>{if(Ia.current!==0)return;let e=()=>{let t=wa.current;if(!t||!Fa.current){Ia.current=0;return}let n=Math.min(Fa.current.top,t.scrollHeight-t.clientHeight),r=n-t.scrollTop;if(Math.abs(r)<.5){t.scrollTo({top:n,behavior:`instant`}),Fa.current=null,Ia.current=0;return}let i=Math.min(Math.abs(r)*.2,140);t.scrollTo({top:t.scrollTop+Math.sign(r)*i,behavior:`instant`}),Ia.current=requestAnimationFrame(e)};Ia.current=requestAnimationFrame(e)},Ra=e=>{let t=wa.current,n=Ta.current[e];t&&n&&(Fa.current={index:A.findIndex(t=>t.id===e),top:t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top},$i(e),La())};(0,T.useEffect)(()=>{let e=Pa.current,t=e?.querySelector(`[data-section="${Qi}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[Qi]),(0,T.useEffect)(()=>{let e=wa.current;if(!e)return;let t=()=>{Fa.current=null};return e.addEventListener(`wheel`,t,{passive:!0}),e.addEventListener(`pointerdown`,t,{passive:!0}),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,t),cancelAnimationFrame(Ia.current)}},[]);let za=(0,T.useRef)(0),Ba=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<za.current)return;za.current=r+220;let i=Fa.current?.index??A.findIndex(e=>e.id===Qi),a=Math.min(Math.max((i<0?0:i)+t,0),A.length-1);a!==(i<0?0:i)&&Ra(A[a].id)};(0,T.useEffect)(()=>{r&&Ra(r)},[r]),(0,T.useEffect)(()=>{_e().then(e=>pe(e.available),()=>pe([]))},[]),(0,T.useEffect)(()=>{At().then(ta,()=>ta([]))},[]),(0,T.useEffect)(()=>{Dt().then(_a,()=>_a(null))},[]),(0,T.useEffect)(()=>{Pe().then(oi,()=>void 0)},[]),(0,T.useEffect)(()=>{bt().then(me,()=>me(null)),ct().then(h,()=>h(null)),Pt().then(Be,()=>Be(Ft)),dt().then(nt,()=>nt(null)),pt().then(vt,()=>vt(null)),dn().then(Tn,()=>Tn([]))},[]),(0,T.useEffect)(()=>{let e=()=>void St().then(ke,()=>ke(null));e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!p)return;let t={...p,...e};Object.keys(e).every(e=>t[e]===p[e])||(h(t),st(),h(await ht(t)),l())},Va=async e=>{if(!p)return;if(e===`startup`){await Ko(`none`),await $({startHidden:!1});return}let t=Kn[e];if(!t?.length)return;let n=await xt(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Ha=e=>e?p?.backgroundLooks[e]??null:null,Ua=e=>{let t=Ha(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},Wa=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Ga=e=>{p&&$({backgroundSource:e,backgroundLooks:Wa(p),...Ua(e)})},Ka=e=>{p&&$({...e,backgroundLooks:Wa({...p,...e})})},qa=()=>{if(!p)return;let e={...p.backgroundLooks};p.backgroundSource&&delete e[p.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Ja=async e=>{let t=await Kt(e);if(!t||!p)return;let n=p.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:Wa(p),...Ua(r)})},Ya=async()=>{let e=Sa.trim();if(!p||!Ve(e))return;let t=p.backgroundCustom,n=`url:${e}`;Ca(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:Wa(p),...Ua(n)})},Xa=e=>{if(!p)return;let t=p.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:p.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:Wa(p),...Ua(null)}:{}})},Za=async()=>{if(!p)return;let e=await Vt();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;p.protectedPaths.includes(r)||await $({protectedPaths:[...p.protectedPaths,r]})},Qa=()=>{let e=ir.trim();p&&e&&!p.protectedPaths.includes(e)&&(ar(``),$({protectedPaths:[...p.protectedPaths,e]}))},$a=()=>{if(!p||!In)return;let e=In.value.trim(),t=In.from;Wn(null),e.length!==0&&e!==t&&$({protectedPaths:p.protectedPaths.map(n=>n===t?e:n)})},eo=e=>{p&&$({protectedPaths:p.protectedPaths.filter(t=>t!==e)})},to=async()=>{let e=await mt();e.length>0&&await $({protectedPaths:e})},no=()=>{if(!p||!qn)return;let e=qn.value.trim(),t=qn.from;tr(null),e&&e!==t&&$({directoryIndexBlacklist:p.directoryIndexBlacklist.map(n=>n===t?e:n)})},ro=()=>{let e=Gr.trim();p&&e&&!p.directoryIndexBlacklist.includes(e)&&(Kr(``),$({directoryIndexBlacklist:[...p.directoryIndexBlacklist,e]}))},io=async()=>{if(!p)return;let e=await Vt();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;p.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...p.directoryIndexBlacklist,r]})},ao=e=>{p&&$({directoryIndexBlacklist:p.directoryIndexBlacklist.filter(t=>t!==e)})},oo=async()=>{let e=await xt();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},so=()=>{if(!p||qr===null)return;let e=qr.trim()||w().timeFormatPattern;Jr(null),e!==p.timeFormatPattern&&$({timeFormatPattern:e})},co=Ze(p?.accentColor,Ke),lo=Ze(p?.secondaryColor,qe),uo=(e,t)=>{p&&(Lt(e),Lt(t),$({accentColor:e,secondaryColor:t}))},fo=async()=>{ci(!0),yi(null);try{oi(await ee())}catch{yi(u(`could_not_check_for_updates`))}finally{ci(!1)}},po=async()=>{Zi.current=!1,yi(null),J({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await s();e.ok||mo(e.error??``)}catch(e){mo(it(e))}},mo=e=>J(t=>t&&{...t,phase:`error`,error:e}),ho=()=>{J(null),o().catch(e=>yi(it(e)))},go=async()=>{J(e=>e&&{...e,phase:`installing`});try{let t=await e();t.ok||mo(t.error??u(`the_update_failed`))}catch(e){mo(it(e))}};(0,T.useEffect)(()=>a(e=>J(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,T.useEffect)(()=>oe(e=>J(t=>t&&{...t,changelog:e.text})),[]),(0,T.useEffect)(()=>{K?.phase!==`ready`||Zi.current||(Zi.current=!0,go())},[K?.phase]);let _o=async()=>{if(!p||!P)return;let e=P.name.trim()||`${P.accent.toUpperCase()} / ${P.secondary.toUpperCase()}`,t=[...p.themePresets,{name:e,accent:P.accent,secondary:P.secondary}];Zr(null),await $({themePresets:t})},vo=async e=>{p&&await $({themePresets:p.themePresets.filter((t,n)=>n!==e)})},yo=async()=>{let e=jn.trim();if(e&&!k){On(!0),An(null);try{Tn(await pn(e,Nn)),Mn(``)}catch{An(u(`could_not_add_the_tag`))}finally{On(!1)}}},bo=async(e,t)=>{Tn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await mn(e,t)||An(u(`could_not_change_the_tag_s_color`))},xo=async e=>{if(k)return;On(!0),An(null);let t=await fn(e);Tn(await dn()),t||An(`"${e}" is still used by a folder whose index could not be updated.`),On(!1)},So=async()=>{let e=En;if(!e||k)return;let t=e.value.trim();t.length===0||t===e.name?Dn(null):(On(!0),An(null),await hn(e.name,t)?(Tn(await dn()),Dn(null)):An(`Could not rename "${e.name}".`),On(!1))},Co=async e=>{let t=new Set(X.columns??_t().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=rt.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},wo=async e=>{if(!p)return;let t=p.contextMenuHidden.includes(e)?p.contextMenuHidden.filter(t=>t!==e):[...p.contextMenuHidden,e];await $({contextMenuHidden:t})},To=async()=>{if(b)return;let e=!Na;He(!0),Ge(null);try{let t=await wt(e),n=t.registered&&t.pathMatches;Be(t),h(e=>e&&{...e,linksEnabled:n}),l(),n!==e&&Ge(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Ge(`The request to Windows failed. Try again.`)}finally{He(!1)}},Eo=async e=>{if(!he){ge(!0);try{me(await yt(e)),l()}finally{ge(!1)}}},Do=async()=>{if(on||!p)return;let e=!Ma;sn(!0),gn(null);try{let t=await lt(e);vt(t);let n=Z?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:n}),l(),Z&&n!==e&&gn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{gn(`The request to Windows failed. Try again.`)}finally{sn(!1)}},Oo=async()=>{if(!It){Ht(!0),an(null);try{let e=await ut();nt(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),l(),t||an(`Windows did not accept the archive registration. Try again.`)}catch{an(`The request to Windows failed. Try again.`)}finally{Ht(!1)}}},ko=async()=>{if(!It){Ht(!0),an(null);try{let e=await ft();nt(e),h(e=>e&&{...e,archiveHandler:!1}),l(),e.registered&&an(`The registration is still there. Try turning it off again.`)}catch{an(`The request to Windows failed. Try again.`)}finally{Ht(!1)}}},Ao=async(e,t)=>{if(!p)return;let n={...p.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,T.useEffect)(()=>{nn().then(la,()=>void 0)},[]);let jo=Wt(p?.shortcuts),Mo=e=>e===Ln?Ut(p?.globalHotkey):jo[e],No=(0,T.useMemo)(()=>{let e=new Map;for(let{id:t}of Rn)for(let n of t===Ln?Ut(p?.globalHotkey):jo[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[jo,p?.globalHotkey]),Po=e=>{let t=new Set;for(let n of Mo(e))for(let r of No.get(n)??[]){if(r===e)continue;let n=Rn.find(e=>e.id===r);n&&t.add(u(n.label))}return[...t]},Fo=(e,t)=>{$(e===Ln?{globalHotkey:t.length>0?Xt(t):null}:{shortcuts:{...p?.shortcuts,[e]:Xt(t)}})},Io=(e,t)=>{let n=[...Mo(e)];n.splice(t,1),Fo(e,n)};(0,T.useEffect)(()=>{if(!O)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Mo(O.action)];O.index>=0?t[O.index]=e:t.includes(e)||t.push(e),vn(null),bn(``),Fo(O.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){vn(null),bn(``);return}if(e(n.key)){O.action===`openInNewTab`?t(Bt(n)):bn(Bt(n));return}let r=Bt(n);r&&t(r)},r=t=>{e(t.key)&&bn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[O,p]);let Lo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},Ro=(e,t)=>{let n=t??Yr[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};Xr(t=>({...t,[e]:void 0})),$(i)},zo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;ra(null),await $({sharePortMode:`custom`,sharePort:n}),await cn(n,`custom`)},Bo=async e=>{let t=e===`custom`,n=t?p?.sharePort??w().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await cn(n,t?`custom`:`random`)};(0,T.useEffect)(()=>{Zt().then(sa,()=>void 0)},[]);let Vo=async()=>{ia.length!==0&&(sa(await Qt(ia)),aa(``))},Ho=async()=>{sa(await Qt(null))},Uo=async()=>{let e=await Kt([`.pfx`,`.p12`]);e&&(da(e),pa(``),ha(null))},Wo=async()=>{if(ua)try{la(await $t(ua,fa.length>0?fa:null)),da(null),pa(``),ha(null)}catch(e){ha(it(e))}},Go=async()=>{try{la(await en()),ha(null)}catch(e){ha(it(e))}},Ko=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;xa(!0),ya(null);try{let e=await Tt(t);_a(e),ya(e.error),e.error||await $({startupMode:t})}finally{xa(!1)}},qo=async e=>{await $({galleryRoots:e.length>0?e:null})},Jo=async()=>{let e=await Vt(),t=p?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await qo([...t,e])},Yo=async()=>{let e=be.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await Ao(e,Ce),Se(``))},Xo=async(e,t)=>{let n={...p?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return(0,E.jsxs)(nr,{children:[(0,E.jsxs)(rr,{ref:wa,children:[(0,E.jsxs)(M,{ref:Q(`application`),children:[(0,E.jsx)(j,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>Y({id:`application`,label:`application`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:u(`version`)}),(0,E.jsx)(U,{children:n?`v${n.version}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:u(`platform`)}),(0,E.jsx)(U,{children:n?.platform??`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`language`)}),(0,E.jsx)(V,{children:u(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(er,{disabled:!p,onChange:e=>void $({language:e}),options:[Un,...ue.length>0?ue:[zn]],value:p?.language??zn})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`picker_window_size`)}),(0,E.jsx)(V,{children:u(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>Ro(`width`,e.currentTarget.value),onChange:e=>Xr(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Yr.width??String(p?.pickerWindowWidth??w().pickerWindowWidth)}),(0,E.jsx)(U,{children:`×`}),(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>Ro(`height`,e.currentTarget.value),onChange:e=>Xr(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Yr.height??String(p?.pickerWindowHeight??w().pickerWindowHeight)})]})]}),Z&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`windows_properties`)}),(0,E.jsx)(V,{children:u(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:p?.systemPropertiesSheet??w().systemPropertiesSheet,disabled:!p,onClick:()=>void $({systemPropertiesSheet:!p?.systemPropertiesSheet}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`web_server_port`)}),(0,E.jsx)(V,{children:u(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!p,onChange:e=>void Bo(e),options:[{value:`random`,label:u(`random`)},{value:`custom`,label:u(`custom_port`)}],value:p?.sharePortMode??w().sharePortMode,width:160})})]}),p?.sharePortMode===`custom`&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`custom_port`)}),(0,E.jsx)(V,{children:u(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>void zo(e.currentTarget.value),onChange:e=>ra(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:na??(p?.sharePort?String(p.sharePort):``)})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`link_paths`)}),(0,E.jsx)(V,{children:u(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!p,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:u(`relative`)},{value:`absolute`,label:u(`absolute`)}],value:p?.linkPathMode??w().linkPathMode,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`open_yafm_links`)}),(0,E.jsx)(V,{children:u(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Ne.registered&&!Ne.pathMatches&&(0,E.jsx)(H,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Ne.registeredPath??`?`})}),Ue&&(0,E.jsx)(H,{children:Ue})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:Na,children:u(Na?`active`:`off`)}),(0,E.jsx)(W,{$on:Na,disabled:b,onClick:()=>void To(),title:u(Na?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`use_as_the_default_file_manager`)}),(0,E.jsx)(V,{children:u(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),gt?.registered&&!gt.pathMatches&&(0,E.jsx)(H,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:gt.registeredPath??`?`})}),D&&(0,E.jsx)(H,{children:D})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:Ma,children:u(Ma?`active`:`off`)}),(0,E.jsx)(W,{$on:Ma,disabled:!p||on,onClick:()=>void Do(),title:u(Ma?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`open_archives_with_this_app`)}),(0,E.jsx)(V,{children:u(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,E.jsx)(V,{children:u(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),S?.registered&&!S.pathMatches&&(0,E.jsx)(H,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:S.registeredPath??`?`})}),tn&&(0,E.jsx)(H,{children:tn})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:Aa,children:u(Aa?`active`:`off`)}),(0,E.jsxs)(q,{disabled:!p||It||Aa,onClick:()=>void Oo(),type:`button`,children:[(0,E.jsx)(ye,{size:13}),u(`register`)]}),n?.platform===`windows`&&(0,E.jsxs)(q,{onClick:()=>void i(`ms-settings:defaultapps`),type:`button`,children:[(0,E.jsx)(Te,{size:13}),u(`default_apps`)]}),(0,E.jsxs)(ni,{disabled:!p||It||!ja,onClick:()=>void ko(),type:`button`,children:[(0,E.jsx)(m,{size:13}),u(`unregister`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`reopen_the_tabs_that_were_open`)}),(0,E.jsx)(V,{children:u(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,E.jsx)(W,{$on:p?.restoreTabs??w().restoreTabs,disabled:!p,onClick:()=>void $({restoreTabs:!p?.restoreTabs}),type:`button`,children:(0,E.jsx)(G,{})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`share-access`),children:[(0,E.jsx)(j,{note:`share_access_note`,title:`share_access`,onReset:()=>Y({id:`share-access`,label:`share_access`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`share_access_require_approval`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`share_access_note`)})]}),(0,E.jsx)(W,{$on:p?.shareAccessEnabled??w().shareAccessEnabled,disabled:!p,onClick:()=>void $({shareAccessEnabled:!(p?.shareAccessEnabled??w().shareAccessEnabled)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(L,{children:(0,E.jsx)(z,{children:u(`share_access_approval_minutes`)})}),(0,E.jsx)(R,{children:(0,E.jsx)(Qr,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:p?.shareApprovalMinutes??w().shareApprovalMinutes})})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(L,{children:(0,E.jsx)(z,{children:u(`share_access_denial_seconds`)})}),(0,E.jsx)(R,{children:(0,E.jsx)(Qr,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:p?.shareDenialSeconds??w().shareDenialSeconds})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:(0,E.jsx)(z,{children:u(`password`)})}),(0,E.jsx)(V,{children:u(`share_access_password_note`)}),oa&&(0,E.jsx)(V,{children:u(`share_access_password_is_set`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)($r,{autoComplete:`new-password`,onChange:e=>aa(e.target.value),placeholder:u(`password`),type:`password`,value:ia}),(0,E.jsxs)(q,{disabled:ia.length===0,onClick:()=>void Vo(),type:`button`,children:[(0,E.jsx)(t,{size:13}),u(`save`)]}),oa&&(0,E.jsxs)(ni,{onClick:()=>void Ho(),type:`button`,children:[(0,E.jsx)(m,{size:13}),u(`clear`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`share_access_https`)}),(0,E.jsx)(V,{children:u(`share_access_https_note`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:p?.shareHttps??w().shareHttps,children:p?.shareHttps?u(`active`):u(`off`)}),(0,E.jsx)(W,{$on:p?.shareHttps??w().shareHttps,disabled:!p,onClick:()=>void $({shareHttps:!(p?.shareHttps??w().shareHttps)}),title:p?.shareHttps?u(`share_access_https_off`):u(`share_access_https_on`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`share_access_certificate`)}),(0,E.jsx)(V,{children:ca?`${ca.subject} · ${u(`share_access_expires`)}: ${new Date(ca.expiresAt).toLocaleString()}`:u(`share_access_certificate_self_signed`)}),ca&&(0,E.jsx)(V,{children:ca.selfSigned?u(`share_access_certificate_self_signed`):u(`share_access_certificate_imported`)}),ma&&(0,E.jsx)(H,{children:ma})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(x,{onClick:()=>void Uo(),type:`button`,children:u(`share_access_import_certificate`)}),(0,E.jsx)(x,{onClick:()=>void Go(),type:`button`,children:u(`share_access_reset_certificate`)})]})]}),ua&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`password`)}),(0,E.jsx)(V,{children:ua})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)($r,{autoComplete:`off`,onChange:e=>pa(e.target.value),placeholder:u(`password`),type:`password`,value:fa}),(0,E.jsx)(x,{onClick:()=>void Wo(),type:`button`,children:u(`ok`)}),(0,E.jsx)(x,{onClick:()=>da(null),type:`button`,children:u(`cancel`)})]})]}),(0,E.jsx)(I,{children:(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:(0,E.jsx)(z,{children:u(`devices`)})}),(0,E.jsx)(V,{children:u(`share_access_devices_note`)})]})}),(0,E.jsx)(Jn,{approvalMinutes:p?.shareApprovalMinutes??w().shareApprovalMinutes,denialSeconds:p?.shareDenialSeconds??w().shareDenialSeconds})]})]}),(0,E.jsxs)(M,{ref:Q(`startup`),children:[(0,E.jsx)(j,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>Y({id:`startup`,label:`startup`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`start_with_the_computer`)}),(0,E.jsx)(V,{children:u(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),va&&(0,E.jsx)(H,{children:va}),ga&&!ga.supported&&(0,E.jsx)(H,{children:u(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!p||ba||ga!==null&&!ga.supported,onChange:e=>void Ko(e),options:[{value:`none`,label:u(`none`)},{value:`shortcut`,label:u(`shortcut`)},{value:`task`,label:u(`scheduled_task`)}],value:ga?.mode??p?.startupMode??w().startupMode,width:170})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`start_hidden_in_the_tray`)}),(0,E.jsx)(V,{children:u(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:p?.startHidden??w().startHidden,disabled:!p,onClick:()=>void $({startHidden:!p?.startHidden}),type:`button`,children:(0,E.jsx)(G,{})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`fonts`),children:[(0,E.jsx)(j,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>Y({id:`fonts`,label:`fonts`})}),(0,E.jsxs)(N,{children:[Nt.map(e=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(e.label)}),(0,E.jsx)(V,{children:u(`falls_back_to_font_until_another_family_is_chosen`,{font:u(e.fallback)})})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Sn,{defaultLabel:u(e.fallback),disabled:!p,fonts:ea,onChange:t=>void Xo(e.id,t),sample:e.sample,value:p?.fonts?.[e.id]??null})})]},e.id)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`reset`)}),(0,E.jsx)(V,{children:u(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,E.jsx)(d,{size:13}),u(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`time`),children:[(0,E.jsx)(j,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>Y({id:`time`,label:`time_format`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:u(`format`)}),(0,E.jsx)(V,{children:u(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,E.jsx)(ki,{children:Vn.map(e=>(0,E.jsx)(Ai,{$active:(p?.timeFormat??w().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:u(e.label)},e.id))}),(p?.timeFormat??w().timeFormat)===`custom`&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(ji,{"aria-label":u(`pattern`),onBlur:so,onChange:e=>Jr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),so()):e.key===`Escape`&&Jr(null)},spellCheck:!1,value:qr??p?.timeFormatPattern??w().timeFormatPattern}),(0,E.jsx)(V,{children:u(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,E.jsxs)(Mi,{children:[(0,E.jsx)(`span`,{children:u(`preview`)}),(0,E.jsx)(`code`,{children:Xe(Hn,p?.timeFormat,qr??p?.timeFormatPattern)})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`relative_times`)}),(0,E.jsx)(V,{children:u(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:p?.relativeTime??w().relativeTime,children:p?.relativeTime??w().relativeTime?u(`active`):u(`off`)}),(0,E.jsx)(W,{$on:p?.relativeTime??w().relativeTime,disabled:!p,onClick:()=>void $({relativeTime:!(p?.relativeTime??w().relativeTime)}),title:u(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`switch_to_the_full_time_after`)}),(0,E.jsx)(V,{children:u(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(_n,{disabled:!(p?.relativeTime??w().relativeTime),minutes:p?.relativeTimeWindowMinutes??w().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`updates`),children:[(0,E.jsx)(j,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:u(`current_version`)}),(0,E.jsx)(U,{children:n?`v${n.version}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:u(`latest_version`)}),(0,E.jsx)(U,{children:F?`v${F.latest}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:F?F.available?u(`version_version_is_available`,{version:F.latest}):u(`you_are_on_the_latest_version`):u(`not_checked_yet`)}),(0,E.jsx)(V,{children:F?.available?u(`the_installer_downloads_installs_itself_and_closes_the_app`):u(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,E.jsxs)(R,{children:[F?.available&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(q,{onClick:()=>void ce(),type:`button`,children:[(0,E.jsx)(Oe,{size:13}),u(`open_release_page`)]}),Z&&(0,E.jsxs)(q,{disabled:K!==null,onClick:()=>void po(),type:`button`,children:[(0,E.jsx)(c,{size:13}),u(`download_and_install`)]})]}),(0,E.jsxs)(q,{disabled:si||K!==null,onClick:()=>void fo(),type:`button`,children:[(0,E.jsx)(d,{size:13}),u(si?`checking`:`check_for_updates`)]}),(0,E.jsxs)(q,{onClick:()=>void ae(),type:`button`,children:[(0,E.jsx)(se,{size:13}),u(`open_log_folder`)]}),(0,E.jsxs)(q,{onClick:()=>void Ot(),type:`button`,children:[(0,E.jsx)(se,{size:13}),u(`open_crash_dumps`)]})]})]}),li&&(0,E.jsx)(I,{children:(0,E.jsx)(H,{children:li})})]})]}),(0,E.jsxs)(M,{ref:Q(`colors`),children:[(0,E.jsx)(j,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>Y({id:`colors`,label:`colors`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:u(`theme`)}),(0,E.jsx)(V,{children:u(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,E.jsx)(ki,{children:Bn.map(e=>(0,E.jsx)(Ai,{$active:(p?.themeMode??w().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:u(e.label)},e.id))})]}),(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:u(`presets`)}),(0,E.jsx)(V,{children:u(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,E.jsxs)(lr,{children:[tt.map(e=>(0,E.jsxs)(ur,{$on:co.toLowerCase()===e.accent&&lo.toLowerCase()===e.secondary,onClick:()=>uo(e.accent,e.secondary),title:`${u(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,E.jsxs)(dr,{$accent:e.accent,$secondary:e.secondary,children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:e.accent}}),(0,E.jsx)(hr,{style:{background:e.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(_r,{children:u(e.name)})]},e.name)),Ea.map((e,t)=>(0,E.jsxs)(vr,{children:[(0,E.jsxs)(ur,{$on:co.toLowerCase()===e.accent.toLowerCase()&&lo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>uo(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,E.jsxs)(dr,{$accent:e.accent,$secondary:e.secondary,children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:e.accent}}),(0,E.jsx)(hr,{style:{background:e.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(_r,{children:e.name})]}),(0,E.jsx)(yr,{onClick:()=>void vo(t),title:u(`remove_preset`),type:`button`,children:(0,E.jsx)(m,{size:9})})]},`${e.name}-${t}`)),P?(0,E.jsxs)(xr,{children:[(0,E.jsxs)(dr,{$accent:P.accent,$secondary:P.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:P.accent}}),(0,E.jsx)(hr,{style:{background:P.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(Sr,{autoFocus:!0,maxLength:24,onChange:e=>Zr({...P,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),_o()):e.key===`Escape`&&(e.preventDefault(),Zr(null))},placeholder:u(`preset_name`),spellCheck:!1,value:P.name}),(0,E.jsxs)(x,{onClick:()=>void _o(),type:`button`,children:[(0,E.jsx)(t,{size:13}),u(`save`)]}),(0,E.jsxs)(x,{onClick:()=>Zr(null),type:`button`,children:[(0,E.jsx)(m,{size:13}),u(`cancel`)]})]}):(0,E.jsxs)(br,{disabled:!p,onClick:()=>Zr({name:``,accent:co,secondary:lo}),title:u(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,E.jsx)(y,{size:12}),u(`add_preset`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`accent_color`)}),(0,E.jsx)(V,{children:u(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(jt,{ariaLabel:u(`accent_color`),disabled:!p,variant:`well`,value:co,onChange:e=>void $({accentColor:e})}),(0,E.jsx)(ri,{children:co.toUpperCase()})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`secondary_color`)}),(0,E.jsx)(V,{children:u(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(jt,{ariaLabel:u(`secondary_color`),disabled:!p,variant:`well`,value:lo,onChange:e=>void $({secondaryColor:e})}),(0,E.jsx)(ri,{children:lo.toUpperCase()})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`reset_colors`)}),(0,E.jsx)(V,{children:u(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(x,{disabled:!p,onClick:()=>{Lt(co),Lt(lo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,E.jsx)(d,{size:13}),u(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`background`),children:[(0,E.jsx)(j,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>Y({id:`background`,label:`background`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:u(`wallpaper`)}),(0,E.jsx)(V,{children:u(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,E.jsx)(_i,{children:(0,E.jsx)(vi,{$active:!p?.backgroundSource,onClick:()=>Ga(null),title:u(`none`),type:`button`,children:(0,E.jsx)(Si,{children:u(`none`)})})}),(0,E.jsxs)(mi,{children:[We.map(e=>(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:u(e.name)}),(0,E.jsx)(_i,{children:e.variants.map(t=>(0,E.jsx)(vi,{$active:p?.backgroundSource===t.id,onClick:()=>Ga(t.id),title:`${u(e.name)} · ${u(t.preset)}`,type:`button`,children:(0,E.jsx)(`img`,{alt:``,src:g===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:u(`motion`)}),(0,E.jsx)(_i,{children:Qe.map(e=>(0,E.jsxs)(vi,{$active:p?.backgroundSource===e.id,onClick:()=>Ga(e.id),title:u(e.name),type:`button`,children:[(0,E.jsx)(`img`,{alt:``,src:e.poster}),(0,E.jsx)(bi,{children:(0,E.jsx)(ne,{size:11})})]},e.id))})]}),(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:u(`custom`)}),(0,E.jsxs)(_i,{children:[(p?.backgroundCustom??[]).map(e=>(0,E.jsx)($n,{active:p?.backgroundSource===`file:${e}`||p?.backgroundSource===`url:${e}`||p?.backgroundSource===e,onRemove:()=>Xa(e),onSelect:()=>Ga(Ve(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,E.jsxs)(xi,{onClick:()=>void Ja(Je),type:`button`,children:[(0,E.jsx)(y,{size:12}),u(`image_2`)]}),(0,E.jsxs)(xi,{onClick:()=>void Ja([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,E.jsx)(y,{size:12}),u(`video`)]})]})]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`image_or_video_url`)}),(0,E.jsx)(V,{children:u(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ai,{onChange:e=>Ca(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ya()},placeholder:`https://…`,value:Sa}),(0,E.jsxs)(x,{disabled:!Ve(Sa),onClick:()=>void Ya(),type:`button`,children:[(0,E.jsx)(y,{size:13}),u(`add`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:u(`blur`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:ze(p?.backgroundBlur??w().backgroundBlur,0,40),max:40,min:0,onChange:e=>Ka({backgroundBlur:Number(e.target.value)}),type:`range`,value:p?.backgroundBlur??w().backgroundBlur}),(0,E.jsxs)(U,{children:[p?.backgroundBlur??w().backgroundBlur,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:u(`saturation`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:ze(p?.backgroundSaturation??w().backgroundSaturation,0,200),max:200,min:0,onChange:e=>Ka({backgroundSaturation:Number(e.target.value)}),type:`range`,value:p?.backgroundSaturation??w().backgroundSaturation}),(0,E.jsxs)(U,{children:[p?.backgroundSaturation??w().backgroundSaturation,`%`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:u(`brightness`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:ze(p?.backgroundBrightness??w().backgroundBrightness,40,150),max:150,min:40,onChange:e=>Ka({backgroundBrightness:Number(e.target.value)}),type:`range`,value:p?.backgroundBrightness??w().backgroundBrightness}),(0,E.jsxs)(U,{children:[p?.backgroundBrightness??w().backgroundBrightness,`%`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`reset_the_look`)}),(0,E.jsx)(V,{children:u(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(x,{disabled:!p||p.backgroundBlur===0&&p.backgroundSaturation===100&&p.backgroundBrightness===100&&!Ha(p.backgroundSource),onClick:qa,type:`button`,children:[(0,E.jsx)(d,{size:13}),u(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`safety`),children:[(0,E.jsx)(j,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>Y({id:`safety`,label:`safety`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:u(`protected_folders`)}),(0,E.jsx)(V,{children:u(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,E.jsx)(Ci,{children:(p?.protectedPaths??[]).map(e=>(0,E.jsxs)(wi,{children:[(0,E.jsx)(Ti,{"aria-label":u(`protected_path`),onBlur:$a,onChange:t=>Wn({from:e,value:t.target.value}),onFocus:()=>Wn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),$a()):e.key===`Escape`&&Wn(null)},spellCheck:!1,value:In?.from===e?In.value:e}),(0,E.jsx)(Fe,{onClick:()=>eo(e),title:u(`remove`),type:`button`,children:(0,E.jsx)(m,{size:10})})]},e))}),(0,E.jsxs)(Di,{children:[(0,E.jsx)(Oi,{"aria-label":u(`new_protected_rule`),onChange:e=>ar(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Qa())},placeholder:`*.log`,spellCheck:!1,value:ir}),(0,E.jsxs)(x,{onClick:Qa,type:`button`,children:[(0,E.jsx)(y,{size:13}),u(`add_the_rule`)]})]}),(0,E.jsxs)(Ei,{children:[(0,E.jsxs)(x,{onClick:()=>void to(),type:`button`,children:[(0,E.jsx)(d,{size:13}),u(`restore_defaults`)]}),(0,E.jsxs)(x,{onClick:()=>void Za(),type:`button`,children:[(0,E.jsx)(se,{size:13}),u(`add_folder_2`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`confirmation_delay`)}),(0,E.jsx)(V,{children:u(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:ze(p?.deleteDelaySeconds??w().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:p?.deleteDelaySeconds??w().deleteDelaySeconds}),(0,E.jsxs)(U,{children:[p?.deleteDelaySeconds??w().deleteDelaySeconds,`s`]})]})]})]})]}),(0,E.jsxs)(M,{ref:Q(`tags`),children:[(0,E.jsx)(j,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(jt,{ariaLabel:u(`color_of_the_new_tag`),value:Nn,onChange:Pn}),(0,E.jsx)(ai,{onChange:e=>Mn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),yo())},placeholder:u(`new_tag`),spellCheck:!1,value:jn})]}),(0,E.jsx)(V,{children:u(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(x,{disabled:k||jn.trim().length===0,onClick:()=>void yo(),type:`button`,children:[(0,E.jsx)(y,{size:13}),u(`add`)]})})]}),kn&&(0,E.jsx)(I,{children:(0,E.jsx)(H,{children:kn})}),wn.length===0&&(0,E.jsx)(I,{children:(0,E.jsx)(V,{children:u(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),wn.map(e=>(0,E.jsx)(I,{children:En?.name===e.name?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(jt,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:k,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void bo(e.name,t)}),(0,E.jsx)(ti,{autoFocus:!0,disabled:k,onChange:t=>Dn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),So()):e.key===`Escape`&&(e.preventDefault(),Dn(null))},value:En.value})]}),(0,E.jsx)(V,{children:u(`press_enter_to_save_escape_to_cancel`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsxs)(x,{disabled:k,onClick:()=>void So(),type:`button`,children:[(0,E.jsx)(t,{size:13}),u(`save`)]}),(0,E.jsxs)(x,{disabled:k,onClick:()=>Dn(null),type:`button`,children:[(0,E.jsx)(m,{size:13}),u(`cancel`)]})]})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(jt,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:k,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void bo(e.name,t)}),(0,E.jsx)(z,{children:e.name})]}),(0,E.jsx)(V,{children:ot(u,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsxs)(x,{disabled:k,onClick:()=>Dn({name:e.name,value:e.name}),type:`button`,children:[(0,E.jsx)(xe,{size:13}),u(`edit`)]}),(0,E.jsxs)(ni,{disabled:k,onClick:()=>void xo(e.name),type:`button`,children:[(0,E.jsx)(te,{size:13}),u(`remove`)]})]})]})},e.name))]})]}),(0,E.jsxs)(M,{ref:Q(`files-view`),children:[(0,E.jsx)(j,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>Y({id:`files-view`,label:`files_view`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`default_view`)}),(0,E.jsx)(V,{children:u(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(di,{children:[(0,E.jsx)(fi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:u(`list`)}),(0,E.jsx)(fi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:u(`grid`)})]})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`list_icon_size`)}),(0,E.jsx)(V,{children:u(`the_icon_in_the_list_rows`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:ze(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,E.jsxs)(U,{children:[X.iconSize,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`grid_size`)}),(0,E.jsx)(V,{children:u(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:ze(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,E.jsxs)(U,{children:[X.gridSize,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`selection_checkboxes`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,E.jsx)(W,{$on:p?.showCheckboxes??w().showCheckboxes,disabled:!p,onClick:()=>void $({showCheckboxes:!(p?.showCheckboxes??w().showCheckboxes)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`open_with_a_single_click`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,E.jsx)(W,{$on:p?.openOnSingleClick??w().openOnSingleClick,disabled:!p,onClick:()=>void $({openOnSingleClick:!(p?.openOnSingleClick??w().openOnSingleClick)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`open_the_file_tray_while_dragging`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,E.jsx)(W,{$on:p?.trayAutoShow??w().trayAutoShow,disabled:!p,onClick:()=>void $({trayAutoShow:!(p?.trayAutoShow??w().trayAutoShow)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`confirm_before_deleting`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,E.jsx)(W,{$on:p?.confirmDelete??w().confirmDelete,disabled:!p,onClick:()=>void $({confirmDelete:!(p?.confirmDelete??w().confirmDelete)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`automatic_rename_suffix`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!p,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:p?.conflictNameStyle??w().conflictNameStyle,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`default_conflict_handling`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!p,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:u(`no_action_selected`)},{value:`overwrite`,label:u(`overwrite`)},{value:`rename`,label:u(`rename`)},{value:`skip`,label:u(`skip`)}],value:p?.conflictDefaultAction??w().conflictDefaultAction,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`remember_the_last_conflict_choice`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:p?.conflictRememberChoice??w().conflictRememberChoice,disabled:!p,onClick:()=>void $({conflictRememberChoice:!(p?.conflictRememberChoice??w().conflictRememberChoice)}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`play_audio_in_video_previews`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,E.jsx)(W,{$on:p?.previewVideoAudio??w().previewVideoAudio,disabled:!p,onClick:()=>void $({previewVideoAudio:!(p?.previewVideoAudio??w().previewVideoAudio)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`autoplay_video_previews`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,E.jsx)(W,{$on:p?.previewVideoAutoplay??w().previewVideoAutoplay,disabled:!p,onClick:()=>void $({previewVideoAutoplay:!(p?.previewVideoAutoplay??w().previewVideoAutoplay)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`preview_panel_under_the_list`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,E.jsx)(W,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsx)(I,{children:(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:u(`columns`)}),(0,E.jsx)(C,{})]}),(0,E.jsx)(V,{children:u(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,E.jsx)(I,{children:(0,E.jsxs)(Ni,{children:[rt.map(e=>(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Co(e.id),type:`checkbox`}),(0,E.jsx)(`span`,{children:u(e.label)})]},e.id)),(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Co(`linkTarget`),type:`checkbox`}),(0,E.jsx)(`span`,{children:u(`link_target_after_the_name`)})]})]})})]}),(0,E.jsxs)(Ui,{children:[u(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,E.jsx)(C,{}),` `,u(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,E.jsxs)(M,{ref:Q(`context-menu`),children:[(0,E.jsx)(j,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>Y({id:`context-menu`,label:`context_menu`})}),(0,E.jsxs)(N,{children:[zt.map(e=>{let t=Oa.filter(t=>t.scope===e.id);return t.length===0?null:(0,E.jsx)(I,{children:(0,E.jsxs)(Wi,{children:[(0,E.jsx)(Gi,{children:u(e.label)}),(0,E.jsx)(Ni,{children:t.map(e=>(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:!Da.has(e.id),disabled:!p,onChange:()=>void wo(e.id),type:`checkbox`}),(0,E.jsx)(`span`,{children:u(Gt(e,Z))})]},e.id))})]})},e.id)}),(0,E.jsx)(I,{children:(0,E.jsxs)(Wi,{children:[(0,E.jsx)(Gi,{children:u(`preview`)}),(0,E.jsx)(Ki,{children:ka.map(e=>(0,E.jsxs)(qi,{children:[(0,E.jsx)(Ji,{children:e.icon}),(0,E.jsx)(Yi,{children:u(Gt(e,Z))}),e.submenu&&(0,E.jsx)(je,{size:12})]},e.id))})]})})]})]}),(0,E.jsxs)(M,{ref:Q(`shortcuts`),children:[(0,E.jsx)(j,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>Y({id:`shortcuts`,label:`shortcuts`})}),(0,E.jsxs)(N,{children:[Rn.map(({id:e,label:t,note:n})=>{let r=Mo(e),i=O?.action===e,a=Po(e);return(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(t)}),(0,E.jsx)(V,{children:u(n)}),a.length>0&&(0,E.jsx)(Vi,{children:u(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(Fi,{children:[r.map((t,n)=>(0,E.jsxs)(Ii,{$conflict:(No.get(t)?.length??0)>1,$listening:i&&O.index===n,children:[(0,E.jsx)(Li,{onClick:()=>vn({action:e,index:n}),title:u(`click_to_record_this_shortcut_again`),type:`button`,children:i&&O.index===n?yn.length>0?`${Jt(yn)} + …`:u(`press_a_key`):Jt(t)}),(0,E.jsx)(Ri,{onClick:()=>Io(e,n),title:u(`remove`),type:`button`,children:(0,E.jsx)(m,{size:9})})]},t+`-`+n)),r.length===0&&(0,E.jsx)(zi,{children:u(`none`)}),(0,E.jsx)(Bi,{$listening:i&&O.index<0,onClick:()=>vn({action:e,index:-1}),title:u(`add`),type:`button`,children:i&&O.index<0?yn.length>0?`${Jt(yn)} + …`:u(`press_a_key`):(0,E.jsx)(y,{size:11})})]})})]},e)}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`reset`)}),(0,E.jsx)(V,{children:u(`back_to_the_default_combination_for_every_action`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void $({shortcuts:Yt(qt()),globalHotkey:null}),type:`button`,children:[(0,E.jsx)(d,{size:13}),u(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`memory`),children:[(0,E.jsx)(j,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(z,{children:u(`process_memory`)}),(0,E.jsx)(U,{children:v?`${Ie(v.private)} · ${kr(v.private,v.available)}`:`—`})]}),(0,E.jsx)(et,{duration:220,floor:2,height:6,radius:3,ratio:v?v.private/Math.max(v.available,1):0,tone:Re(v?v.private/Math.max(v.available,1):0)}),(0,E.jsx)(V,{children:v?u(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:Ie(v.available),resident:Ie(v.workingSet)}):u(`reading_the_current_usage`)})]}),(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(z,{children:u(`managed_heap`)}),(0,E.jsx)(U,{children:v?`${Ie(v.managed)} · ${kr(v.managed,v.private)}`:`—`})]}),(0,E.jsx)(et,{duration:220,floor:2,height:6,radius:3,ratio:v?v.managed/Math.max(v.private,1):0,tone:`var(--accent-secondary)`}),(0,E.jsx)(V,{children:u(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(z,{children:u(`native_and_runtime`)}),(0,E.jsx)(U,{children:v?`${Ie(Math.max(0,v.private-v.managed))} · ${kr(Math.max(0,v.private-v.managed),v.private)}`:`—`})]}),(0,E.jsx)(et,{duration:220,floor:2,height:6,radius:3,ratio:v?Math.max(0,v.private-v.managed)/Math.max(v.private,1):0,tone:`var(--accent-primary)`}),(0,E.jsx)(V,{children:u(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`free_memory`)}),(0,E.jsx)(V,{children:u(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void Et().then(ke),type:`button`,children:[(0,E.jsx)(ve,{size:13}),u(`trim_now`)]})})]}),Z&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`release_webview_memory`)}),(0,E.jsx)(V,{children:u(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{disabled:Ae,onClick:()=>{Me(!0),kt().finally(()=>Me(!1))},type:`button`,children:[(0,E.jsx)(ve,{size:13}),u(`release_now`)]})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`automatic_trim`)}),(0,E.jsx)(V,{children:u(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:p?.memoryAutoTrim??w().memoryAutoTrim,disabled:!p,onClick:()=>void $({memoryAutoTrim:!(p?.memoryAutoTrim??w().memoryAutoTrim)}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`heap_threshold_mb`)}),(0,E.jsx)(V,{children:u(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Qr,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:p?.memoryTrimThresholdMb??w().memoryTrimThresholdMb})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`check_every_seconds`)}),(0,E.jsx)(V,{children:u(`seconds_between_background_memory_checks`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Qr,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:p?.memoryTrimIntervalSeconds??w().memoryTrimIntervalSeconds})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`trim_when_hidden_to_the_tray`)}),(0,E.jsx)(V,{children:u(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:p?.memoryTrimOnTray??w().memoryTrimOnTray,disabled:!p,onClick:()=>void $({memoryTrimOnTray:!(p?.memoryTrimOnTray??w().memoryTrimOnTray)}),type:`button`,children:(0,E.jsx)(G,{})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`overview`),children:[(0,E.jsx)(j,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>Y({id:`overview`,label:`overview`})}),(0,E.jsx)(N,{children:(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`recent_items`)}),(0,E.jsx)(V,{children:u(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(ai,{max:50,min:0,onChange:e=>void Lo(Number(e.target.value)),type:`number`,value:p?.recentLimit??w().recentLimit})})]})})]}),(0,E.jsxs)(M,{ref:Q(`gallery`),children:[(0,E.jsx)(j,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>Y({id:`gallery`,label:`gallery`})}),(0,E.jsxs)(N,{children:[(p?.galleryRoots??[]).map(e=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:at(e)}),(0,E.jsx)(V,{children:e})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Hi,{onClick:()=>void qo((p?.galleryRoots??[]).filter(t=>t!==e)),title:u(`stop_scanning_this_folder`),type:`button`,children:(0,E.jsx)(m,{size:12})})})]},e)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`scan_folders`)}),(0,E.jsx)(V,{children:(p?.galleryRoots??[]).length===0?u(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):u(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void Jo(),type:`button`,children:[(0,E.jsx)(se,{size:13}),u(`choose_folder`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`icons`),children:[(0,E.jsx)(j,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>Y({id:`icons`,label:`icons`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`use_system_file_icons`)}),(0,E.jsx)(V,{children:u(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,E.jsx)(W,{$on:p?.systemIcons??w().systemIcons,disabled:!p,onClick:()=>void $({systemIcons:!p?.systemIcons}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`use_custom_folder_icons`)}),(0,E.jsx)(V,{children:u(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,E.jsx)(W,{$on:p?.customFolderIcons??w().customFolderIcons,disabled:!p,onClick:()=>void $({customFolderIcons:!p?.customFolderIcons}),type:`button`,children:(0,E.jsx)(G,{})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`extension-icons`),children:[(0,E.jsx)(j,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>Y({id:`extension-icons`,label:`icons_by_extension`})}),(0,E.jsxs)(N,{children:[Object.entries(p?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:e}),(0,E.jsx)(V,{children:Zn(u,t)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Qn,{source:t}),(0,E.jsx)(Hi,{onClick:()=>void Ao(e,null),title:u(`remove_this_rule`),type:`button`,children:(0,E.jsx)(m,{size:12})})]})]},e)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`add_a_rule`)}),(0,E.jsx)(V,{children:u(`extension_and_the_icon_to_draw_for_it`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ai,{onChange:e=>Se(e.target.value),placeholder:`.psd`,spellCheck:!1,value:be}),(0,E.jsxs)(ui,{children:[(0,E.jsx)(Hi,{onClick:()=>De(e=>!e),title:u(`choose_the_icon`),type:`button`,children:(0,E.jsx)(Qn,{source:Ce})}),_&&(0,E.jsx)(Mt,{allowDefault:!1,onClose:()=>De(!1),onPick:e=>{we(e??`file`),De(!1)},value:Ce})]}),(0,E.jsx)(Hi,{onClick:()=>void Yo(),title:u(`add_the_rule`),type:`button`,children:(0,E.jsx)(y,{size:13})})]})]})]})]}),(0,E.jsxs)(M,{ref:Q(`folder-index`),children:[(0,E.jsx)(j,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>Y({id:`folder-index`,label:`folder_index`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,E.jsx)(V,{children:u(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,E.jsx)(W,{$on:p?.writeDirectoryIndex??w().writeDirectoryIndex,disabled:!p,onClick:()=>void $({writeDirectoryIndex:!p?.writeDirectoryIndex}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`folder_size_lifetime`)}),(0,E.jsx)(V,{children:u(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(ai,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:p?.directoryIndexSizeDays??w().directoryIndexSizeDays})})]}),(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:u(`directory_index_blacklist`)}),(0,E.jsx)(V,{children:u(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,E.jsx)(Ci,{children:(p?.directoryIndexBlacklist??[]).map(e=>(0,E.jsxs)(wi,{children:[(0,E.jsx)(Ti,{"aria-label":u(`directory_index_blacklist_rule`),onBlur:no,onChange:t=>tr({from:e,value:t.target.value}),onFocus:()=>tr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),no()):e.key===`Escape`&&tr(null)},spellCheck:!1,value:qn?.from===e?qn.value:e}),(0,E.jsx)(Fe,{onClick:()=>ao(e),title:u(`remove`),type:`button`,children:(0,E.jsx)(m,{size:10})})]},e))}),(0,E.jsxs)(Di,{children:[(0,E.jsx)(Oi,{"aria-label":u(`directory_index_blacklist_rule`),onChange:e=>Kr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ro())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Gr}),(0,E.jsxs)(x,{onClick:ro,type:`button`,children:[(0,E.jsx)(y,{size:13}),u(`add_the_rule`)]})]}),(0,E.jsxs)(Ei,{children:[(0,E.jsxs)(x,{onClick:oo,type:`button`,children:[(0,E.jsx)(d,{size:13}),u(`restore_defaults`)]}),(0,E.jsxs)(x,{onClick:()=>void io(),type:`button`,children:[(0,E.jsx)(se,{size:13}),u(`add_folder_2`)]})]})]})]}),!(p?.writeDirectoryIndex??w().writeDirectoryIndex)&&(0,E.jsx)($e,{lineHeight:1.6,padding:`9px 11px`,size:11,children:Xn(u,n?.platform)})]}),(0,E.jsxs)(M,{ref:Q(`files`),children:[(0,E.jsx)(j,{note:`what_the_listings_include`,title:`files`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:u(`show_hidden_files`)}),(0,E.jsxs)(V,{children:[u(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),f?.overridden&&(0,E.jsx)(ei,{disabled:he,onClick:()=>void Eo(null),type:`button`,children:u(`follow_system`)})]})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:f?.showHidden??!1,children:f?.overridden?Yn(u,f.showHidden):u(`follow_system`)}),(0,E.jsx)(W,{$on:f?.showHidden??!1,disabled:!f||he,onClick:()=>void Eo(!(f?.showHidden??!1)),title:u(`show_hidden_files`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:u(`protected_operating_system_files`)}),(0,E.jsx)(U,{children:Yn(u,f?.showSystem)})]})]}),(0,E.jsx)(Ui,{children:u(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,E.jsxs)(Cr,{onClick:()=>Cn(!0),type:`button`,children:[(0,E.jsx)(Oe,{size:13}),u(`open_source_attribution`)]})]}),(0,E.jsxs)(wr,{"aria-label":u(`settings_sections`),onWheel:Ba,ref:Pa,children:[(0,E.jsx)(Tr,{children:u(`sections`)}),(0,E.jsx)(Er,{children:A.map(({id:e,label:t})=>(0,E.jsxs)(Dr,{$active:Qi===e,"data-section":e,onClick:()=>Ra(e),type:`button`,children:[(0,E.jsx)(or,{children:Gn[t]}),(0,E.jsx)(`span`,{children:u(t)})]},e))}),(0,E.jsx)(Or,{children:u(`changes_are_saved_as_you_make_them`)})]}),xn&&(0,E.jsx)(T.Suspense,{fallback:null,children:(0,E.jsx)(Fn,{onClose:()=>Cn(!1)})}),Xi&&(0,E.jsx)(Ct,{confirmLabel:u(`restore_defaults`),message:u(`restore_section_to_its_defaults`,{section:u(Xi.label)}),onCancel:()=>Y(null),onConfirm:()=>{let e=Xi;Y(null),Va(e.id)},open:!0,title:u(`restore_defaults`)}),K&&(0,un.createPortal)((0,E.jsx)(Mr,{children:(0,E.jsxs)(Nr,{"aria-modal":`true`,role:`dialog`,children:[(0,E.jsxs)(Pr,{children:[(0,E.jsx)(`h2`,{children:u(`software_update`)}),(0,E.jsx)(`p`,{children:F?.latest?u(`version_version`,{version:F.latest}):u(`preparing_the_update`)})]}),(0,E.jsx)(Fr,{children:u(`changelog`)}),K.changelog?(0,E.jsx)(Ir,{onClick:Rr,children:(0,E.jsx)(Ee,{source:K.changelog})}):(0,E.jsx)(Lr,{children:K.phase===`changelog`?u(`loading_the_changelog`):u(`the_changelog_could_not_be_loaded`)}),(0,E.jsxs)(zr,{children:[(0,E.jsx)(`span`,{children:Ar(K,u)}),(0,E.jsx)(`span`,{children:jr(K)})]}),(0,E.jsx)(Br,{children:(0,E.jsx)(Vr,{$percent:Math.max(0,Math.min(100,K.percent))})}),K.error&&(0,E.jsx)(H,{children:K.error}),(0,E.jsxs)(Hr,{children:[(K.phase===`changelog`||K.phase===`downloading`)&&(0,E.jsxs)(q,{onClick:()=>void ho(),type:`button`,children:[(0,E.jsx)(m,{size:13}),u(`cancel`)]}),K.phase===`ready`&&(0,E.jsxs)(q,{onClick:()=>void go(),type:`button`,children:[(0,E.jsx)(de,{size:13}),u(`install_update`)]}),K.phase===`installing`&&(0,E.jsxs)(q,{disabled:!0,type:`button`,children:[(0,E.jsx)(d,{size:13}),u(`installing`)]}),(K.phase===`ready`||K.phase===`error`||K.phase===`cancelled`||K.phase===`installing`)&&(0,E.jsxs)(q,{onClick:()=>J(null),type:`button`,children:[(0,E.jsx)(m,{size:13}),u(`close`)]})]})]})}),document.body)]})}function Jn({approvalMinutes:e,denialSeconds:t}){let n=fe(),[r,i]=(0,T.useState)([]),[a,o]=(0,T.useState)(!1),[s,c]=(0,T.useState)(()=>Date.now());(0,T.useEffect)(()=>{let e=window.setInterval(()=>c(Date.now()),1e3);return()=>window.clearInterval(e)},[]),(0,T.useEffect)(()=>{let e=()=>void an().then(i,()=>i([]));if(e(),g.available)return g.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,T.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&an().then(i,()=>void 0)},[s,r]);let ee=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},l=async(e,t,n)=>{o(!0);try{i(await sn(e,t,n))}finally{o(!1)}},ne=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await on())}finally{o(!1)}}},re=async e=>{o(!0);try{i(await tn(e))}finally{o(!1)}},ie=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ae=r.filter(e=>e.state===`allowed`||e.state===`denied`),u=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,E.jsxs)(Gr,{children:[ae.length>0&&(0,E.jsxs)(qr,{children:[(0,E.jsxs)(F,{children:[n(`devices`),` · `,ae.length]}),(0,E.jsx)(Xr,{disabled:a,onClick:()=>void ne(),title:n(`share_access_clear_devices`),type:`button`,children:(0,E.jsx)(te,{size:13})})]}),ae.length===0&&(0,E.jsx)(Kr,{children:n(`share_access_no_devices`)}),ae.map(r=>(0,E.jsxs)(Jr,{children:[(0,E.jsxs)(P,{children:[(0,E.jsx)(Zr,{children:r.name||r.address||r.id}),(0,E.jsxs)(F,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,E.jsxs)(F,{title:u(r),children:[ie(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:ee(r.expiresAt)})]})]}),(0,E.jsxs)(Yr,{children:[(0,E.jsx)(Le,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);l(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,E.jsx)(Xr,{disabled:a,onClick:()=>void re(r.id),title:n(`remove`),type:`button`,children:(0,E.jsx)(te,{size:13})})]})]},r.id))]})}function Yn(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function Xn(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function Zn(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function Qn({source:e}){let t=vt(e.startsWith(`file:`)?e.slice(5):null);return(0,E.jsx)(J,{children:t?(0,E.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,E.jsx)(Ht,{name:e,size:16})})}function $n({path:e,active:t,onSelect:n,onRemove:r}){let i=fe(),a=Ve(e),o=gt(a?null:e),s=a?e:o,c=He(e.split(/[?#]/)[0]);return(0,E.jsxs)(yi,{children:[(0,E.jsxs)(vi,{$active:t,onClick:n,title:e,type:`button`,children:[s&&(c?(0,E.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${s}#t=0.5`}):(0,E.jsx)(`img`,{alt:``,src:s})),c&&(0,E.jsx)(bi,{children:(0,E.jsx)(ne,{size:11})})]}),(0,E.jsx)(K,{onClick:r,title:i(`remove`),type:`button`,children:(0,E.jsx)(m,{size:9})})]})}function er({value:e,options:n,onChange:r,disabled:i}){let a=fe(),[o,s]=(0,T.useState)(null),c=(0,T.useRef)(null);return(0,T.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(oi,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:i,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,E.jsx)(`span`,{children:tr(a,e)}),(0,E.jsx)(si,{children:(0,E.jsx)(je,{size:11})})]}),o&&(0,un.createPortal)((0,E.jsx)(ci,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:n.map(n=>(0,E.jsxs)(li,{$active:n===e,"aria-selected":n===e,onClick:()=>{r(n),s(null)},role:`option`,type:`button`,children:[(0,E.jsx)(`span`,{children:tr(a,n)}),n===e&&(0,E.jsx)(t,{size:11})]},n))}),document.body)]})}function tr(e,t){return t===Un?e(`system_default`):Wn[t]??t}function j({title:e,note:t,global:n=!1,onReset:r}){let i=fe();return(0,E.jsxs)(ir,{children:[(0,E.jsxs)(`h2`,{children:[(0,E.jsx)(or,{children:Gn[e]}),i(e),n&&(0,E.jsx)(C,{})]}),(0,E.jsx)(`p`,{children:i(t)}),r&&(0,E.jsx)(ar,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,E.jsx)(d,{size:12})})]})}var nr=_.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,rr=_.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,M=_.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,ir=_.header`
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
`,ar=_.button`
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
`,or=_.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,N=_.div`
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
`,sr=_.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,cr=_.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,lr=_.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,ur=_.button`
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
`,dr=_.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,fr=_.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,pr=_.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,mr=_.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,hr=_.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,gr=_.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,_r=_.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vr=_.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,yr=_(Fe)`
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
`,br=_.button`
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
`,xr=_.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Sr=_(b)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,Cr=_.button`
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
`,wr=_.nav`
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
`,Tr=_.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${Ge}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Er=_.div`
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
`,Dr=_.button`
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

    ${({$active:e})=>e&&he`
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
`,Or=_.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function kr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Ar(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function jr(e){return e.total>0?`${Ie(e.downloaded)} / ${Ie(e.total)}`:e.downloaded>0?Ie(e.downloaded):``}var Mr=_.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Nr=_.div`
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
`,Pr=_.div`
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
`,Fr=_.span`
    margin-top: 4px;
    ${Ge}
`,Ir=_.div`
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
`,Lr=_.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Rr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),i(t.href))}var zr=_.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Br=_.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Vr=_.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Hr=_.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Ur=_.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Wr=_.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Gr=_.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Kr=_.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,qr=_.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,Jr=_.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Yr=_.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,Xr=_(Fe)`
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
`,P=_.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Zr=_.span`
    color: var(--text-primary);
    font-size: 12px;
`,F=_.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,Qr=_(b)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,$r=_(b)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,I=_.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,L=_.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,R=_.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,z=_.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,B=_.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,V=_.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,H=_.span`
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
`,U=_.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ei=_.button`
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
`,ti=_(b)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ni=_(x)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,ri=_.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ii=_.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,W=_.button`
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
`,G=_.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,ai=_(b)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,oi=_.button`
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
`,si=_.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,ci=_.div`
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
`,li=_.button`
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
`,ui=_.span`
    position: relative;
    display: inline-flex;
`,di=_.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,fi=_.button`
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
`,pi=_(S)`
    width: 150px;
`,mi=_.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,hi=_.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,gi=_.span`
    ${Ge}
    letter-spacing: 0.1em;
`,_i=_.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,vi=_.button`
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
`,yi=_.div`
    position: relative;
    width: 102px;
    height: 58px;
`,K=_.button`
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
`,bi=_.span`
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
`,xi=_.button`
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
`,Si=_.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,Ci=_.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,wi=_.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Ti=_.input`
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
`,Ei=_.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Di=_.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Oi=_(Ue)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,ki=_.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ai=_.button`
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
`,ji=_(b)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Mi=_.div`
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
`,Ni=_.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Pi=_.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Fi=_.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Ii=_.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Li=_.button`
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
`,Ri=_.button`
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
`,zi=_.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Bi=_.button`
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
`,Vi=_.span`
    font-size: 10px;
    color: #fbbf24;
`,q=_(x)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Hi=_.button`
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
`,J=_.span`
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
`,Ui=_.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,Wi=_.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,Gi=_.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Ki=_.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${De}
`,qi=_.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,Ji=_.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,Yi=_.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{qn as SettingsView};