const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-DHR_G_HR.js","assets/panel-CBwC6A6q.js","assets/scrollbars-jeUqtlMG.js","assets/scrollbars-BTXygTQ6.css","assets/dialog-BkyNY2eY.js"])))=>i.map(i=>d[i]);
import{Bt as e,C as t,Ct as n,G as r,Gt as i,Ht as a,It as o,Kt as s,L as c,Lt as l,Mt as ee,N as u,Pt as te,T as ne,U as re,Ut as ie,V as d,Vt as ae,W as oe,Wt as se,Yt as ce,_n as le,_t as ue,an as de,at as fe,bt as f,ct as p,et as pe,fn as me,ht as he,in as ge,it as m,j as h,kt as g,ln as _,lt as _e,m as ve,mn as ye,mt as be,nt as xe,on as Se,ot as Ce,pn as v,q as we,qt as Te,r as Ee,rt as De,s as y,t as Oe,ut as ke,vt as b,w as Ae,x as je,xt as Me,zt as Ne}from"./panel-CBwC6A6q.js";import{$ as Pe,At as Fe,B as Ie,F as Le,K as Re,L as ze,Nt as Be,Tt as Ve,V as He,X as Ue,ct as We,d as Ge,et as Ke,gt as qe,it as Je,nt as Ye,ot as Xe,pt as Ze,q as x,r as S,rt as Qe,st as $e,vt as et,xt as tt,z as C,zt as nt}from"./scrollbars-jeUqtlMG.js";import{$ as rt,B as it,F as w,G as at,H as ot,I as st,J as ct,L as lt,R as ut,W as dt,at as ft,i as pt,it as mt,j as ht,u as gt,z as _t}from"./files-Mkosgoqt.js";import{A as vt,B as yt,D as bt,E as xt,H as St,I as Ct,L as wt,O as Tt,R as Et,U as Dt,V as Ot,W as kt,a as At,b as jt,d as Mt,g as Nt,h as Pt,i as Ft,m as It,t as Lt,z as Rt}from"./main-BVb-WKHd.js";import{A as zt,B as Bt,F as Vt,I as Ht,J as Ut,K as Wt,M as Gt,P as Kt,V as qt,W as Jt,X as Yt,Y as Xt,a as Zt,b as Qt,c as $t,g as en,h as tn,i as nn,j as rn,l as an,n as on,v as sn,x as cn}from"./share-2foSersx.js";import{t as ln}from"./textSearch-BPDB-5Ar.js";var T=le(ye(),1),un=nt();async function dn(){return _.available?(await _.request(`app.tags`)).tags:[]}async function fn(e){return!_.available||!e?!1:(await _.request(`app.tags.delete`,{name:e})).ok}async function pn(e,t){return!_.available||!e?[]:(await _.request(`app.tags.create`,{name:e,color:t})).tags}async function mn(e,t){return!_.available||!e?!1:(await _.request(`app.tags.color`,{name:e,color:t})).ok}async function hn(e,t){return!_.available||!e||!t?!1:(await _.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var E=Se(),D=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],gn=5256e3,O=1;function _n({minutes:e,disabled:t,onChange:n}){let r=de(),[i,a]=(0,T.useState)(()=>vn(e)),[o,s]=(0,T.useState)(()=>yn(e,vn(e))),[c,l]=(0,T.useState)(!1);(0,T.useEffect)(()=>{if(c)return;let t=vn(e);a(t),s(yn(e,t))},[e,c]);let ee=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(gn,Math.max(O,r*e.minutes)))};return(0,E.jsxs)(bn,{children:[(0,E.jsx)(xn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(gn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),ee(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,E.jsx)(Le,{disabled:t,onChange:e=>{let t=D.find(t=>t.id===e)??D[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),ee(t,r)},options:D.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function vn(e){for(let t=D.length-1;t>=0;t--)if(e%D[t].minutes===0)return D[t];return D[0]}function yn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var bn=v.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,xn=v(C)`
    width: 72px;
    font-size: 12px;
`;function Sn({value:e,fonts:n,defaultLabel:r,sample:i,disabled:a,onChange:o}){let s=de(),[c,l]=(0,T.useState)(null),[ee,u]=(0,T.useState)(``),te=(0,T.useRef)(null),ne=(0,T.useRef)(null),re=(0,T.useMemo)(()=>{let e=ee.trim().toLowerCase();return e.length===0?n:n.filter(t=>t.toLowerCase().includes(e))},[n,ee]);Ye(te,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,T.useEffect)(()=>{c&&ne.current?.focus()},[c]);let ie=()=>{if(c){l(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;u(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},d=e=>{o(e),l(null)};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(Cn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ie,ref:te,type:`button`,children:[(0,E.jsx)(wn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??r}),(0,E.jsx)(Tn,{children:`▾`})]}),c&&(0,un.createPortal)((0,E.jsxs)(En,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,E.jsxs)(Dn,{children:[(0,E.jsx)(Me,{size:12}),(0,E.jsx)(k,{onChange:e=>u(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:ee})]}),(0,E.jsxs)(On,{children:[(0,E.jsxs)(kn,{$active:!e,"aria-selected":!e,onClick:()=>d(null),role:`option`,type:`button`,children:[(0,E.jsxs)(jn,{children:[r,` `,(0,E.jsx)(Nn,{children:s(`default_2`)})]}),!e&&(0,E.jsx)(t,{size:11})]}),re.map(n=>(0,E.jsxs)(kn,{$active:e===n,"aria-selected":e===n,onClick:()=>d(n),role:`option`,type:`button`,children:[(0,E.jsxs)(An,{children:[(0,E.jsx)(jn,{children:n}),(0,E.jsx)(Mn,{style:{fontFamily:`"${n}"`},children:i})]}),e===n&&(0,E.jsx)(t,{size:11})]},n)),re.length===0&&(0,E.jsx)(Pn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var Cn=v.button`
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
`,wn=v.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tn=v.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,En=v.div`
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
`,Dn=v.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,k=v.input`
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
`,On=v.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,kn=v.button`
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
`,An=v.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,jn=v.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mn=v.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Nn=v.span`
    color: var(--text-muted);
    font-size: 10px;
`,Pn=v.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Fn=(0,T.lazy)(()=>Lt(()=>import(`./AttributionDialog-DHR_G_HR.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3,4]))),In=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Ln=`globalHotkey`,Rn=[...In,{id:Ln,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],zn=`en`,Bn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Vn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Hn=new Date(2026,10,5,16,8).getTime(),Un=`system`,Wn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},A=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Gn={application:(0,E.jsx)(we,{size:13}),share_access:(0,E.jsx)(n,{size:13}),startup:(0,E.jsx)(ue,{size:13}),fonts:(0,E.jsx)(r,{size:13}),time_format:(0,E.jsx)(ne,{size:13}),updates:(0,E.jsx)(f,{size:13}),colors:(0,E.jsx)(ke,{size:13}),background:(0,E.jsx)(he,{size:13}),safety:(0,E.jsx)(fe,{size:13}),tags:(0,E.jsx)(g,{size:13}),files_view:(0,E.jsx)(m,{size:13}),context_menu:(0,E.jsx)(Ce,{size:13}),shortcuts:(0,E.jsx)(xe,{size:13}),memory:(0,E.jsx)(u,{size:13}),overview:(0,E.jsx)(p,{size:13}),gallery:(0,E.jsx)(je,{size:13}),icons:(0,E.jsx)(pe,{size:13}),icons_by_extension:(0,E.jsx)(re,{size:13}),folder_index:(0,E.jsx)(_e,{size:13}),files:(0,E.jsx)(d,{size:13})},Kn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function qn({appInfo:n,focusSection:r,onSettingsChanged:u,find:ne,onSearchMatches:re}){let d=de(),[le,fe]=(0,T.useState)([]),[p,pe]=(0,T.useState)(null),[me,he]=(0,T.useState)(!1),[m,g]=(0,T.useState)(null),_=ce($e(m?.themeMode)),[ye,xe]=(0,T.useState)(``),[Se,Ce]=(0,T.useState)(`file`),[v,Ee]=(0,T.useState)(!1),[y,Oe]=(0,T.useState)(null),[ke,je]=(0,T.useState)(!1),[Me,Ie]=(0,T.useState)(Ct),[ze,Ke]=(0,T.useState)(!1),[Ye,C]=(0,T.useState)(null),[nt,ft]=(0,T.useState)(null),[mt,It]=(0,T.useState)(null),[Lt,Ht]=(0,T.useState)(!1),[tn,an]=(0,T.useState)(null),[on,sn]=(0,T.useState)(!1),[D,gn]=(0,T.useState)(null),[O,vn]=(0,T.useState)(null),[yn,bn]=(0,T.useState)(``),[xn,Cn]=(0,T.useState)(!1),[wn,Tn]=(0,T.useState)([]),[En,Dn]=(0,T.useState)(null),[k,On]=(0,T.useState)(!1),[kn,An]=(0,T.useState)(null),[jn,Mn]=(0,T.useState)(``),[Nn,Pn]=(0,T.useState)(xt),[In,Wn]=(0,T.useState)(null),[qn,tr]=(0,T.useState)(null),[ir,ar]=(0,T.useState)(``),[Gr,Kr]=(0,T.useState)(``),[qr,Jr]=(0,T.useState)(null),[Yr,Xr]=(0,T.useState)({}),[P,Zr]=(0,T.useState)(null),[F,oi]=(0,T.useState)(null),[si,ci]=(0,T.useState)(!1),[li,yi]=(0,T.useState)(null),[K,J]=(0,T.useState)(null),[Xi,Y]=(0,T.useState)(null),Zi=(0,T.useRef)(!1),[Qi,$i]=(0,T.useState)(A[0].id),[ea,ta]=(0,T.useState)([]),[na,ra]=(0,T.useState)(null),[ia,aa]=(0,T.useState)(``),[oa,sa]=(0,T.useState)(!1),[ca,la]=(0,T.useState)(null),[ua,da]=(0,T.useState)(null),[fa,pa]=(0,T.useState)(``),[ma,ha]=(0,T.useState)(null),[ga,_a]=(0,T.useState)(null),[va,ya]=(0,T.useState)(null),[ba,xa]=(0,T.useState)(!1),[Sa,Ca]=(0,T.useState)(``),wa=(0,T.useRef)(null),Ta=(0,T.useRef)({}),X=m?.defaultView??pt(),Ea=m?.themePresets??[],Z=n?.platform===`windows`,Da=new Set(m?.contextMenuHidden??[]),Oa=rn(Z),ka=Oa.filter(e=>e.scope!==`folder`&&!Da.has(e.id)),Aa=Z?nt?nt.registered&&nt.pathMatches:!1:m?.archiveHandler??w().archiveHandler,ja=nt?.registered??m?.archiveHandler??w().archiveHandler,Ma=Z?mt?mt.registered&&mt.pathMatches:!1:m?.defaultFileManager??w().defaultFileManager,Na=Z?Me.registered&&Me.pathMatches:m?.linksEnabled??w().linksEnabled;ln(wa,ne??null,`section`,re??(()=>void 0),[m]),(0,T.useEffect)(()=>{let e=wa.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect().top;if(e.scrollTop+e.clientHeight>=e.scrollHeight-8){$i(A[A.length-1].id);return}let n=t+110,r=A[0].id;for(let{id:e}of A){let t=Ta.current[e];t&&t.getBoundingClientRect().top<=n&&(r=e)}$i(r)};return t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[]);let Q=e=>t=>{Ta.current[e]=t},Pa=(0,T.useRef)(null),Fa=(0,T.useRef)(null),Ia=(0,T.useRef)(0),La=()=>{if(Ia.current!==0)return;let e=()=>{let t=wa.current;if(!t||!Fa.current){Ia.current=0;return}let n=Math.min(Fa.current.top,t.scrollHeight-t.clientHeight),r=n-t.scrollTop;if(Math.abs(r)<.5){t.scrollTo({top:n,behavior:`instant`}),Fa.current=null,Ia.current=0;return}let i=Math.min(Math.abs(r)*.2,140);t.scrollTo({top:t.scrollTop+Math.sign(r)*i,behavior:`instant`}),Ia.current=requestAnimationFrame(e)};Ia.current=requestAnimationFrame(e)},Ra=e=>{let t=wa.current,n=Ta.current[e];t&&n&&(Fa.current={index:A.findIndex(t=>t.id===e),top:t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top},$i(e),La())};(0,T.useEffect)(()=>{let e=Pa.current,t=e?.querySelector(`[data-section="${Qi}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[Qi]),(0,T.useEffect)(()=>{let e=wa.current;if(!e)return;let t=()=>{Fa.current=null};return e.addEventListener(`wheel`,t,{passive:!0}),e.addEventListener(`pointerdown`,t,{passive:!0}),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,t),cancelAnimationFrame(Ia.current)}},[]);let za=(0,T.useRef)(0),Ba=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<za.current)return;za.current=r+220;let i=Fa.current?.index??A.findIndex(e=>e.id===Qi),a=Math.min(Math.max((i<0?0:i)+t,0),A.length-1);a!==(i<0?0:i)&&Ra(A[a].id)};(0,T.useEffect)(()=>{r&&Ra(r)},[r]),(0,T.useEffect)(()=>{ge().then(e=>fe(e.available),()=>fe([]))},[]),(0,T.useEffect)(()=>{At().then(ta,()=>ta([]))},[]),(0,T.useEffect)(()=>{Rt().then(_a,()=>_a(null))},[]),(0,T.useEffect)(()=>{Ne().then(oi,()=>void 0)},[]),(0,T.useEffect)(()=>{gt().then(pe,()=>pe(null)),it().then(g,()=>g(null)),Et().then(Ie,()=>Ie(Ct)),st().then(ft,()=>ft(null)),lt().then(It,()=>It(null)),dn().then(Tn,()=>Tn([]))},[]),(0,T.useEffect)(()=>{let e=()=>void wt().then(Oe,()=>Oe(null));e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e};Object.keys(e).every(e=>t[e]===m[e])||(g(t),rt(),g(await dt(t)),u())},Va=async e=>{if(!m)return;if(e===`startup`){await Ko(`none`),await $({startHidden:!1});return}let t=Kn[e];if(!t?.length)return;let n=await _t(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Ha=e=>e?m?.backgroundLooks[e]??null:null,Ua=e=>{let t=Ha(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},Wa=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Ga=e=>{m&&$({backgroundSource:e,backgroundLooks:Wa(m),...Ua(e)})},Ka=e=>{m&&$({...e,backgroundLooks:Wa({...m,...e})})},qa=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Ja=async e=>{let t=await Kt(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:Wa(m),...Ua(r)})},Ya=async()=>{let e=Sa.trim();if(!m||!Ve(e))return;let t=m.backgroundCustom,n=`url:${e}`;Ca(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:Wa(m),...Ua(n)})},Xa=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:Wa(m),...Ua(null)}:{}})},Za=async()=>{if(!m)return;let e=await Vt();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},Qa=()=>{let e=ir.trim();m&&e&&!m.protectedPaths.includes(e)&&(ar(``),$({protectedPaths:[...m.protectedPaths,e]}))},$a=()=>{if(!m||!In)return;let e=In.value.trim(),t=In.from;Wn(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},eo=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},to=async()=>{let e=await ut();e.length>0&&await $({protectedPaths:e})},no=()=>{if(!m||!qn)return;let e=qn.value.trim(),t=qn.from;tr(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},ro=()=>{let e=Gr.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(Kr(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},io=async()=>{if(!m)return;let e=await Vt();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},ao=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},oo=async()=>{let e=await _t();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},so=()=>{if(!m||qr===null)return;let e=qr.trim()||w().timeFormatPattern;Jr(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},co=Xe(m?.accentColor,Qe),lo=Xe(m?.secondaryColor,Je),uo=(e,t)=>{m&&(Tt(e),Tt(t),$({accentColor:e,secondaryColor:t}))},fo=async()=>{ci(!0),yi(null);try{oi(await l())}catch{yi(d(`could_not_check_for_updates`))}finally{ci(!1)}},po=async()=>{Zi.current=!1,yi(null),J({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await s();e.ok||mo(e.error??``)}catch(e){mo(qe(e))}},mo=e=>J(t=>t&&{...t,phase:`error`,error:e}),ho=()=>{J(null),o().catch(e=>yi(qe(e)))},go=async()=>{J(e=>e&&{...e,phase:`installing`});try{let t=await e();t.ok||mo(t.error??d(`the_update_failed`))}catch(e){mo(qe(e))}};(0,T.useEffect)(()=>a(e=>J(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,T.useEffect)(()=>ae(e=>J(t=>t&&{...t,changelog:e.text})),[]),(0,T.useEffect)(()=>{K?.phase!==`ready`||Zi.current||(Zi.current=!0,go())},[K?.phase]);let _o=async()=>{if(!m||!P)return;let e=P.name.trim()||`${P.accent.toUpperCase()} / ${P.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:P.accent,secondary:P.secondary}];Zr(null),await $({themePresets:t})},vo=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},yo=async()=>{let e=jn.trim();if(e&&!k){On(!0),An(null);try{Tn(await pn(e,Nn)),Mn(``)}catch{An(d(`could_not_add_the_tag`))}finally{On(!1)}}},bo=async(e,t)=>{Tn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await mn(e,t)||An(d(`could_not_change_the_tag_s_color`))},xo=async e=>{if(k)return;On(!0),An(null);let t=await fn(e);Tn(await dn()),t||An(`"${e}" is still used by a folder whose index could not be updated.`),On(!1)},So=async()=>{let e=En;if(!e||k)return;let t=e.value.trim();t.length===0||t===e.name?Dn(null):(On(!0),An(null),await hn(e.name,t)?(Tn(await dn()),Dn(null)):An(`Could not rename "${e.name}".`),On(!1))},Co=async e=>{let t=new Set(X.columns??pt().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=Ge.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},wo=async e=>{if(!m)return;let t=m.contextMenuHidden.includes(e)?m.contextMenuHidden.filter(t=>t!==e):[...m.contextMenuHidden,e];await $({contextMenuHidden:t})},To=async()=>{if(ze)return;let e=!Na;Ke(!0),C(null);try{let t=await St(e),n=t.registered&&t.pathMatches;Ie(t),g(e=>e&&{...e,linksEnabled:n}),u(),n!==e&&C(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{C(`The request to Windows failed. Try again.`)}finally{Ke(!1)}},Eo=async e=>{if(!me){he(!0);try{pe(await ht(e)),u()}finally{he(!1)}}},Do=async()=>{if(on||!m)return;let e=!Ma;sn(!0),gn(null);try{let t=await at(e);It(t);let n=Z?t.registered&&t.pathMatches:e;g(e=>e&&{...e,defaultFileManager:n}),u(),Z&&n!==e&&gn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{gn(`The request to Windows failed. Try again.`)}finally{sn(!1)}},Oo=async()=>{if(!Lt){Ht(!0),an(null);try{let e=await ot();ft(e);let t=e.registered&&e.pathMatches;g(e=>e&&{...e,archiveHandler:t}),u(),t||an(`Windows did not accept the archive registration. Try again.`)}catch{an(`The request to Windows failed. Try again.`)}finally{Ht(!1)}}},ko=async()=>{if(!Lt){Ht(!0),an(null);try{let e=await ct();ft(e),g(e=>e&&{...e,archiveHandler:!1}),u(),e.registered&&an(`The registration is still there. Try turning it off again.`)}catch{an(`The request to Windows failed. Try again.`)}finally{Ht(!1)}}},Ao=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,T.useEffect)(()=>{nn().then(la,()=>void 0)},[]);let jo=Wt(m?.shortcuts),Mo=e=>e===Ln?Ut(m?.globalHotkey):jo[e],No=(0,T.useMemo)(()=>{let e=new Map;for(let{id:t}of Rn)for(let n of t===Ln?Ut(m?.globalHotkey):jo[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[jo,m?.globalHotkey]),Po=e=>{let t=new Set;for(let n of Mo(e))for(let r of No.get(n)??[]){if(r===e)continue;let n=Rn.find(e=>e.id===r);n&&t.add(d(n.label))}return[...t]},Fo=(e,t)=>{$(e===Ln?{globalHotkey:t.length>0?Xt(t):null}:{shortcuts:{...m?.shortcuts,[e]:Xt(t)}})},Io=(e,t)=>{let n=[...Mo(e)];n.splice(t,1),Fo(e,n)};(0,T.useEffect)(()=>{if(!O)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...Mo(O.action)];O.index>=0?t[O.index]=e:t.includes(e)||t.push(e),vn(null),bn(``),Fo(O.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){vn(null),bn(``);return}if(e(n.key)){O.action===`openInNewTab`?t(Bt(n)):bn(Bt(n));return}let r=Bt(n);r&&t(r)},r=t=>{e(t.key)&&bn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[O,m]);let Lo=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},Ro=(e,t)=>{let n=t??Yr[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};Xr(t=>({...t,[e]:void 0})),$(i)},zo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;ra(null),await $({sharePortMode:`custom`,sharePort:n}),await cn(n,`custom`)},Bo=async e=>{let t=e===`custom`,n=t?m?.sharePort??w().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await cn(n,t?`custom`:`random`)};(0,T.useEffect)(()=>{Zt().then(sa,()=>void 0)},[]);let Vo=async()=>{ia.length!==0&&(sa(await Qt(ia)),aa(``))},Ho=async()=>{sa(await Qt(null))},Uo=async()=>{let e=await Kt([`.pfx`,`.p12`]);e&&(da(e),pa(``),ha(null))},Wo=async()=>{if(ua)try{la(await $t(ua,fa.length>0?fa:null)),da(null),pa(``),ha(null)}catch(e){ha(qe(e))}},Go=async()=>{try{la(await en()),ha(null)}catch(e){ha(qe(e))}},Ko=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;xa(!0),ya(null);try{let e=await Dt(t);_a(e),ya(e.error),e.error||await $({startupMode:t})}finally{xa(!1)}},qo=async e=>{await $({galleryRoots:e.length>0?e:null})},Jo=async()=>{let e=await Vt(),t=m?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await qo([...t,e])},Yo=async()=>{let e=ye.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await Ao(e,Se),xe(``))},Xo=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return(0,E.jsxs)(nr,{children:[(0,E.jsxs)(rr,{ref:wa,children:[(0,E.jsxs)(M,{ref:Q(`application`),children:[(0,E.jsx)(j,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>Y({id:`application`,label:`application`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`version`)}),(0,E.jsx)(U,{children:n?`v${n.version}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`platform`)}),(0,E.jsx)(U,{children:n?.platform??`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`language`)}),(0,E.jsx)(V,{children:d(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(er,{disabled:!m,onChange:e=>void $({language:e}),options:[Un,...le.length>0?le:[zn]],value:m?.language??zn})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`picker_window_size`)}),(0,E.jsx)(V,{children:d(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>Ro(`width`,e.currentTarget.value),onChange:e=>Xr(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Yr.width??String(m?.pickerWindowWidth??w().pickerWindowWidth)}),(0,E.jsx)(U,{children:`×`}),(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>Ro(`height`,e.currentTarget.value),onChange:e=>Xr(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Yr.height??String(m?.pickerWindowHeight??w().pickerWindowHeight)})]})]}),Z&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`windows_properties`)}),(0,E.jsx)(V,{children:d(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.systemPropertiesSheet??w().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`web_server_port`)}),(0,E.jsx)(V,{children:d(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!m,onChange:e=>void Bo(e),options:[{value:`random`,label:d(`random`)},{value:`custom`,label:d(`custom_port`)}],value:m?.sharePortMode??w().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`custom_port`)}),(0,E.jsx)(V,{children:d(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>void zo(e.currentTarget.value),onChange:e=>ra(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:na??(m?.sharePort?String(m.sharePort):``)})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`link_paths`)}),(0,E.jsx)(V,{children:d(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:d(`relative`)},{value:`absolute`,label:d(`absolute`)}],value:m?.linkPathMode??w().linkPathMode,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`open_yafm_links`)}),(0,E.jsx)(V,{children:d(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Me.registered&&!Me.pathMatches&&(0,E.jsx)(H,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Me.registeredPath??`?`})}),Ye&&(0,E.jsx)(H,{children:Ye})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:Na,children:d(Na?`active`:`off`)}),(0,E.jsx)(W,{$on:Na,disabled:ze,onClick:()=>void To(),title:d(Na?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`use_as_the_default_file_manager`)}),(0,E.jsx)(V,{children:d(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),mt?.registered&&!mt.pathMatches&&(0,E.jsx)(H,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:mt.registeredPath??`?`})}),D&&(0,E.jsx)(H,{children:D})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:Ma,children:d(Ma?`active`:`off`)}),(0,E.jsx)(W,{$on:Ma,disabled:!m||on,onClick:()=>void Do(),title:d(Ma?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`open_archives_with_this_app`)}),(0,E.jsx)(V,{children:d(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,E.jsx)(V,{children:d(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),nt?.registered&&!nt.pathMatches&&(0,E.jsx)(H,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:nt.registeredPath??`?`})}),tn&&(0,E.jsx)(H,{children:tn})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:Aa,children:d(Aa?`active`:`off`)}),(0,E.jsxs)(q,{disabled:!m||Lt||Aa,onClick:()=>void Oo(),type:`button`,children:[(0,E.jsx)(ve,{size:13}),d(`register`)]}),n?.platform===`windows`&&(0,E.jsxs)(q,{onClick:()=>void i(`ms-settings:defaultapps`),type:`button`,children:[(0,E.jsx)(we,{size:13}),d(`default_apps`)]}),(0,E.jsxs)(ni,{disabled:!m||Lt||!ja,onClick:()=>void ko(),type:`button`,children:[(0,E.jsx)(h,{size:13}),d(`unregister`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reopen_the_tabs_that_were_open`)}),(0,E.jsx)(V,{children:d(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,E.jsx)(W,{$on:m?.restoreTabs??w().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:(0,E.jsx)(G,{})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`share-access`),children:[(0,E.jsx)(j,{note:`share_access_note`,title:`share_access`,onReset:()=>Y({id:`share-access`,label:`share_access`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`share_access_require_approval`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`share_access_note`)})]}),(0,E.jsx)(W,{$on:m?.shareAccessEnabled??w().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??w().shareAccessEnabled)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(L,{children:(0,E.jsx)(z,{children:d(`share_access_approval_minutes`)})}),(0,E.jsx)(R,{children:(0,E.jsx)(Qr,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??w().shareApprovalMinutes})})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(L,{children:(0,E.jsx)(z,{children:d(`share_access_denial_seconds`)})}),(0,E.jsx)(R,{children:(0,E.jsx)(Qr,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??w().shareDenialSeconds})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:(0,E.jsx)(z,{children:d(`password`)})}),(0,E.jsx)(V,{children:d(`share_access_password_note`)}),oa&&(0,E.jsx)(V,{children:d(`share_access_password_is_set`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)($r,{autoComplete:`new-password`,onChange:e=>aa(e.target.value),placeholder:d(`password`),type:`password`,value:ia}),(0,E.jsxs)(q,{disabled:ia.length===0,onClick:()=>void Vo(),type:`button`,children:[(0,E.jsx)(t,{size:13}),d(`save`)]}),oa&&(0,E.jsxs)(ni,{onClick:()=>void Ho(),type:`button`,children:[(0,E.jsx)(h,{size:13}),d(`clear`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`share_access_https`)}),(0,E.jsx)(V,{children:d(`share_access_https_note`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:m?.shareHttps??w().shareHttps,children:m?.shareHttps?d(`active`):d(`off`)}),(0,E.jsx)(W,{$on:m?.shareHttps??w().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??w().shareHttps)}),title:m?.shareHttps?d(`share_access_https_off`):d(`share_access_https_on`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`share_access_certificate`)}),(0,E.jsx)(V,{children:ca?`${ca.subject} · ${d(`share_access_expires`)}: ${new Date(ca.expiresAt).toLocaleString()}`:d(`share_access_certificate_self_signed`)}),ca&&(0,E.jsx)(V,{children:ca.selfSigned?d(`share_access_certificate_self_signed`):d(`share_access_certificate_imported`)}),ma&&(0,E.jsx)(H,{children:ma})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(x,{onClick:()=>void Uo(),type:`button`,children:d(`share_access_import_certificate`)}),(0,E.jsx)(x,{onClick:()=>void Go(),type:`button`,children:d(`share_access_reset_certificate`)})]})]}),ua&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`password`)}),(0,E.jsx)(V,{children:ua})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)($r,{autoComplete:`off`,onChange:e=>pa(e.target.value),placeholder:d(`password`),type:`password`,value:fa}),(0,E.jsx)(x,{onClick:()=>void Wo(),type:`button`,children:d(`ok`)}),(0,E.jsx)(x,{onClick:()=>da(null),type:`button`,children:d(`cancel`)})]})]}),(0,E.jsx)(I,{children:(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:(0,E.jsx)(z,{children:d(`devices`)})}),(0,E.jsx)(V,{children:d(`share_access_devices_note`)})]})}),(0,E.jsx)(Jn,{approvalMinutes:m?.shareApprovalMinutes??w().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??w().shareDenialSeconds})]})]}),(0,E.jsxs)(M,{ref:Q(`startup`),children:[(0,E.jsx)(j,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>Y({id:`startup`,label:`startup`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`start_with_the_computer`)}),(0,E.jsx)(V,{children:d(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),va&&(0,E.jsx)(H,{children:va}),ga&&!ga.supported&&(0,E.jsx)(H,{children:d(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!m||ba||ga!==null&&!ga.supported,onChange:e=>void Ko(e),options:[{value:`none`,label:d(`none`)},{value:`shortcut`,label:d(`shortcut`)},{value:`task`,label:d(`scheduled_task`)}],value:ga?.mode??m?.startupMode??w().startupMode,width:170})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`start_hidden_in_the_tray`)}),(0,E.jsx)(V,{children:d(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.startHidden??w().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:(0,E.jsx)(G,{})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`fonts`),children:[(0,E.jsx)(j,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>Y({id:`fonts`,label:`fonts`})}),(0,E.jsxs)(N,{children:[Ft.map(e=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(e.label)}),(0,E.jsx)(V,{children:d(`falls_back_to_font_until_another_family_is_chosen`,{font:d(e.fallback)})})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Sn,{defaultLabel:d(e.fallback),disabled:!m,fonts:ea,onChange:t=>void Xo(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reset`)}),(0,E.jsx)(V,{children:d(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,E.jsx)(f,{size:13}),d(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`time`),children:[(0,E.jsx)(j,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>Y({id:`time`,label:`time_format`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:d(`format`)}),(0,E.jsx)(V,{children:d(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,E.jsx)(ki,{children:Vn.map(e=>(0,E.jsx)(Ai,{$active:(m?.timeFormat??w().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:d(e.label)},e.id))}),(m?.timeFormat??w().timeFormat)===`custom`&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(ji,{"aria-label":d(`pattern`),onBlur:so,onChange:e=>Jr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),so()):e.key===`Escape`&&Jr(null)},spellCheck:!1,value:qr??m?.timeFormatPattern??w().timeFormatPattern}),(0,E.jsx)(V,{children:d(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,E.jsxs)(Mi,{children:[(0,E.jsx)(`span`,{children:d(`preview`)}),(0,E.jsx)(`code`,{children:tt(Hn,m?.timeFormat,qr??m?.timeFormatPattern)})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`relative_times`)}),(0,E.jsx)(V,{children:d(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:m?.relativeTime??w().relativeTime,children:m?.relativeTime??w().relativeTime?d(`active`):d(`off`)}),(0,E.jsx)(W,{$on:m?.relativeTime??w().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??w().relativeTime)}),title:d(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`switch_to_the_full_time_after`)}),(0,E.jsx)(V,{children:d(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(_n,{disabled:!(m?.relativeTime??w().relativeTime),minutes:m?.relativeTimeWindowMinutes??w().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`updates`),children:[(0,E.jsx)(j,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`current_version`)}),(0,E.jsx)(U,{children:n?`v${n.version}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`latest_version`)}),(0,E.jsx)(U,{children:F?`v${F.latest}`:`—`})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:F?F.available?d(`version_version_is_available`,{version:F.latest}):d(`you_are_on_the_latest_version`):d(`not_checked_yet`)}),(0,E.jsx)(V,{children:F?.available?d(`the_installer_downloads_installs_itself_and_closes_the_app`):d(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,E.jsxs)(R,{children:[F?.available&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(q,{onClick:()=>void se(),type:`button`,children:[(0,E.jsx)(De,{size:13}),d(`open_release_page`)]}),Z&&(0,E.jsxs)(q,{disabled:K!==null,onClick:()=>void po(),type:`button`,children:[(0,E.jsx)(c,{size:13}),d(`download_and_install`)]})]}),(0,E.jsxs)(q,{disabled:si||K!==null,onClick:()=>void fo(),type:`button`,children:[(0,E.jsx)(f,{size:13}),d(si?`checking`:`check_for_updates`)]}),(0,E.jsxs)(q,{onClick:()=>void ie(),type:`button`,children:[(0,E.jsx)(oe,{size:13}),d(`open_log_folder`)]}),(0,E.jsxs)(q,{onClick:()=>void yt(),type:`button`,children:[(0,E.jsx)(oe,{size:13}),d(`open_crash_dumps`)]})]})]}),li&&(0,E.jsx)(I,{children:(0,E.jsx)(H,{children:li})})]})]}),(0,E.jsxs)(M,{ref:Q(`colors`),children:[(0,E.jsx)(j,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>Y({id:`colors`,label:`colors`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:d(`theme`)}),(0,E.jsx)(V,{children:d(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,E.jsx)(ki,{children:Bn.map(e=>(0,E.jsx)(Ai,{$active:(m?.themeMode??w().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:d(e.label)},e.id))})]}),(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:d(`presets`)}),(0,E.jsx)(V,{children:d(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,E.jsxs)(lr,{children:[jt.map(e=>(0,E.jsxs)(ur,{$on:co.toLowerCase()===e.accent&&lo.toLowerCase()===e.secondary,onClick:()=>uo(e.accent,e.secondary),title:`${d(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,E.jsxs)(dr,{$accent:e.accent,$secondary:e.secondary,children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:e.accent}}),(0,E.jsx)(hr,{style:{background:e.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(_r,{children:d(e.name)})]},e.name)),Ea.map((e,t)=>(0,E.jsxs)(vr,{children:[(0,E.jsxs)(ur,{$on:co.toLowerCase()===e.accent.toLowerCase()&&lo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>uo(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,E.jsxs)(dr,{$accent:e.accent,$secondary:e.secondary,children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:e.accent}}),(0,E.jsx)(hr,{style:{background:e.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(_r,{children:e.name})]}),(0,E.jsx)(yr,{onClick:()=>void vo(t),title:d(`remove_preset`),type:`button`,children:(0,E.jsx)(h,{size:9})})]},`${e.name}-${t}`)),P?(0,E.jsxs)(xr,{children:[(0,E.jsxs)(dr,{$accent:P.accent,$secondary:P.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:P.accent}}),(0,E.jsx)(hr,{style:{background:P.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(Sr,{autoFocus:!0,maxLength:24,onChange:e=>Zr({...P,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),_o()):e.key===`Escape`&&(e.preventDefault(),Zr(null))},placeholder:d(`preset_name`),spellCheck:!1,value:P.name}),(0,E.jsxs)(x,{onClick:()=>void _o(),type:`button`,children:[(0,E.jsx)(t,{size:13}),d(`save`)]}),(0,E.jsxs)(x,{onClick:()=>Zr(null),type:`button`,children:[(0,E.jsx)(h,{size:13}),d(`cancel`)]})]}):(0,E.jsxs)(br,{disabled:!m,onClick:()=>Zr({name:``,accent:co,secondary:lo}),title:d(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,E.jsx)(b,{size:12}),d(`add_preset`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`accent_color`)}),(0,E.jsx)(V,{children:d(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(bt,{ariaLabel:d(`accent_color`),disabled:!m,variant:`well`,value:co,onChange:e=>void $({accentColor:e})}),(0,E.jsx)(ri,{children:co.toUpperCase()})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`secondary_color`)}),(0,E.jsx)(V,{children:d(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(bt,{ariaLabel:d(`secondary_color`),disabled:!m,variant:`well`,value:lo,onChange:e=>void $({secondaryColor:e})}),(0,E.jsx)(ri,{children:lo.toUpperCase()})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reset_colors`)}),(0,E.jsx)(V,{children:d(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(x,{disabled:!m,onClick:()=>{Tt(co),Tt(lo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,E.jsx)(f,{size:13}),d(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`background`),children:[(0,E.jsx)(j,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>Y({id:`background`,label:`background`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:d(`wallpaper`)}),(0,E.jsx)(V,{children:d(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,E.jsx)(_i,{children:(0,E.jsx)(vi,{$active:!m?.backgroundSource,onClick:()=>Ga(null),title:d(`none`),type:`button`,children:(0,E.jsx)(Si,{children:d(`none`)})})}),(0,E.jsxs)(mi,{children:[Pt.map(e=>(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:d(e.name)}),(0,E.jsx)(_i,{children:e.variants.map(t=>(0,E.jsx)(vi,{$active:m?.backgroundSource===t.id,onClick:()=>Ga(t.id),title:`${d(e.name)} · ${d(t.preset)}`,type:`button`,children:(0,E.jsx)(`img`,{alt:``,src:_===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:d(`motion`)}),(0,E.jsx)(_i,{children:Nt.map(e=>(0,E.jsxs)(vi,{$active:m?.backgroundSource===e.id,onClick:()=>Ga(e.id),title:d(e.name),type:`button`,children:[(0,E.jsx)(`img`,{alt:``,src:e.poster}),(0,E.jsx)(bi,{children:(0,E.jsx)(te,{size:11})})]},e.id))})]}),(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:d(`custom`)}),(0,E.jsxs)(_i,{children:[(m?.backgroundCustom??[]).map(e=>(0,E.jsx)($n,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>Xa(e),onSelect:()=>Ga(Ve(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,E.jsxs)(xi,{onClick:()=>void Ja(We),type:`button`,children:[(0,E.jsx)(b,{size:12}),d(`image_2`)]}),(0,E.jsxs)(xi,{onClick:()=>void Ja([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,E.jsx)(b,{size:12}),d(`video`)]})]})]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`image_or_video_url`)}),(0,E.jsx)(V,{children:d(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ai,{onChange:e=>Ca(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Ya()},placeholder:`https://…`,value:Sa}),(0,E.jsxs)(x,{disabled:!Ve(Sa),onClick:()=>void Ya(),type:`button`,children:[(0,E.jsx)(b,{size:13}),d(`add`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`blur`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:He(m?.backgroundBlur??w().backgroundBlur,0,40),max:40,min:0,onChange:e=>Ka({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??w().backgroundBlur}),(0,E.jsxs)(U,{children:[m?.backgroundBlur??w().backgroundBlur,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`saturation`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:He(m?.backgroundSaturation??w().backgroundSaturation,0,200),max:200,min:0,onChange:e=>Ka({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??w().backgroundSaturation}),(0,E.jsxs)(U,{children:[m?.backgroundSaturation??w().backgroundSaturation,`%`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`brightness`)}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:He(m?.backgroundBrightness??w().backgroundBrightness,40,150),max:150,min:40,onChange:e=>Ka({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??w().backgroundBrightness}),(0,E.jsxs)(U,{children:[m?.backgroundBrightness??w().backgroundBrightness,`%`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reset_the_look`)}),(0,E.jsx)(V,{children:d(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(x,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!Ha(m.backgroundSource),onClick:qa,type:`button`,children:[(0,E.jsx)(f,{size:13}),d(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`safety`),children:[(0,E.jsx)(j,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>Y({id:`safety`,label:`safety`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:d(`protected_folders`)}),(0,E.jsx)(V,{children:d(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,E.jsx)(Ci,{children:(m?.protectedPaths??[]).map(e=>(0,E.jsxs)(wi,{children:[(0,E.jsx)(Ti,{"aria-label":d(`protected_path`),onBlur:$a,onChange:t=>Wn({from:e,value:t.target.value}),onFocus:()=>Wn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),$a()):e.key===`Escape`&&Wn(null)},spellCheck:!1,value:In?.from===e?In.value:e}),(0,E.jsx)(Re,{onClick:()=>eo(e),title:d(`remove`),type:`button`,children:(0,E.jsx)(h,{size:10})})]},e))}),(0,E.jsxs)(Di,{children:[(0,E.jsx)(Oi,{"aria-label":d(`new_protected_rule`),onChange:e=>ar(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Qa())},placeholder:`*.log`,spellCheck:!1,value:ir}),(0,E.jsxs)(x,{onClick:Qa,type:`button`,children:[(0,E.jsx)(b,{size:13}),d(`add_the_rule`)]})]}),(0,E.jsxs)(Ei,{children:[(0,E.jsxs)(x,{onClick:()=>void to(),type:`button`,children:[(0,E.jsx)(f,{size:13}),d(`restore_defaults`)]}),(0,E.jsxs)(x,{onClick:()=>void Za(),type:`button`,children:[(0,E.jsx)(oe,{size:13}),d(`add_folder_2`)]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`confirmation_delay`)}),(0,E.jsx)(V,{children:d(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:He(m?.deleteDelaySeconds??w().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??w().deleteDelaySeconds}),(0,E.jsxs)(U,{children:[m?.deleteDelaySeconds??w().deleteDelaySeconds,`s`]})]})]})]})]}),(0,E.jsxs)(M,{ref:Q(`tags`),children:[(0,E.jsx)(j,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(bt,{ariaLabel:d(`color_of_the_new_tag`),value:Nn,onChange:Pn}),(0,E.jsx)(ai,{onChange:e=>Mn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),yo())},placeholder:d(`new_tag`),spellCheck:!1,value:jn})]}),(0,E.jsx)(V,{children:d(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(x,{disabled:k||jn.trim().length===0,onClick:()=>void yo(),type:`button`,children:[(0,E.jsx)(b,{size:13}),d(`add`)]})})]}),kn&&(0,E.jsx)(I,{children:(0,E.jsx)(H,{children:kn})}),wn.length===0&&(0,E.jsx)(I,{children:(0,E.jsx)(V,{children:d(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),wn.map(e=>(0,E.jsx)(I,{children:En?.name===e.name?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(bt,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:k,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void bo(e.name,t)}),(0,E.jsx)(ti,{autoFocus:!0,disabled:k,onChange:t=>Dn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),So()):e.key===`Escape`&&(e.preventDefault(),Dn(null))},value:En.value})]}),(0,E.jsx)(V,{children:d(`press_enter_to_save_escape_to_cancel`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsxs)(x,{disabled:k,onClick:()=>void So(),type:`button`,children:[(0,E.jsx)(t,{size:13}),d(`save`)]}),(0,E.jsxs)(x,{disabled:k,onClick:()=>Dn(null),type:`button`,children:[(0,E.jsx)(h,{size:13}),d(`cancel`)]})]})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(bt,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:k,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void bo(e.name,t)}),(0,E.jsx)(z,{children:e.name})]}),(0,E.jsx)(V,{children:Fe(d,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsxs)(x,{disabled:k,onClick:()=>Dn({name:e.name,value:e.name}),type:`button`,children:[(0,E.jsx)(be,{size:13}),d(`edit`)]}),(0,E.jsxs)(ni,{disabled:k,onClick:()=>void xo(e.name),type:`button`,children:[(0,E.jsx)(ee,{size:13}),d(`remove`)]})]})]})},e.name))]})]}),(0,E.jsxs)(M,{ref:Q(`files-view`),children:[(0,E.jsx)(j,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>Y({id:`files-view`,label:`files_view`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`default_view`)}),(0,E.jsx)(V,{children:d(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(di,{children:[(0,E.jsx)(fi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:d(`list`)}),(0,E.jsx)(fi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:d(`grid`)})]})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`list_icon_size`)}),(0,E.jsx)(V,{children:d(`the_icon_in_the_list_rows`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:He(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,E.jsxs)(U,{children:[X.iconSize,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`grid_size`)}),(0,E.jsx)(V,{children:d(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(pi,{$fill:He(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,E.jsxs)(U,{children:[X.gridSize,`px`]})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`selection_checkboxes`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,E.jsx)(W,{$on:m?.showCheckboxes??w().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??w().showCheckboxes)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`open_with_a_single_click`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,E.jsx)(W,{$on:m?.openOnSingleClick??w().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??w().openOnSingleClick)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`open_the_file_tray_while_dragging`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,E.jsx)(W,{$on:m?.trayAutoShow??w().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??w().trayAutoShow)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`confirm_before_deleting`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,E.jsx)(W,{$on:m?.confirmDelete??w().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??w().confirmDelete)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`automatic_rename_suffix`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??w().conflictNameStyle,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`default_conflict_handling`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Le,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:d(`no_action_selected`)},{value:`overwrite`,label:d(`overwrite`)},{value:`rename`,label:d(`rename`)},{value:`skip`,label:d(`skip`)}],value:m?.conflictDefaultAction??w().conflictDefaultAction,width:160})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`remember_the_last_conflict_choice`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.conflictRememberChoice??w().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??w().conflictRememberChoice)}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`play_audio_in_video_previews`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,E.jsx)(W,{$on:m?.previewVideoAudio??w().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??w().previewVideoAudio)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`autoplay_video_previews`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,E.jsx)(W,{$on:m?.previewVideoAutoplay??w().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??w().previewVideoAutoplay)}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`preview_panel_under_the_list`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,E.jsx)(W,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsx)(I,{children:(0,E.jsxs)(L,{children:[(0,E.jsxs)(B,{children:[(0,E.jsx)(z,{children:d(`columns`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(V,{children:d(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,E.jsx)(I,{children:(0,E.jsxs)(Ni,{children:[Ge.map(e=>(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void Co(e.id),type:`checkbox`}),(0,E.jsx)(`span`,{children:d(e.label)})]},e.id)),(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void Co(`linkTarget`),type:`checkbox`}),(0,E.jsx)(`span`,{children:d(`link_target_after_the_name`)})]})]})})]}),(0,E.jsxs)(Ui,{children:[d(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,E.jsx)(S,{}),` `,d(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,E.jsxs)(M,{ref:Q(`context-menu`),children:[(0,E.jsx)(j,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>Y({id:`context-menu`,label:`context_menu`})}),(0,E.jsxs)(N,{children:[zt.map(e=>{let t=Oa.filter(t=>t.scope===e.id);return t.length===0?null:(0,E.jsx)(I,{children:(0,E.jsxs)(Wi,{children:[(0,E.jsx)(Gi,{children:d(e.label)}),(0,E.jsx)(Ni,{children:t.map(e=>(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:!Da.has(e.id),disabled:!m,onChange:()=>void wo(e.id),type:`checkbox`}),(0,E.jsx)(`span`,{children:d(Gt(e,Z))})]},e.id))})]})},e.id)}),(0,E.jsx)(I,{children:(0,E.jsxs)(Wi,{children:[(0,E.jsx)(Gi,{children:d(`preview`)}),(0,E.jsx)(Ki,{children:ka.map(e=>(0,E.jsxs)(qi,{children:[(0,E.jsx)(Ji,{children:e.icon}),(0,E.jsx)(Yi,{children:d(Gt(e,Z))}),e.submenu&&(0,E.jsx)(Ae,{size:12})]},e.id))})]})})]})]}),(0,E.jsxs)(M,{ref:Q(`shortcuts`),children:[(0,E.jsx)(j,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>Y({id:`shortcuts`,label:`shortcuts`})}),(0,E.jsxs)(N,{children:[Rn.map(({id:e,label:t,note:n})=>{let r=Mo(e),i=O?.action===e,a=Po(e);return(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(t)}),(0,E.jsx)(V,{children:d(n)}),a.length>0&&(0,E.jsx)(Vi,{children:d(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(Fi,{children:[r.map((t,n)=>(0,E.jsxs)(Ii,{$conflict:(No.get(t)?.length??0)>1,$listening:i&&O.index===n,children:[(0,E.jsx)(Li,{onClick:()=>vn({action:e,index:n}),title:d(`click_to_record_this_shortcut_again`),type:`button`,children:i&&O.index===n?yn.length>0?`${Jt(yn)} + …`:d(`press_a_key`):Jt(t)}),(0,E.jsx)(Ri,{onClick:()=>Io(e,n),title:d(`remove`),type:`button`,children:(0,E.jsx)(h,{size:9})})]},t+`-`+n)),r.length===0&&(0,E.jsx)(zi,{children:d(`none`)}),(0,E.jsx)(Bi,{$listening:i&&O.index<0,onClick:()=>vn({action:e,index:-1}),title:d(`add`),type:`button`,children:i&&O.index<0?yn.length>0?`${Jt(yn)} + …`:d(`press_a_key`):(0,E.jsx)(b,{size:11})})]})})]},e)}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`reset`)}),(0,E.jsx)(V,{children:d(`back_to_the_default_combination_for_every_action`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void $({shortcuts:Yt(qt()),globalHotkey:null}),type:`button`,children:[(0,E.jsx)(f,{size:13}),d(`reset`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`memory`),children:[(0,E.jsx)(j,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(z,{children:d(`process_memory`)}),(0,E.jsx)(U,{children:y?`${et(y.private)} · ${kr(y.private,y.available)}`:`—`})]}),(0,E.jsx)(Pe,{duration:220,floor:2,height:6,radius:3,ratio:y?y.private/Math.max(y.available,1):0,tone:Be(y?y.private/Math.max(y.available,1):0)}),(0,E.jsx)(V,{children:y?d(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:et(y.available),resident:et(y.workingSet)}):d(`reading_the_current_usage`)})]}),(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(z,{children:d(`managed_heap`)}),(0,E.jsx)(U,{children:y?`${et(y.managed)} · ${kr(y.managed,y.private)}`:`—`})]}),(0,E.jsx)(Pe,{duration:220,floor:2,height:6,radius:3,ratio:y?y.managed/Math.max(y.private,1):0,tone:`var(--accent-secondary)`}),(0,E.jsx)(V,{children:d(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(z,{children:d(`native_and_runtime`)}),(0,E.jsx)(U,{children:y?`${et(Math.max(0,y.private-y.managed))} · ${kr(Math.max(0,y.private-y.managed),y.private)}`:`—`})]}),(0,E.jsx)(Pe,{duration:220,floor:2,height:6,radius:3,ratio:y?Math.max(0,y.private-y.managed)/Math.max(y.private,1):0,tone:`var(--accent-primary)`}),(0,E.jsx)(V,{children:d(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`free_memory`)}),(0,E.jsx)(V,{children:d(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void kt().then(Oe),type:`button`,children:[(0,E.jsx)(_e,{size:13}),d(`trim_now`)]})})]}),Z&&(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`release_webview_memory`)}),(0,E.jsx)(V,{children:d(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{disabled:ke,onClick:()=>{je(!0),Ot().finally(()=>je(!1))},type:`button`,children:[(0,E.jsx)(_e,{size:13}),d(`release_now`)]})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`automatic_trim`)}),(0,E.jsx)(V,{children:d(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.memoryAutoTrim??w().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??w().memoryAutoTrim)}),type:`button`,children:(0,E.jsx)(G,{})})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`heap_threshold_mb`)}),(0,E.jsx)(V,{children:d(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Qr,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??w().memoryTrimThresholdMb})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`check_every_seconds`)}),(0,E.jsx)(V,{children:d(`seconds_between_background_memory_checks`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Qr,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??w().memoryTrimIntervalSeconds})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`trim_when_hidden_to_the_tray`)}),(0,E.jsx)(V,{children:d(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(W,{$on:m?.memoryTrimOnTray??w().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??w().memoryTrimOnTray)}),type:`button`,children:(0,E.jsx)(G,{})})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`overview`),children:[(0,E.jsx)(j,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>Y({id:`overview`,label:`overview`})}),(0,E.jsx)(N,{children:(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`recent_items`)}),(0,E.jsx)(V,{children:d(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(ai,{max:50,min:0,onChange:e=>void Lo(Number(e.target.value)),type:`number`,value:m?.recentLimit??w().recentLimit})})]})})]}),(0,E.jsxs)(M,{ref:Q(`gallery`),children:[(0,E.jsx)(j,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>Y({id:`gallery`,label:`gallery`})}),(0,E.jsxs)(N,{children:[(m?.galleryRoots??[]).map(e=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:Ze(e)}),(0,E.jsx)(V,{children:e})]}),(0,E.jsx)(R,{children:(0,E.jsx)(Hi,{onClick:()=>void qo((m?.galleryRoots??[]).filter(t=>t!==e)),title:d(`stop_scanning_this_folder`),type:`button`,children:(0,E.jsx)(h,{size:12})})})]},e)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`scan_folders`)}),(0,E.jsx)(V,{children:(m?.galleryRoots??[]).length===0?d(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):d(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,E.jsx)(R,{children:(0,E.jsxs)(q,{onClick:()=>void Jo(),type:`button`,children:[(0,E.jsx)(oe,{size:13}),d(`choose_folder`)]})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`icons`),children:[(0,E.jsx)(j,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>Y({id:`icons`,label:`icons`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`use_system_file_icons`)}),(0,E.jsx)(V,{children:d(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,E.jsx)(W,{$on:m?.systemIcons??w().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`use_custom_folder_icons`)}),(0,E.jsx)(V,{children:d(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,E.jsx)(W,{$on:m?.customFolderIcons??w().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:(0,E.jsx)(G,{})})]})]})]}),(0,E.jsxs)(M,{ref:Q(`extension-icons`),children:[(0,E.jsx)(j,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>Y({id:`extension-icons`,label:`icons_by_extension`})}),(0,E.jsxs)(N,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:e}),(0,E.jsx)(V,{children:Zn(d,t)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(Qn,{source:t}),(0,E.jsx)(Hi,{onClick:()=>void Ao(e,null),title:d(`remove_this_rule`),type:`button`,children:(0,E.jsx)(h,{size:12})})]})]},e)),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`add_a_rule`)}),(0,E.jsx)(V,{children:d(`extension_and_the_icon_to_draw_for_it`)})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ai,{onChange:e=>xe(e.target.value),placeholder:`.psd`,spellCheck:!1,value:ye}),(0,E.jsxs)(ui,{children:[(0,E.jsx)(Hi,{onClick:()=>Ee(e=>!e),title:d(`choose_the_icon`),type:`button`,children:(0,E.jsx)(Qn,{source:Se})}),v&&(0,E.jsx)(Mt,{allowDefault:!1,onClose:()=>Ee(!1),onPick:e=>{Ce(e??`file`),Ee(!1)},value:Se})]}),(0,E.jsx)(Hi,{onClick:()=>void Yo(),title:d(`add_the_rule`),type:`button`,children:(0,E.jsx)(b,{size:13})})]})]})]})]}),(0,E.jsxs)(M,{ref:Q(`folder-index`),children:[(0,E.jsx)(j,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>Y({id:`folder-index`,label:`folder_index`})}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,E.jsx)(V,{children:d(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,E.jsx)(W,{$on:m?.writeDirectoryIndex??w().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:(0,E.jsx)(G,{})})]}),(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`folder_size_lifetime`)}),(0,E.jsx)(V,{children:d(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,E.jsx)(R,{children:(0,E.jsx)(ai,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??w().directoryIndexSizeDays})})]}),(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(z,{children:d(`directory_index_blacklist`)}),(0,E.jsx)(V,{children:d(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,E.jsx)(Ci,{children:(m?.directoryIndexBlacklist??[]).map(e=>(0,E.jsxs)(wi,{children:[(0,E.jsx)(Ti,{"aria-label":d(`directory_index_blacklist_rule`),onBlur:no,onChange:t=>tr({from:e,value:t.target.value}),onFocus:()=>tr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),no()):e.key===`Escape`&&tr(null)},spellCheck:!1,value:qn?.from===e?qn.value:e}),(0,E.jsx)(Re,{onClick:()=>ao(e),title:d(`remove`),type:`button`,children:(0,E.jsx)(h,{size:10})})]},e))}),(0,E.jsxs)(Di,{children:[(0,E.jsx)(Oi,{"aria-label":d(`directory_index_blacklist_rule`),onChange:e=>Kr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),ro())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Gr}),(0,E.jsxs)(x,{onClick:ro,type:`button`,children:[(0,E.jsx)(b,{size:13}),d(`add_the_rule`)]})]}),(0,E.jsxs)(Ei,{children:[(0,E.jsxs)(x,{onClick:oo,type:`button`,children:[(0,E.jsx)(f,{size:13}),d(`restore_defaults`)]}),(0,E.jsxs)(x,{onClick:()=>void io(),type:`button`,children:[(0,E.jsx)(oe,{size:13}),d(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??w().writeDirectoryIndex)&&(0,E.jsx)(Ue,{lineHeight:1.6,padding:`9px 11px`,size:11,children:Xn(d,n?.platform)})]}),(0,E.jsxs)(M,{ref:Q(`files`),children:[(0,E.jsx)(j,{note:`what_the_listings_include`,title:`files`}),(0,E.jsxs)(N,{children:[(0,E.jsxs)(I,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(z,{children:d(`show_hidden_files`)}),(0,E.jsxs)(V,{children:[d(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),p?.overridden&&(0,E.jsx)(ei,{disabled:me,onClick:()=>void Eo(null),type:`button`,children:d(`follow_system`)})]})]}),(0,E.jsxs)(R,{children:[(0,E.jsx)(ii,{$on:p?.showHidden??!1,children:p?.overridden?Yn(d,p.showHidden):d(`follow_system`)}),(0,E.jsx)(W,{$on:p?.showHidden??!1,disabled:!p||me,onClick:()=>void Eo(!(p?.showHidden??!1)),title:d(`show_hidden_files`),type:`button`,children:(0,E.jsx)(G,{})})]})]}),(0,E.jsxs)(I,{children:[(0,E.jsx)(z,{children:d(`protected_operating_system_files`)}),(0,E.jsx)(U,{children:Yn(d,p?.showSystem)})]})]}),(0,E.jsx)(Ui,{children:d(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,E.jsxs)(Cr,{onClick:()=>Cn(!0),type:`button`,children:[(0,E.jsx)(De,{size:13}),d(`open_source_attribution`)]})]}),(0,E.jsxs)(wr,{"aria-label":d(`settings_sections`),onWheel:Ba,ref:Pa,children:[(0,E.jsx)(Tr,{children:d(`sections`)}),(0,E.jsx)(Er,{children:A.map(({id:e,label:t})=>(0,E.jsxs)(Dr,{$active:Qi===e,"data-section":e,onClick:()=>Ra(e),type:`button`,children:[(0,E.jsx)(or,{children:Gn[t]}),(0,E.jsx)(`span`,{children:d(t)})]},e))}),(0,E.jsx)(Or,{children:d(`changes_are_saved_as_you_make_them`)})]}),xn&&(0,E.jsx)(T.Suspense,{fallback:null,children:(0,E.jsx)(Fn,{onClose:()=>Cn(!1)})}),Xi&&(0,E.jsx)(vt,{confirmLabel:d(`restore_defaults`),message:d(`restore_section_to_its_defaults`,{section:d(Xi.label)}),onCancel:()=>Y(null),onConfirm:()=>{let e=Xi;Y(null),Va(e.id)},open:!0,title:d(`restore_defaults`)}),K&&(0,un.createPortal)((0,E.jsx)(Mr,{children:(0,E.jsxs)(Nr,{"aria-modal":`true`,role:`dialog`,children:[(0,E.jsxs)(Pr,{children:[(0,E.jsx)(`h2`,{children:d(`software_update`)}),(0,E.jsx)(`p`,{children:F?.latest?d(`version_version`,{version:F.latest}):d(`preparing_the_update`)})]}),(0,E.jsx)(Fr,{children:d(`changelog`)}),K.changelog?(0,E.jsx)(Ir,{onClick:Rr,children:(0,E.jsx)(Te,{source:K.changelog})}):(0,E.jsx)(Lr,{children:K.phase===`changelog`?d(`loading_the_changelog`):d(`the_changelog_could_not_be_loaded`)}),(0,E.jsxs)(zr,{children:[(0,E.jsx)(`span`,{children:Ar(K,d)}),(0,E.jsx)(`span`,{children:jr(K)})]}),(0,E.jsx)(Br,{children:(0,E.jsx)(Vr,{$percent:Math.max(0,Math.min(100,K.percent))})}),K.error&&(0,E.jsx)(H,{children:K.error}),(0,E.jsxs)(Hr,{children:[(K.phase===`changelog`||K.phase===`downloading`)&&(0,E.jsxs)(q,{onClick:()=>void ho(),type:`button`,children:[(0,E.jsx)(h,{size:13}),d(`cancel`)]}),K.phase===`ready`&&(0,E.jsxs)(q,{onClick:()=>void go(),type:`button`,children:[(0,E.jsx)(ue,{size:13}),d(`install_update`)]}),K.phase===`installing`&&(0,E.jsxs)(q,{disabled:!0,type:`button`,children:[(0,E.jsx)(f,{size:13}),d(`installing`)]}),(K.phase===`ready`||K.phase===`error`||K.phase===`cancelled`||K.phase===`installing`)&&(0,E.jsxs)(q,{onClick:()=>J(null),type:`button`,children:[(0,E.jsx)(h,{size:13}),d(`close`)]})]})]})}),document.body)]})}function Jn({approvalMinutes:e,denialSeconds:t}){let n=de(),[r,i]=(0,T.useState)([]),[a,o]=(0,T.useState)(!1),[s,c]=(0,T.useState)(()=>Date.now());(0,T.useEffect)(()=>{let e=window.setInterval(()=>c(Date.now()),1e3);return()=>window.clearInterval(e)},[]),(0,T.useEffect)(()=>{let e=()=>void an().then(i,()=>i([]));if(e(),_.available)return _.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,T.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&an().then(i,()=>void 0)},[s,r]);let l=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await sn(e,t,n))}finally{o(!1)}},te=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await on())}finally{o(!1)}}},ne=async e=>{o(!0);try{i(await tn(e))}finally{o(!1)}},re=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ie=r.filter(e=>e.state===`allowed`||e.state===`denied`),d=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,E.jsxs)(Gr,{children:[ie.length>0&&(0,E.jsxs)(qr,{children:[(0,E.jsxs)(F,{children:[n(`devices`),` · `,ie.length]}),(0,E.jsx)(Xr,{disabled:a,onClick:()=>void te(),title:n(`share_access_clear_devices`),type:`button`,children:(0,E.jsx)(ee,{size:13})})]}),ie.length===0&&(0,E.jsx)(Kr,{children:n(`share_access_no_devices`)}),ie.map(r=>(0,E.jsxs)(Jr,{children:[(0,E.jsxs)(P,{children:[(0,E.jsx)(Zr,{children:r.name||r.address||r.id}),(0,E.jsxs)(F,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,E.jsxs)(F,{title:d(r),children:[re(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:l(r.expiresAt)})]})]}),(0,E.jsxs)(Yr,{children:[(0,E.jsx)(Le,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,E.jsx)(Xr,{disabled:a,onClick:()=>void ne(r.id),title:n(`remove`),type:`button`,children:(0,E.jsx)(ee,{size:13})})]})]},r.id))]})}function Yn(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function Xn(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function Zn(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function Qn({source:e}){let t=mt(e.startsWith(`file:`)?e.slice(5):null);return(0,E.jsx)(J,{children:t?(0,E.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,E.jsx)(Ht,{name:e,size:16})})}function $n({path:e,active:t,onSelect:n,onRemove:r}){let i=de(),a=Ve(e),o=ft(a?null:e),s=a?e:o,c=It(e.split(/[?#]/)[0]);return(0,E.jsxs)(yi,{children:[(0,E.jsxs)(vi,{$active:t,onClick:n,title:e,type:`button`,children:[s&&(c?(0,E.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${s}#t=0.5`}):(0,E.jsx)(`img`,{alt:``,src:s})),c&&(0,E.jsx)(bi,{children:(0,E.jsx)(te,{size:11})})]}),(0,E.jsx)(K,{onClick:r,title:i(`remove`),type:`button`,children:(0,E.jsx)(h,{size:9})})]})}function er({value:e,options:n,onChange:r,disabled:i}){let a=de(),[o,s]=(0,T.useState)(null),c=(0,T.useRef)(null);return(0,T.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(oi,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:i,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,E.jsx)(`span`,{children:tr(a,e)}),(0,E.jsx)(si,{children:(0,E.jsx)(Ae,{size:11})})]}),o&&(0,un.createPortal)((0,E.jsx)(ci,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:n.map(n=>(0,E.jsxs)(li,{$active:n===e,"aria-selected":n===e,onClick:()=>{r(n),s(null)},role:`option`,type:`button`,children:[(0,E.jsx)(`span`,{children:tr(a,n)}),n===e&&(0,E.jsx)(t,{size:11})]},n))}),document.body)]})}function tr(e,t){return t===Un?e(`system_default`):Wn[t]??t}function j({title:e,note:t,global:n=!1,onReset:r}){let i=de();return(0,E.jsxs)(ir,{children:[(0,E.jsxs)(`h2`,{children:[(0,E.jsx)(or,{children:Gn[e]}),i(e),n&&(0,E.jsx)(S,{})]}),(0,E.jsx)(`p`,{children:i(t)}),r&&(0,E.jsx)(ar,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,E.jsx)(f,{size:12})})]})}var nr=v.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,rr=v.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,M=v.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,ir=v.header`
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
`,ar=v.button`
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
`,or=v.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,N=v.div`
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
`,sr=v.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,cr=v.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,lr=v.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,ur=v.button`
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
`,dr=v.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,fr=v.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,pr=v.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,mr=v.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,hr=v.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,gr=v.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,_r=v.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vr=v.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,yr=v(Re)`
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
`,br=v.button`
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
`,xr=v.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Sr=v(C)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,Cr=v.button`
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
`,wr=v.nav`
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
`,Tr=v.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${Ke}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Er=v.div`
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
`,Dr=v.button`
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
`,Or=v.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function kr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Ar(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function jr(e){return e.total>0?`${et(e.downloaded)} / ${et(e.total)}`:e.downloaded>0?et(e.downloaded):``}var Mr=v.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Nr=v.div`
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
`,Pr=v.div`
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
`,Fr=v.span`
    margin-top: 4px;
    ${Ke}
`,Ir=v.div`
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
`,Lr=v.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Rr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),i(t.href))}var zr=v.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Br=v.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Vr=v.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Hr=v.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Ur=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Wr=v.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Gr=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Kr=v.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,qr=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,Jr=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Yr=v.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,Xr=v(Re)`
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
`,P=v.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Zr=v.span`
    color: var(--text-primary);
    font-size: 12px;
`,F=v.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,Qr=v(C)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,$r=v(C)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,I=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,L=v.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,R=v.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,z=v.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,B=v.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,V=v.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,H=v.span`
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
`,U=v.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ei=v.button`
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
`,ti=v(C)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ni=v(x)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,ri=v.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ii=v.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,W=v.button`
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
`,G=v.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,ai=v(C)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,oi=v.button`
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
`,si=v.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,ci=v.div`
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
`,li=v.button`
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
`,ui=v.span`
    position: relative;
    display: inline-flex;
`,di=v.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,fi=v.button`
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
`,pi=v(Ie)`
    width: 150px;
`,mi=v.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,hi=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,gi=v.span`
    ${Ke}
    letter-spacing: 0.1em;
`,_i=v.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,vi=v.button`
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
`,yi=v.div`
    position: relative;
    width: 102px;
    height: 58px;
`,K=v.button`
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
`,bi=v.span`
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
`,xi=v.button`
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
`,Si=v.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,Ci=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,wi=v.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Ti=v.input`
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
`,Ei=v.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Di=v.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Oi=v(ze)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,ki=v.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ai=v.button`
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
`,ji=v(C)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Mi=v.div`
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
`,Ni=v.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Pi=v.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Fi=v.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Ii=v.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Li=v.button`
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
`,Ri=v.button`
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
`,zi=v.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Bi=v.button`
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
`,Vi=v.span`
    font-size: 10px;
    color: #fbbf24;
`,q=v(x)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Hi=v.button`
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
`,J=v.span`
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
`,Ui=v.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,Wi=v.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,Gi=v.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,Ki=v.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${Ee}
`,qi=v.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,Ji=v.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,Yi=v.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{qn as SettingsView};