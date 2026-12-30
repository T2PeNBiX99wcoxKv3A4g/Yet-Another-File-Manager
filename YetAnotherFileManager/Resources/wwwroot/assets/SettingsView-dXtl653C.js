const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-Csij5rtx.js","assets/scrollbars-B5KxxwHV.js","assets/scrollbars-CVtdg9be.css","assets/main-N4zF32Sb.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,$t as n,Ai as r,An as i,Cn as a,En as o,Fi as s,Fn as c,Fr as l,Gr as ee,Gt as u,Hn as te,In as ne,Mi as d,Ni as f,Nr as re,Or as ie,Pt as ae,Rn as oe,Si as se,Sn as ce,Sr as le,Ti as p,Tn as m,Tr as ue,Ur as de,Ut as fe,Vn as h,Vr as pe,Vt as me,Wn as he,Wt as ge,Xn as _e,Y as et,Z as tt,Zt as g,_ as nt,_t as rt,a as it,bi as at,bn as ot,bt as st,ci as ct,di as lt,dn as _,ei as ut,et as dt,fi as ft,gi as pt,hi as mt,ht,ir as gt,jn as _t,ki as v,kn as en,li as tn,ln as nn,mi as rn,mr as an,mt as on,ni as sn,o as cn,or as ln,ot as un,pi as dn,pn as fn,r as y,rn as pn,rr as mn,si as hn,sn as gn,sr as _n,st as b,tr as er,tt as tr,u as nr,ui as rr,un as ir,ut as ar,vt as or,wn as sr,wt as cr,x as lr,xi as ur,yr as dr,zn as x}from"./scrollbars-B5KxxwHV.js";import{$n as fr,At as pr,B as mr,Bn as hr,Ct as gr,Fn as _r,Ft as ei,Gt as ti,Hn as ni,In as ri,Jt as ii,Kn as ai,Kt as oi,Ln as si,Nn as S,Ot as ci,Pn as li,Pt as ui,Qn as di,Rn as fi,Rt as pi,St as mi,Ut as hi,Vn as gi,Wt as _i,Xn as ea,Yn as ta,Yt as na,_t as ra,an as ia,at as aa,c as oa,cn as sa,ct as ca,dn as la,dt as ua,er as da,fn as fa,ft as pa,gn as ma,gt as ha,ht as ga,in as _a,it as eo,jn as to,kt as no,ln as ro,lt as io,o as ao,on as oo,ot as so,pt as co,qt as lo,rn as uo,sn as fo,st as po,t as mo,tn as ho,tr as go,un as _o,ut as es,yn as ts,zn as ns}from"./main-N4zF32Sb.js";import{t as rs}from"./textSearch-B1hf0w0f.js";var C=s(f(),1),is=d();async function as(){return p.available?(await p.request(`app.tags`)).tags:[]}async function os(e){return!p.available||!e?!1:(await p.request(`app.tags.delete`,{name:e})).ok}async function ss(e,t){return!p.available||!e?[]:(await p.request(`app.tags.create`,{name:e,color:t})).tags}async function cs(e,t){return!p.available||!e?!1:(await p.request(`app.tags.color`,{name:e,color:t})).ok}async function ls(e,t){return!p.available||!e||!t?!1:(await p.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var w=se(),T=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],us=5256e3,ds=1;function fs({minutes:e,disabled:t,onChange:n}){let r=ur(),[i,a]=C.useState(()=>E(e)),[o,s]=C.useState(()=>ps(e,E(e))),[c,l]=C.useState(!1);C.useEffect(()=>{if(c)return;let t=E(e);a(t),s(ps(e,t))},[e,c]);let ee=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(us,Math.max(ds,r*e.minutes)))};return w.jsxs(ms,{children:[w.jsx(hs,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(us/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),ee(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),w.jsx(et,{disabled:t,onChange:e=>{let t=T.find(t=>t.id===e)??T[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),ee(t,r)},options:T.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function E(e){for(let t=T.length-1;t>=0;t--)if(e%T[t].minutes===0)return T[t];return T[0]}function ps(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var ms=v.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,hs=v(e)`
    width: 72px;
    font-size: 12px;
`;function gs({value:e,fonts:t,defaultLabel:n,sample:r,disabled:i,onChange:a}){let o=ur(),[s,c]=C.useState(null),[l,ee]=C.useState(``),u=C.useRef(null),ne=C.useRef(null),d=C.useMemo(()=>{let e=l.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,l]);rt(u,()=>c(null),{enabled:s!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),C.useEffect(()=>{s&&ne.current?.focus()},[s]);let f=()=>{if(s){c(null);return}let e=u.current?.getBoundingClientRect();if(!e)return;ee(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;c({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},re=e=>{a(e),c(null)};return w.jsxs(w.Fragment,{children:[w.jsxs(_s,{"aria-expanded":s!==null,"aria-haspopup":`listbox`,disabled:i,onClick:f,ref:u,type:`button`,children:[w.jsx(ec,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),w.jsx(tc,{children:`▾`})]}),s&&is.createPortal(w.jsxs(nc,{"data-font-menu":`true`,role:`listbox`,style:{left:s.left,maxHeight:s.maxHeight,top:s.top,width:s.width},children:[w.jsxs(rc,{children:[w.jsx(te,{size:12}),w.jsx(ic,{onChange:e=>ee(e.target.value),placeholder:o(`filter_fonts`),ref:ne,value:l})]}),w.jsxs(D,{children:[w.jsxs(ac,{$active:!e,"aria-selected":!e,onClick:()=>re(null),role:`option`,type:`button`,children:[w.jsxs(O,{children:[n,` `,w.jsx(cc,{children:o(`default_2`)})]}),!e&&w.jsx(fe,{size:11})]}),d.map(t=>w.jsxs(ac,{$active:e===t,"aria-selected":e===t,onClick:()=>re(t),role:`option`,type:`button`,children:[w.jsxs(oc,{children:[w.jsx(O,{children:t}),w.jsx(sc,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&w.jsx(fe,{size:11})]},t)),d.length===0&&w.jsx(lc,{children:o(`no_matching_font`)})]})]}),document.body)]})}var _s=v.button`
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
`,ec=v.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tc=v.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,nc=v.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${cr}
`,rc=v.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,ic=v.input`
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
`,D=v.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,ac=v.button`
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
`,oc=v.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,O=v.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sc=v.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cc=v.span`
    color: var(--text-muted);
    font-size: 10px;
`,lc=v.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,uc=C.lazy(()=>mi(()=>import(`./AttributionDialog-Csij5rtx.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3]))),dc=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),fc=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],pc=`globalHotkey`,mc=[...fc,{id:pc,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],hc=`en`,gc=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],_c=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],el=new Date(2026,10,5,16,8).getTime(),tl=`system`,nl={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`archive-passwords`,label:`archive_password_manager`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],rl=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),il={application:w.jsx(fn,{size:13}),share_access:w.jsx(he,{size:13}),startup:w.jsx(oe,{size:13}),fonts:w.jsx(_,{size:13}),time_format:w.jsx(u,{size:13}),updates:w.jsx(h,{size:13}),colors:w.jsx(_t,{size:13}),background:w.jsx(ne,{size:13}),safety:w.jsx(m,{size:13}),tags:w.jsx(_e,{size:13}),files_view:w.jsx(sr,{size:13}),archive_password_manager:w.jsx(m,{size:13}),context_menu:w.jsx(o,{size:13}),shortcuts:w.jsx(ce,{size:13}),memory:w.jsx(n,{size:13}),overview:w.jsx(en,{size:13}),gallery:w.jsx(me,{size:13}),icons:w.jsx(ot,{size:13}),icons_by_extension:w.jsx(nn,{size:13}),folder_index:w.jsx(i,{size:13}),files:w.jsx(gn,{size:13})},al={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"archive-passwords":[`archivePasswordAutoDecrypt`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function ol({appInfo:e,focusSection:n,onSettingsChanged:r,find:o,onSearchMatches:s}){var l;let u=ur(),[te,ne]=C.useState([]),[d,f]=C.useState(null),[se,ce]=C.useState(!1),[p,m]=C.useState(null),me=sn(_n(p?.themeMode)),[he,_e]=C.useState(``),[tt,rt]=C.useState(`file`),[ot,st]=C.useState(!1),[_,dt]=C.useState(null),[ht,_t]=C.useState(!1),[v,en]=C.useState(ho),[nn,gn]=C.useState(!1),[or,sr]=C.useState(null),[cr,pi]=C.useState(null),[mi,ea]=C.useState(null),[ta,ca]=C.useState(!1),[ua,eo]=C.useState(null),[io,T]=C.useState(!1),[us,ds]=C.useState(null),[E,ps]=C.useState(null),[ms,hs]=C.useState(``),[_s,ec]=C.useState(!1),[tc,nc]=C.useState([]),[rc,ic]=C.useState(null),[D,ac]=C.useState(!1),[oc,O]=C.useState(null),[sc,cc]=C.useState(``),[lc,fc]=C.useState(ga),[nl,ol]=C.useState(null),[fl,hl]=C.useState(null),[gl,tf]=C.useState(``),[nf,rf]=C.useState(``),[af,of]=C.useState(null),[sf,cf]=C.useState({}),[N,lf]=C.useState(null),[W,dp]=C.useState(null),[fp,pp]=C.useState(!1),[am,om]=C.useState(null),[K,tg]=C.useState(null),[ng,q]=C.useState(null),rg=C.useRef(!1),[ig,ag]=C.useState(k[0].id),[og,sg]=C.useState([]),[cg,lg]=C.useState(null),[ug,dg]=C.useState(``),[fg,pg]=C.useState(!1),[mg,hg]=C.useState(null),[gg,_g]=C.useState(null),[e_,t_]=C.useState(``),[n_,r_]=C.useState(null),[i_,a_]=C.useState(!1),[o_,s_]=C.useState(null),[c_,l_]=C.useState(null),[u_,d_]=C.useState(null),[f_,p_]=C.useState(null),[m_,h_]=C.useState(!1),[g_,__]=C.useState(!1),[e1,t1]=C.useState(``),n1=C.useRef(null),r1=C.useRef({}),i1=C.useRef(null),a1=p!==null,J=C.useRef(null),Y=C.useRef(0),o1=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=p?.defaultView??ma(),s1=p?.themePresets??[],Z=e?.platform===`windows`,c1=new Set(p?.contextMenuHidden??[]),l1=no(Z),u1=l1.filter(e=>e.scope!==`folder`&&!c1.has(e.id)),d1=Z?cr?cr.registered&&cr.pathMatches:!1:p?.archiveHandler??S().archiveHandler,f1=cr?.registered??p?.archiveHandler??S().archiveHandler,p1=Z?mi?mi.registered&&mi.pathMatches:!1:p?.defaultFileManager??S().defaultFileManager,m1=Z?v.registered&&v.pathMatches:p?.linksEnabled??S().linksEnabled;rs(n1,o??null,`section`,s??(()=>void 0),[p]),C.useEffect(()=>{if(!a1)return;let e=n1.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=k[0].id,a=i;for(let{id:e}of k){let t=r1.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?ag(a):ag(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of k){let t=r1.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[a1]);let Q=e=>t=>{r1.current[e]=t},h1=()=>{if(Y.current!==0)return;let e=()=>{let t=n1.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?k[n.index]?.id:void 0,i=r?r1.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let ee=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*ee,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},g1=e=>{let t=n1.current,n=r1.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(o1(),nt(t),ag(e)):(nt(t),J.current={index:k.findIndex(t=>t.id===e),top:r},ag(e),h1())};C.useEffect(()=>{if(!a1)return;let e=i1.current,t=e?.querySelector(`[data-section="${ig}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[ig,a1]),C.useEffect(()=>{if(!a1)return;let e=n1.current;if(!e)return;let t=()=>{o1(),nt(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&i1.current?.contains(t)||o1()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||i1.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||i1.current?.contains(r))||rl.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),o1(),nt(e)}},[a1]);let _1=C.useRef(0),e0=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<_1.current)return;_1.current=r+220;let i=J.current?.index??k.findIndex(e=>e.id===ig),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&g1(k[a].id)};C.useEffect(()=>{a1&&n&&g1(n)},[n,a1]),C.useEffect(()=>{let e=mo();e?ne(e):at().then(e=>ne(e.available),()=>ne([]))},[]),C.useEffect(()=>{oa().then(sg,()=>sg([]))},[]),C.useEffect(()=>{ia().then(d_,()=>d_(null))},[]),C.useEffect(()=>{let e=e=>__(e.available);return oo().then(e,()=>__(!1)),fo(e)},[]),C.useEffect(()=>{tn().then(dp,()=>void 0)},[]),C.useEffect(()=>{ts().then(f,()=>f(null)),fi().then(m,()=>m(null)),_a().then(en,()=>en(ho)),li().then(pi,()=>pi(null)),_r().then(ea,()=>ea(null)),as().then(nc,()=>nc([])),fr().then(l_,()=>l_(null))},[]),C.useEffect(()=>{let e=()=>{document.hidden||uo().then(dt,()=>dt(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!p)return;let t={...p,...e},n=Object.keys(e);n.every(e=>t[e]===p[e])||(m(t),n.some(e=>dc.has(e)&&t[e]!==p[e])&&ai(),m(await hr(t)),r())},t0=async e=>{if(!p)return;if(e===`startup`){await o2(`none`),await $({startHidden:!1});return}let t=al[e];if(!t?.length)return;let n=await si(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},n0=e=>e?p?.backgroundLooks[e]??null:null,r0=e=>{let t=n0(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},i0=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},a0=e=>{p&&$({backgroundSource:e,backgroundLooks:i0(p),...r0(e)})},o0=e=>{p&&$({...e,backgroundLooks:i0({...p,...e})})},s0=()=>{if(!p)return;let e={...p.backgroundLooks};p.backgroundSource&&delete e[p.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},c0=async e=>{let t=await ui(e);if(!t||!p)return;let n=p.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:i0(p),...r0(r)})},l0=async()=>{let e=e1.trim();if(!p||!re(e))return;let t=p.backgroundCustom,n=`url:${e}`;t1(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:i0(p),...r0(n)})},u0=e=>{if(!p)return;let t=p.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:p.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:i0(p),...r0(null)}:{}})},d0=async()=>{if(!p)return;let t=await ei();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;p.protectedPaths.includes(r)||await $({protectedPaths:[...p.protectedPaths,r]})},f0=()=>{let e=gl.trim();p&&e&&!p.protectedPaths.includes(e)&&(tf(``),$({protectedPaths:[...p.protectedPaths,e]}))},p0=()=>{if(!p||!nl)return;let e=nl.value.trim(),t=nl.from;ol(null),e.length!==0&&e!==t&&$({protectedPaths:p.protectedPaths.map(n=>n===t?e:n)})},m0=e=>{p&&$({protectedPaths:p.protectedPaths.filter(t=>t!==e)})},h0=async()=>{let e=await ri();e.length>0&&await $({protectedPaths:e})},g0=()=>{if(!p||!fl)return;let e=fl.value.trim(),t=fl.from;hl(null),e&&e!==t&&$({directoryIndexBlacklist:p.directoryIndexBlacklist.map(n=>n===t?e:n)})},_0=()=>{let e=nf.trim();p&&e&&!p.directoryIndexBlacklist.includes(e)&&(rf(``),$({directoryIndexBlacklist:[...p.directoryIndexBlacklist,e]}))},ev=async()=>{if(!p)return;let t=await ei();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;p.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...p.directoryIndexBlacklist,r]})},tv=e=>{p&&$({directoryIndexBlacklist:p.directoryIndexBlacklist.filter(t=>t!==e)})},nv=async()=>{let e=await si();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},rv=()=>{if(!p||af===null)return;let e=af.trim()||S().timeFormatPattern;of(null),e!==p.timeFormatPattern&&$({timeFormatPattern:e})},iv=ln(p?.accentColor,mn),av=ln(p?.secondaryColor,gt),ov=(e,t)=>{p&&(ra(e),ra(t),$({accentColor:e,secondaryColor:t}))},sv=async()=>{pp(!0),om(null);try{dp(await ct())}catch{om(u(`could_not_check_for_updates`))}finally{pp(!1)}},cv=async()=>{if(Z){rg.current=!1,om(null),tg({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await pt();e.ok||lv(e.error??``)}catch(e){lv(le(e))}}},lv=e=>tg(t=>t&&{...t,phase:`error`,error:e}),uv=()=>{tg(null),hn().catch(e=>om(le(e)))},dv=async()=>{tg(e=>e&&{...e,phase:`installing`});try{let e=await rr();e.ok||lv(e.error??u(`the_update_failed`))}catch(e){lv(le(e))}};C.useEffect(()=>ft(e=>tg(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),C.useEffect(()=>lt(e=>tg(t=>t&&{...t,changelog:e.text})),[]),C.useEffect(()=>{K?.phase!==`ready`||rg.current||(rg.current=!0,dv())},[K?.phase]);let fv=async()=>{if(!p||!N)return;let e=N.name.trim()||`${N.accent.toUpperCase()} / ${N.secondary.toUpperCase()}`,t=[...p.themePresets,{name:e,accent:N.accent,secondary:N.secondary}];lf(null),await $({themePresets:t})},pv=async e=>{p&&await $({themePresets:p.themePresets.filter((t,n)=>n!==e)})},mv=async()=>{let e=sc.trim();if(e&&!D){ac(!0),O(null);try{nc(await ss(e,lc)),cc(``)}catch{O(u(`could_not_add_the_tag`))}finally{ac(!1)}}},hv=async(e,t)=>{nc(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await cs(e,t)||O(u(`could_not_change_the_tag_s_color`))},gv=async e=>{if(D)return;ac(!0),O(null);let t=await os(e);nc(await as()),t||O(`"${e}" is still used by a folder whose index could not be updated.`),ac(!1)},_v=async()=>{let e=rc;if(!e||D)return;let t=e.value.trim();t.length===0||t===e.name?ic(null):(ac(!0),O(null),await ls(e.name,t)?(nc(await as()),ic(null)):O(`Could not rename "${e.name}".`),ac(!1))},ey=async e=>{let t=new Set(X.columns??ma().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=lr.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},ty=async e=>{if(!p)return;let t=p.contextMenuHidden.includes(e)?p.contextMenuHidden.filter(t=>t!==e):[...p.contextMenuHidden,e];await $({contextMenuHidden:t})},ny=async()=>{if(nn)return;let e=!m1;gn(!0),sr(null);try{let t=await _o(e),n=t.registered&&t.pathMatches;en(t),m(e=>e&&{...e,linksEnabled:n}),r(),n!==e&&sr(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{sr(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{gn(!1)}},ry=async e=>{if(!se){ce(!0);try{f(await to(e)),r()}finally{ce(!1)}}},iy=async()=>{if(io||!p)return;let e=!p1;T(!0),ds(null);try{let t=await gi(e);ea(t);let n=Z?t.registered&&t.pathMatches:e;m(e=>e&&{...e,defaultFileManager:n}),r(),Z&&n!==e&&ds(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{ds(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{T(!1)}},ay=async()=>{if(!ta){ca(!0),eo(null);try{let e=await ns();pi(e);let t=e.registered&&e.pathMatches;m(e=>e&&{...e,archiveHandler:t}),r(),t||eo(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{eo(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{ca(!1)}}},oy=async()=>{if(!ta){ca(!0),eo(null);try{let e=await ni();pi(e),m(e=>e&&{...e,archiveHandler:!1}),r(),e.registered&&eo(`The registration is still there. Try turning it off again.`)}catch{eo(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{ca(!1)}}},sy=async e=>{if(!i_){a_(!0),s_(null);try{l_(await e())}catch{s_(u(`could_not_update_saved_archive_passwords`))}finally{a_(!1)}}},cy=async(e,t)=>{if(!p)return;let n={...p.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};C.useEffect(()=>{aa().then(hg,()=>void 0)},[]);let ly=oi(p?.shortcuts),uy=e=>e===pc?lo(p?.globalHotkey):ly[e],dy=C.useMemo(()=>{let e=new Map;for(let{id:t}of mc)for(let n of t===pc?lo(p?.globalHotkey):ly[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[ly,p?.globalHotkey]),fy=e=>{let t=new Set;for(let n of uy(e))for(let r of dy.get(n)??[]){if(r===e)continue;let n=mc.find(e=>e.id===r);n&&t.add(u(n.label))}return[...t]},py=(e,t)=>{$(e===pc?{globalHotkey:t.length>0?ii(t):null}:{shortcuts:{...p?.shortcuts,[e]:ii(t)}})},my=(e,t)=>{let n=[...uy(e)];n.splice(t,1),py(e,n)};C.useEffect(()=>{if(!E)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...uy(E.action)];E.index>=0?t[E.index]=e:t.includes(e)||t.push(e),ps(null),hs(``),py(E.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){ps(null),hs(``);return}if(e(n.key)){E.action===`openInNewTab`?t(hi(n)):hs(hi(n));return}let r=hi(n);r&&t(r)},r=t=>{e(t.key)&&hs(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[E,p]);let hy=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},gy=(e,t)=>{let n=t??sf[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};cf(t=>({...t,[e]:void 0})),$(i)},_y=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;lg(null),await $({sharePortMode:`custom`,sharePort:n}),await co(n,`custom`)},e2=async e=>{let t=e===`custom`,n=t?p?.sharePort??S().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await co(n,t?`custom`:`random`)};C.useEffect(()=>{so().then(pg,()=>void 0)},[]);let t2=async()=>{ug.length!==0&&(pg(await pa(ug)),dg(``))},n2=async()=>{pg(await pa(null))},r2=async()=>{let e=await ui([`.pfx`,`.p12`]);e&&(_g(e),t_(``),r_(null))},i2=async()=>{if(gg)try{hg(await po(gg,e_.length>0?e_:null)),_g(null),t_(``),r_(null)}catch(e){r_(le(e))}},a2=async()=>{try{hg(await es()),r_(null)}catch(e){r_(le(e))}},o2=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;h_(!0),p_(null);try{let e=await la(t);d_(e),p_(e.error),e.error||await $({startupMode:t})}finally{h_(!1)}},s2=async e=>{await $({galleryRoots:e.length>0?e:null})},c2=async()=>{let e=await ei(),t=p?.galleryRoots??[];e&&!t.some(t=>de(t,e))&&await s2([...t,e])},l2=async()=>{let e=he.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await cy(e,tt),_e(``))},u2=async(e,t)=>{let n={...p?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return p?w.jsxs(pl,{children:[w.jsxs(ml,{ref:n1,children:[w.jsxs(j,{ref:Q(`application`),children:[w.jsx(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>q({id:`application`,label:`application`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsx(L,{children:u(`version`)}),w.jsx(V,{children:e?`v${e.version}`:`—`})]}),w.jsxs(P,{children:[w.jsx(L,{children:u(`platform`)}),w.jsx(V,{children:e?.platform??`—`})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`language`)}),w.jsx(z,{children:u(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),w.jsx(I,{children:w.jsx(dl,{disabled:!p,onChange:e=>void $({language:e}),options:[tl,...te.length>0?te:[hc]],value:p?.language??hc})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`picker_window_size`)}),w.jsx(z,{children:u(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),w.jsxs(I,{children:[w.jsx(up,{inputMode:`numeric`,onBlur:e=>gy(`width`,e.currentTarget.value),onChange:e=>cf(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:sf.width??String(p?.pickerWindowWidth??S().pickerWindowWidth)}),w.jsx(V,{children:`×`}),w.jsx(up,{inputMode:`numeric`,onBlur:e=>gy(`height`,e.currentTarget.value),onChange:e=>cf(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:sf.height??String(p?.pickerWindowHeight??S().pickerWindowHeight)})]})]}),Z&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`windows_properties`)}),w.jsx(z,{children:u(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),w.jsx(I,{children:w.jsx(H,{$on:p?.systemPropertiesSheet??S().systemPropertiesSheet,disabled:!p,onClick:()=>void $({systemPropertiesSheet:!p?.systemPropertiesSheet}),type:`button`,children:w.jsx(U,{})})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`web_server_port`)}),w.jsx(z,{children:u(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),w.jsx(I,{children:w.jsx(et,{disabled:!p,onChange:e=>void e2(e),options:[{value:`random`,label:u(`random`)},{value:`custom`,label:u(`custom_port`)}],value:p?.sharePortMode??S().sharePortMode,width:160})})]}),p?.sharePortMode===`custom`&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`custom_port`)}),w.jsx(z,{children:u(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),w.jsx(I,{children:w.jsx(up,{inputMode:`numeric`,onBlur:e=>void _y(e.currentTarget.value),onChange:e=>lg(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:cg??(p?.sharePort?String(p.sharePort):``)})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`link_paths`)}),w.jsx(z,{children:u(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),w.jsx(I,{children:w.jsx(et,{disabled:!p,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:u(`relative`)},{value:`absolute`,label:u(`absolute`)}],value:p?.linkPathMode??S().linkPathMode,width:160})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`open_yafm_links`)}),w.jsx(z,{children:u(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),v.registered&&!v.pathMatches&&w.jsx(B,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:v.registeredPath??`?`})}),or&&w.jsx(B,{children:or})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:m1,children:u(m1?`active`:`off`)}),w.jsx(H,{$on:m1,disabled:nn,onClick:()=>void ny(),title:u(m1?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`use_as_the_default_file_manager`)}),w.jsx(z,{children:u(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),mi?.registered&&!mi.pathMatches&&w.jsx(B,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:mi.registeredPath??`?`})}),us&&w.jsx(B,{children:us})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:p1,children:u(p1?`active`:`off`)}),w.jsx(H,{$on:p1,disabled:!p||io,onClick:()=>void iy(),title:u(p1?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`open_archives_with_this_app`)}),w.jsx(z,{children:u(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),w.jsx(z,{children:u(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),cr?.registered&&!cr.pathMatches&&w.jsx(B,{children:u(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:cr.registeredPath??`?`})}),ua&&w.jsx(B,{children:ua})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:d1,children:u(d1?`active`:`off`)}),w.jsxs(G,{disabled:!p||ta||d1,onClick:()=>void ay(),type:`button`,children:[w.jsx(ae,{size:13}),u(`register`)]}),e?.platform===`windows`&&w.jsxs(G,{onClick:()=>void mt(`ms-settings:defaultapps`),type:`button`,children:[w.jsx(fn,{size:13}),u(`default_apps`)]}),w.jsxs(sp,{disabled:!p||ta||!f1,onClick:()=>void oy(),type:`button`,children:[w.jsx(g,{size:13}),u(`unregister`)]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`reopen_the_tabs_that_were_open`)}),w.jsx(z,{children:u(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),w.jsx(H,{$on:p?.restoreTabs??S().restoreTabs,disabled:!p,onClick:()=>void $({restoreTabs:!p?.restoreTabs}),type:`button`,children:w.jsx(U,{})})]})]})]}),w.jsxs(j,{ref:Q(`share-access`),children:[w.jsx(A,{note:`share_access_note`,title:`share_access`,onReset:()=>q({id:`share-access`,label:`share_access`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`share_access_require_approval`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`share_access_note`)})]}),w.jsx(H,{$on:p?.shareAccessEnabled??S().shareAccessEnabled,disabled:!p,onClick:()=>void $({shareAccessEnabled:!(p?.shareAccessEnabled??S().shareAccessEnabled)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsx(F,{children:w.jsx(L,{children:u(`share_access_approval_minutes`)})}),w.jsx(I,{children:w.jsx(uf,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:p?.shareApprovalMinutes??S().shareApprovalMinutes})})]}),w.jsxs(P,{children:[w.jsx(F,{children:w.jsx(L,{children:u(`share_access_denial_seconds`)})}),w.jsx(I,{children:w.jsx(uf,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:p?.shareDenialSeconds??S().shareDenialSeconds})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(R,{children:w.jsx(L,{children:u(`password`)})}),w.jsx(z,{children:u(`share_access_password_note`)}),fg&&w.jsx(z,{children:u(`share_access_password_is_set`)})]}),w.jsxs(I,{children:[w.jsx(df,{autoComplete:`new-password`,onChange:e=>dg(e.target.value),placeholder:u(`password`),type:`password`,value:ug}),w.jsxs(G,{disabled:ug.length===0,onClick:()=>void t2(),type:`button`,children:[w.jsx(fe,{size:13}),u(`save`)]}),fg&&w.jsxs(sp,{onClick:()=>void n2(),type:`button`,children:[w.jsx(g,{size:13}),u(`clear`)]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`share_access_https`)}),w.jsx(z,{children:u(`share_access_https_note`)})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:p?.shareHttps??S().shareHttps,children:p?.shareHttps?u(`active`):u(`off`)}),w.jsx(H,{$on:p?.shareHttps??S().shareHttps,disabled:!p,onClick:()=>void $({shareHttps:!(p?.shareHttps??S().shareHttps)}),title:p?.shareHttps?u(`share_access_https_off`):u(`share_access_https_on`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`share_access_certificate`)}),w.jsx(z,{children:mg?`${mg.subject} · ${u(`share_access_expires`)}: ${new Date(mg.expiresAt).toLocaleString()}`:u(`share_access_certificate_self_signed`)}),mg&&w.jsx(z,{children:mg.selfSigned?u(`share_access_certificate_self_signed`):u(`share_access_certificate_imported`)}),n_&&w.jsx(B,{children:n_})]}),w.jsxs(I,{children:[w.jsx(b,{onClick:()=>void r2(),type:`button`,children:u(`share_access_import_certificate`)}),w.jsx(b,{onClick:()=>void a2(),type:`button`,children:u(`share_access_reset_certificate`)})]})]}),gg&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`password`)}),w.jsx(z,{children:gg})]}),w.jsxs(I,{children:[w.jsx(df,{autoComplete:`off`,onChange:e=>t_(e.target.value),placeholder:u(`password`),type:`password`,value:e_}),w.jsx(b,{onClick:()=>void i2(),type:`button`,children:u(`ok`)}),w.jsx(b,{onClick:()=>_g(null),type:`button`,children:u(`cancel`)})]})]}),w.jsx(P,{children:w.jsxs(F,{children:[w.jsx(R,{children:w.jsx(L,{children:u(`devices`)})}),w.jsx(z,{children:u(`share_access_devices_note`)})]})}),w.jsx(sl,{approvalMinutes:p?.shareApprovalMinutes??S().shareApprovalMinutes,denialSeconds:p?.shareDenialSeconds??S().shareDenialSeconds})]})]}),w.jsxs(j,{ref:Q(`startup`),children:[w.jsx(A,{note:g_?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>q({id:`startup`,label:`startup`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`start_with_the_computer`)}),w.jsx(z,{children:u(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),f_&&w.jsx(B,{children:f_}),u_&&!u_.supported&&w.jsx(B,{children:u(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),w.jsx(I,{children:w.jsx(et,{disabled:!p||m_||u_!==null&&!u_.supported,onChange:e=>void o2(e),options:[{value:`none`,label:u(`none`)},{value:`shortcut`,label:u(`shortcut`)},{value:`task`,label:u(`scheduled_task`)}],value:u_?.mode??p?.startupMode??S().startupMode,width:170})})]}),g_&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`start_hidden_in_the_tray`)}),w.jsx(z,{children:u(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),w.jsx(I,{children:w.jsx(H,{$on:p?.startHidden??S().startHidden,disabled:!p,onClick:()=>void $({startHidden:!p?.startHidden}),type:`button`,children:w.jsx(U,{})})})]})]})]}),w.jsxs(j,{ref:Q(`fonts`),children:[w.jsx(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>q({id:`fonts`,label:`fonts`})}),w.jsxs(M,{children:[ao.map(e=>w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(e.label)}),w.jsx(z,{children:u(`falls_back_to_font_until_another_family_is_chosen`,{font:u(e.fallback)})})]}),w.jsx(I,{children:w.jsx(gs,{defaultLabel:u(e.fallback),disabled:!p,fonts:og,onChange:t=>void u2(e.id,t),sample:e.sample,value:p?.fonts?.[e.id]??null})})]},e.id)),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`reset`)}),w.jsx(z,{children:u(`back_to_the_app_s_built_in_font_for_every_role`)})]}),w.jsx(I,{children:w.jsxs(G,{onClick:()=>void $({fonts:{}}),type:`button`,children:[w.jsx(h,{size:13}),u(`reset`)]})})]})]})]}),w.jsxs(j,{ref:Q(`time`),children:[w.jsx(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>q({id:`time`,label:`time_format`})}),w.jsxs(M,{children:[w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:u(`format`)}),w.jsx(z,{children:u(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),w.jsx(gm,{children:_c.map(e=>w.jsx(_m,{$active:(p?.timeFormat??S().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:u(e.label)},e.id))}),(p?.timeFormat??S().timeFormat)===`custom`&&w.jsxs(w.Fragment,{children:[w.jsx(eh,{"aria-label":u(`pattern`),onBlur:rv,onChange:e=>of(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),rv()):e.key===`Escape`&&of(null)},spellCheck:!1,value:af??p?.timeFormatPattern??S().timeFormatPattern}),w.jsx(z,{children:u(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),w.jsxs(th,{children:[w.jsx(`span`,{children:u(`preview`)}),w.jsx(`code`,{children:ie(el,p?.timeFormat,af??p?.timeFormatPattern)})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`relative_times`)}),w.jsx(z,{children:u(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:p?.relativeTime??S().relativeTime,children:p?.relativeTime??S().relativeTime?u(`active`):u(`off`)}),w.jsx(H,{$on:p?.relativeTime??S().relativeTime,disabled:!p,onClick:()=>void $({relativeTime:!(p?.relativeTime??S().relativeTime)}),title:u(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`switch_to_the_full_time_after`)}),w.jsx(z,{children:u(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),w.jsx(I,{children:w.jsx(fs,{disabled:!(p?.relativeTime??S().relativeTime),minutes:p?.relativeTimeWindowMinutes??S().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),w.jsxs(j,{ref:Q(`updates`),children:[w.jsx(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsx(L,{children:u(`current_version`)}),w.jsx(V,{children:e?`v${e.version}`:`—`})]}),w.jsxs(P,{children:[w.jsx(L,{children:u(`latest_version`)}),w.jsx(V,{children:W?`v${W.latest}`:`—`})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:W?W.available?u(`version_version_is_available`,{version:W.latest}):u(`you_are_on_the_latest_version`):u(`not_checked_yet`)}),w.jsx(z,{children:W?.available?u(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):u(`reads_the_version_file_the_release_workflow_publishes`)})]}),w.jsxs(I,{children:[W?.available&&w.jsxs(w.Fragment,{children:[w.jsxs(G,{onClick:()=>void rn(),type:`button`,children:[w.jsx(a,{size:13}),u(`open_release_page`)]}),Z&&w.jsxs(G,{disabled:K!==null,onClick:()=>void cv(),type:`button`,children:[w.jsx(pn,{size:13}),u(`download_and_install`)]})]}),w.jsxs(G,{disabled:fp||K!==null,onClick:()=>void sv(),type:`button`,children:[w.jsx(h,{size:13}),u(fp?`checking`:`check_for_updates`)]}),w.jsxs(G,{onClick:()=>void dn(),type:`button`,children:[w.jsx(ir,{size:13}),u(`open_log_folder`)]}),w.jsxs(G,{onClick:()=>void sa(),type:`button`,children:[w.jsx(ir,{size:13}),u(`open_crash_dumps`)]})]})]}),am&&w.jsx(P,{children:w.jsx(B,{children:am})})]})]}),w.jsxs(j,{ref:Q(`colors`),children:[w.jsx(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>q({id:`colors`,label:`colors`})}),w.jsxs(M,{children:[w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:u(`theme`)}),w.jsx(z,{children:u(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),w.jsx(gm,{children:gc.map(e=>w.jsx(_m,{$active:(p?.themeMode??S().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:u(e.label)},e.id))})]}),w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:u(`presets`)}),w.jsx(z,{children:u(`one_click_changes_the_accent_and_the_highlight_together`)})]}),w.jsxs(nu,{children:[nr.map(e=>w.jsxs(ru,{$on:iv.toLowerCase()===e.accent&&av.toLowerCase()===e.secondary,onClick:()=>ov(e.accent,e.secondary),title:`${u(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[w.jsxs(iu,{$accent:e.accent,$secondary:e.secondary,children:[w.jsx(au,{}),w.jsx(ou,{}),w.jsx(su,{style:{background:e.accent}}),w.jsx(cu,{style:{background:e.secondary}}),w.jsx(lu,{})]}),w.jsx(uu,{children:u(e.name)})]},e.name)),s1.map((e,t)=>w.jsxs(du,{children:[w.jsxs(ru,{$on:iv.toLowerCase()===e.accent.toLowerCase()&&av.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>ov(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[w.jsxs(iu,{$accent:e.accent,$secondary:e.secondary,children:[w.jsx(au,{}),w.jsx(ou,{}),w.jsx(su,{style:{background:e.accent}}),w.jsx(cu,{style:{background:e.secondary}}),w.jsx(lu,{})]}),w.jsx(uu,{children:e.name})]}),w.jsx(fu,{onClick:()=>void pv(t),title:u(`remove_preset`),type:`button`,children:w.jsx(g,{size:9})})]},`${e.name}-${t}`)),N?w.jsxs(mu,{children:[w.jsxs(iu,{$accent:N.accent,$secondary:N.secondary,style:{width:68,height:42,flexShrink:0},children:[w.jsx(au,{}),w.jsx(ou,{}),w.jsx(su,{style:{background:N.accent}}),w.jsx(cu,{style:{background:N.secondary}}),w.jsx(lu,{})]}),w.jsx(hu,{autoFocus:!0,maxLength:24,onChange:e=>lf({...N,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),fv()):e.key===`Escape`&&(e.preventDefault(),lf(null))},placeholder:u(`preset_name`),spellCheck:!1,value:N.name}),w.jsxs(b,{onClick:()=>void fv(),type:`button`,children:[w.jsx(fe,{size:13}),u(`save`)]}),w.jsxs(b,{onClick:()=>lf(null),type:`button`,children:[w.jsx(g,{size:13}),u(`cancel`)]})]}):w.jsxs(pu,{disabled:!p,onClick:()=>lf({name:``,accent:iv,secondary:av}),title:u(`save_the_current_colours_as_a_preset`),type:`button`,children:[w.jsx(x,{size:12}),u(`add_preset`)]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`accent_color`)}),w.jsx(z,{children:u(`buttons_selections_focus_rings_and_active_navigation`)})]}),w.jsxs(I,{children:[w.jsx(ha,{ariaLabel:u(`accent_color`),disabled:!p,variant:`well`,value:iv,onChange:e=>void $({accentColor:e})}),w.jsx(cp,{children:iv.toUpperCase()})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`secondary_color`)}),w.jsx(z,{children:u(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),w.jsxs(I,{children:[w.jsx(ha,{ariaLabel:u(`secondary_color`),disabled:!p,variant:`well`,value:av,onChange:e=>void $({secondaryColor:e})}),w.jsx(cp,{children:av.toUpperCase()})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`reset_colors`)}),w.jsx(z,{children:u(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),w.jsx(I,{children:w.jsxs(b,{disabled:!p,onClick:()=>{ra(iv),ra(av),$({accentColor:null,secondaryColor:null})},type:`button`,children:[w.jsx(h,{size:13}),u(`reset`)]})})]})]})]}),w.jsxs(j,{ref:Q(`background`),children:[w.jsx(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>q({id:`background`,label:`background`})}),w.jsxs(M,{children:[w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:u(`wallpaper`)}),w.jsx(z,{children:u(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),w.jsx(rm,{children:w.jsx(im,{$active:!p?.backgroundSource,onClick:()=>a0(null),title:u(`none`),type:`button`,children:w.jsx(lm,{children:u(`none`)})})}),w.jsxs(em,{children:[it.map(e=>w.jsxs(tm,{children:[w.jsx(nm,{children:u(e.name)}),w.jsx(rm,{children:e.variants.map(t=>w.jsx(im,{$active:p?.backgroundSource===t.id,onClick:()=>a0(t.id),title:`${u(e.name)} · ${u(t.preset)}`,type:`button`,children:w.jsx(`img`,{alt:``,src:me===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),w.jsxs(tm,{children:[w.jsx(nm,{children:u(`motion`)}),w.jsx(rm,{children:cn.map(e=>w.jsxs(im,{$active:p?.backgroundSource===e.id,onClick:()=>a0(e.id),title:u(e.name),type:`button`,children:[w.jsx(`img`,{alt:``,src:e.poster}),w.jsx(sm,{children:w.jsx(er,{size:11})})]},e.id))})]}),w.jsxs(tm,{children:[w.jsx(nm,{children:u(`custom`)}),w.jsxs(rm,{children:[(p?.backgroundCustom??[]).map(e=>w.jsx(ul,{active:p?.backgroundSource===`file:${e}`||p?.backgroundSource===`url:${e}`||p?.backgroundSource===e,onRemove:()=>u0(e),onSelect:()=>a0(re(e)?`url:${e}`:`file:${e}`),path:e},e)),w.jsxs(cm,{onClick:()=>void c0(an),type:`button`,children:[w.jsx(x,{size:12}),u(`image_2`)]}),w.jsxs(cm,{onClick:()=>void c0([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[w.jsx(x,{size:12}),u(`video`)]})]})]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`image_or_video_url`)}),w.jsx(z,{children:u(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),w.jsxs(I,{children:[w.jsx(up,{onChange:e=>t1(e.target.value),onKeyDown:e=>{e.key===`Enter`&&l0()},placeholder:`https://…`,value:e1}),w.jsxs(b,{disabled:!re(e1),onClick:()=>void l0(),type:`button`,children:[w.jsx(x,{size:13}),u(`add`)]})]})]}),w.jsxs(P,{children:[w.jsx(L,{children:u(`blur`)}),w.jsxs(I,{children:[w.jsx(_p,{$fill:tr(p?.backgroundBlur??S().backgroundBlur,0,40),max:40,min:0,onChange:e=>o0({backgroundBlur:Number(e.target.value)}),type:`range`,value:p?.backgroundBlur??S().backgroundBlur}),w.jsxs(V,{children:[p?.backgroundBlur??S().backgroundBlur,`px`]})]})]}),w.jsxs(P,{children:[w.jsx(L,{children:u(`saturation`)}),w.jsxs(I,{children:[w.jsx(_p,{$fill:tr(p?.backgroundSaturation??S().backgroundSaturation,0,200),max:200,min:0,onChange:e=>o0({backgroundSaturation:Number(e.target.value)}),type:`range`,value:p?.backgroundSaturation??S().backgroundSaturation}),w.jsxs(V,{children:[p?.backgroundSaturation??S().backgroundSaturation,`%`]})]})]}),w.jsxs(P,{children:[w.jsx(L,{children:u(`brightness`)}),w.jsxs(I,{children:[w.jsx(_p,{$fill:tr(p?.backgroundBrightness??S().backgroundBrightness,40,150),max:150,min:40,onChange:e=>o0({backgroundBrightness:Number(e.target.value)}),type:`range`,value:p?.backgroundBrightness??S().backgroundBrightness}),w.jsxs(V,{children:[p?.backgroundBrightness??S().backgroundBrightness,`%`]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`reset_the_look`)}),w.jsx(z,{children:u(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),w.jsx(I,{children:w.jsxs(b,{disabled:!p||p.backgroundBlur===0&&p.backgroundSaturation===100&&p.backgroundBrightness===100&&!n0(p.backgroundSource),onClick:s0,type:`button`,children:[w.jsx(h,{size:13}),u(`reset`)]})})]})]})]}),w.jsxs(j,{ref:Q(`safety`),children:[w.jsx(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>q({id:`safety`,label:`safety`})}),w.jsxs(M,{children:[w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:u(`protected_folders`)}),w.jsx(z,{children:u(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),w.jsx(um,{children:(p?.protectedPaths??[]).map(e=>w.jsxs(dm,{children:[w.jsx(fm,{"aria-label":u(`protected_path`),onBlur:p0,onChange:t=>ol({from:e,value:t.target.value}),onFocus:()=>ol({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),p0()):e.key===`Escape`&&ol(null)},spellCheck:!1,value:(nl?.from===e?nl.value:e)??``}),w.jsx(un,{onClick:()=>m0(e),title:u(`remove`),type:`button`,children:w.jsx(g,{size:10})})]},e))}),w.jsxs(mm,{children:[w.jsx(hm,{"aria-label":u(`new_protected_rule`),onChange:e=>tf(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),f0())},placeholder:`*.log`,spellCheck:!1,value:gl}),w.jsxs(b,{onClick:f0,type:`button`,children:[w.jsx(x,{size:13}),u(`add_the_rule`)]})]}),w.jsxs(pm,{children:[w.jsxs(b,{onClick:()=>void h0(),type:`button`,children:[w.jsx(h,{size:13}),u(`restore_defaults`)]}),w.jsxs(b,{onClick:()=>void d0(),type:`button`,children:[w.jsx(ir,{size:13}),u(`add_folder_2`)]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`confirmation_delay`)}),w.jsx(z,{children:u(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),w.jsxs(I,{children:[w.jsx(_p,{$fill:tr(p?.deleteDelaySeconds??S().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:p?.deleteDelaySeconds??S().deleteDelaySeconds}),w.jsxs(V,{children:[p?.deleteDelaySeconds??S().deleteDelaySeconds,`s`]})]})]})]})]}),w.jsxs(j,{ref:Q(`tags`),children:[w.jsx(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(ha,{ariaLabel:u(`color_of_the_new_tag`),value:lc,onChange:fc}),w.jsx(up,{onChange:e=>cc(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),mv())},placeholder:u(`new_tag`),spellCheck:!1,value:sc})]}),w.jsx(z,{children:u(`add_a_tag_here_it_is_available_in_every_folder`)})]}),w.jsx(I,{children:w.jsxs(b,{disabled:D||sc.trim().length===0,onClick:()=>void mv(),type:`button`,children:[w.jsx(x,{size:13}),u(`add`)]})})]}),oc&&w.jsx(P,{children:w.jsx(B,{children:oc})}),tc.length===0&&w.jsx(P,{children:w.jsx(z,{children:u(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),tc.map(e=>w.jsx(P,{children:rc?.name===e.name?w.jsxs(w.Fragment,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(ha,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:D,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void hv(e.name,t)}),w.jsx(op,{autoFocus:!0,disabled:D,onChange:t=>ic({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),_v()):e.key===`Escape`&&(e.preventDefault(),ic(null))},value:rc.value})]}),w.jsx(z,{children:u(`press_enter_to_save_escape_to_cancel`)})]}),w.jsxs(I,{children:[w.jsxs(b,{disabled:D,onClick:()=>void _v(),type:`button`,children:[w.jsx(fe,{size:13}),u(`save`)]}),w.jsxs(b,{disabled:D,onClick:()=>ic(null),type:`button`,children:[w.jsx(g,{size:13}),u(`cancel`)]})]})]}):w.jsxs(w.Fragment,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(ha,{ariaLabel:u(`color_of_tag`,{tag:e.name}),disabled:D,title:u(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void hv(e.name,t)}),w.jsx(L,{children:e.name})]}),w.jsx(z,{children:pe(u,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),w.jsxs(I,{children:[w.jsxs(b,{disabled:D,onClick:()=>ic({name:e.name,value:e.name}),type:`button`,children:[w.jsx(c,{size:13}),u(`edit`)]}),w.jsxs(sp,{disabled:D,onClick:()=>void gv(e.name),type:`button`,children:[w.jsx(t,{size:13}),u(`remove`)]})]})]})},e.name))]})]}),w.jsxs(j,{ref:Q(`files-view`),children:[w.jsx(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>q({id:`files-view`,label:`files_view`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`default_view`)}),w.jsx(z,{children:u(`the_mode_every_folder_starts_with_auto_list_or_grid_a_folder_can_still_remember_its_own_from_the_title_bar`)}),X.mode===`auto`&&w.jsx(z,{children:u(`auto_view_note`)})]}),w.jsx(I,{children:w.jsxs(hp,{children:[w.jsx(gp,{$on:X.mode===`auto`,onClick:()=>void $({defaultView:{...X,mode:`auto`}}),type:`button`,children:u(`auto`)}),w.jsx(gp,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:u(`list`)}),w.jsx(gp,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:u(`grid`)})]})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`show_categories_in_list_view`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`show_categories_in_list_view_note`)})]}),w.jsx(H,{$on:X.showListCategories??!1,onClick:()=>void $({defaultView:{...X,showListCategories:!(X.showListCategories??!1)}}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`show_categories_in_grid_view`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`show_categories_in_grid_view_note`)})]}),w.jsx(H,{$on:X.showGridCategories??!0,onClick:()=>void $({defaultView:{...X,showGridCategories:!(X.showGridCategories??!0)}}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`show_previews_in_list_view`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`shows_thumbnails_for_pictures_videos_models_documents_and_designs_in_list_rows`)})]}),w.jsx(H,{$on:X.listPreviews??!0,onClick:()=>void $({defaultView:{...X,listPreviews:!(X.listPreviews??!0)}}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`list_icon_size`)}),w.jsx(z,{children:u(`the_icon_in_the_list_rows`)})]}),w.jsxs(I,{children:[w.jsx(_p,{$fill:tr(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),w.jsxs(V,{children:[X.iconSize,`px`]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`grid_size`)}),w.jsx(z,{children:u(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),w.jsxs(I,{children:[w.jsx(_p,{$fill:tr(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),w.jsxs(V,{children:[X.gridSize,`px`]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`selection_checkboxes`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),w.jsx(H,{$on:p?.showCheckboxes??S().showCheckboxes,disabled:!p,onClick:()=>void $({showCheckboxes:!(p?.showCheckboxes??S().showCheckboxes)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`open_with_a_single_click`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),w.jsx(H,{$on:p?.openOnSingleClick??S().openOnSingleClick,disabled:!p,onClick:()=>void $({openOnSingleClick:!(p?.openOnSingleClick??S().openOnSingleClick)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`open_the_file_tray_while_dragging`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),w.jsx(H,{$on:p?.trayAutoShow??S().trayAutoShow,disabled:!p,onClick:()=>void $({trayAutoShow:!(p?.trayAutoShow??S().trayAutoShow)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`confirm_before_deleting`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),w.jsx(H,{$on:p?.confirmDelete??S().confirmDelete,disabled:!p,onClick:()=>void $({confirmDelete:!(p?.confirmDelete??S().confirmDelete)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`automatic_rename_suffix`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),w.jsx(I,{children:w.jsx(et,{disabled:!p,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:p?.conflictNameStyle??S().conflictNameStyle,width:160})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`default_conflict_handling`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),w.jsx(I,{children:w.jsx(et,{disabled:!p,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:u(`no_action_selected`)},{value:`overwrite`,label:u(`overwrite`)},{value:`rename`,label:u(`rename`)},{value:`skip`,label:u(`skip`)}],value:p?.conflictDefaultAction??S().conflictDefaultAction,width:160})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`remember_the_last_conflict_choice`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),w.jsx(I,{children:w.jsx(H,{$on:p?.conflictRememberChoice??S().conflictRememberChoice,disabled:!p,onClick:()=>void $({conflictRememberChoice:!(p?.conflictRememberChoice??S().conflictRememberChoice)}),type:`button`,children:w.jsx(U,{})})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`play_audio_in_video_previews`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),w.jsx(H,{$on:p?.previewVideoAudio??S().previewVideoAudio,disabled:!p,onClick:()=>void $({previewVideoAudio:!(p?.previewVideoAudio??S().previewVideoAudio)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`autoplay_video_previews`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),w.jsx(H,{$on:p?.previewVideoAutoplay??S().previewVideoAutoplay,disabled:!p,onClick:()=>void $({previewVideoAutoplay:!(p?.previewVideoAutoplay??S().previewVideoAutoplay)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`autoplay_audio_previews`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),w.jsx(H,{$on:p?.previewAudioAutoplay??S().previewAudioAutoplay,disabled:!p,onClick:()=>void $({previewAudioAutoplay:!(p?.previewAudioAutoplay??S().previewAudioAutoplay)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`preview_panel_under_the_list`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),w.jsx(H,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:w.jsx(U,{})})]}),w.jsx(P,{children:w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`columns`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),w.jsx(P,{children:w.jsxs(nh,{children:[lr.map(e=>w.jsxs(rh,{children:[w.jsx(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void ey(e.id),type:`checkbox`}),w.jsx(`span`,{children:u(e.label)})]},e.id)),w.jsxs(rh,{children:[w.jsx(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void ey(`linkTarget`),type:`checkbox`}),w.jsx(`span`,{children:u(`link_target_after_the_name`)})]})]})}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`extract_nested_archives`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),w.jsx(H,{$on:p?.extractNestedArchives??S().extractNestedArchives,disabled:!p,onClick:()=>void $({extractNestedArchives:!(p?.extractNestedArchives??S().extractNestedArchives)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`delete_nested_archives`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),w.jsx(H,{$on:p?.deleteNestedArchives??S().deleteNestedArchives,disabled:!p||!(p?.extractNestedArchives??S().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(p?.deleteNestedArchives??S().deleteNestedArchives)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`free_the_archive_s_space_while_extracting`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),w.jsx(H,{$on:p?.extractInPlace??S().extractInPlace,disabled:!p,onClick:()=>void $({extractInPlace:!(p?.extractInPlace??S().extractInPlace)}),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(fh,{children:[u(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,w.jsx(y,{}),` `,u(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),w.jsxs(j,{ref:Q(`archive-passwords`),children:[w.jsx(A,{note:`archive_password_manager_note`,title:`archive_password_manager`,onReset:()=>q({id:`archive-passwords`,label:`archive_password_manager`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:u(`auto_decrypt_saved_archives`)}),w.jsx(y,{})]}),w.jsx(z,{children:u(`auto_decrypt_saved_archives_note`)})]}),w.jsx(H,{$on:p?.archivePasswordAutoDecrypt??S().archivePasswordAutoDecrypt,disabled:!p,onClick:()=>void $({archivePasswordAutoDecrypt:!(p?.archivePasswordAutoDecrypt??S().archivePasswordAutoDecrypt)}),title:u(`auto_decrypt_saved_archives`),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(ff,{children:[w.jsxs(pf,{children:[w.jsx(mf,{children:u(`saved_archive_passwords`)}),w.jsx(hf,{children:u(`saved_archive_passwords_note`)})]}),(c_?.passwords??[]).length===0?w.jsx(gf,{children:u(`saved_archive_passwords_empty`)}):(c_?.passwords??[]).map(e=>{let n=(c_?.archives??[]).filter(t=>t.password===e.password).length;return w.jsxs(_f,{children:[w.jsxs(ep,{children:[w.jsx(tp,{title:e.password,children:e.password}),w.jsx(np,{children:pe(u,n,`used_by_1_archive`,`used_by_count_archives`)})]}),w.jsx(rp,{"aria-label":u(`remove_saved_password`),disabled:i_,onClick:()=>void sy(()=>da(e.password)),title:u(`remove_saved_password`),type:`button`,children:w.jsx(t,{size:12})})]},e.password)})]}),w.jsxs(ff,{children:[w.jsxs(pf,{children:[w.jsx(mf,{children:u(`saved_archive_auto_decrypt`)}),w.jsx(hf,{children:u(`saved_archive_auto_decrypt_note`)})]}),(c_?.archives??[]).length===0?w.jsx(gf,{children:u(`saved_archive_auto_decrypt_empty`)}):(c_?.archives??[]).map(e=>w.jsxs(_f,{children:[w.jsxs(ep,{children:[w.jsx(tp,{title:e.path,children:e.path}),w.jsx(np,{children:e.autoDecrypt?u(`auto_decrypt`):u(`manual_password`)})]}),w.jsxs(I,{children:[w.jsx(H,{$on:e.autoDecrypt,disabled:i_,onClick:()=>void sy(()=>go(e.path,!e.autoDecrypt)),title:u(`auto_decrypt`),type:`button`,children:w.jsx(U,{})}),w.jsx(rp,{"aria-label":u(`forget_saved_archive`),disabled:i_,onClick:()=>void sy(()=>di(e.path)),title:u(`forget_saved_archive`),type:`button`,children:w.jsx(t,{size:12})})]})]},e.path))]}),o_&&w.jsx(ip,{children:w.jsx(B,{children:o_})})]})]}),w.jsxs(j,{ref:Q(`context-menu`),children:[w.jsx(A,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>q({id:`context-menu`,label:`context_menu`})}),w.jsxs(M,{children:[ci.map(e=>{let t=l1.filter(t=>t.scope===e.id);return t.length===0?null:w.jsx(P,{children:w.jsxs(ph,{children:[w.jsx(mh,{children:u(e.label)}),w.jsx(nh,{children:t.map(e=>w.jsxs(rh,{children:[w.jsx(`input`,{checked:!c1.has(e.id),disabled:!p,onChange:()=>void ty(e.id),type:`checkbox`}),w.jsx(`span`,{children:u(pr(e,Z))})]},e.id))})]})},e.id)}),w.jsx(P,{children:w.jsxs(ph,{children:[w.jsx(mh,{children:u(`preview`)}),w.jsx(hh,{children:u1.map(e=>w.jsxs(gh,{children:[w.jsx(_h,{children:e.icon}),w.jsx(eg,{children:u(pr(e,Z))}),e.submenu&&w.jsx(ge,{size:12})]},e.id))})]})})]})]}),w.jsxs(j,{ref:Q(`shortcuts`),children:[w.jsx(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>q({id:`shortcuts`,label:`shortcuts`})}),w.jsxs(M,{children:[mc.map(({id:e,label:t,note:n})=>{let r=uy(e),i=E?.action===e,a=fy(e);return w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(t)}),w.jsx(z,{children:u(n)}),a.length>0&&w.jsx(uh,{children:u(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),w.jsx(I,{children:w.jsxs(ih,{children:[r.map((t,n)=>w.jsxs(ah,{$conflict:(dy.get(t)?.length??0)>1,$listening:i&&E.index===n,children:[w.jsx(oh,{onClick:()=>ps({action:e,index:n}),title:u(`click_to_record_this_shortcut_again`),type:`button`,children:i&&E.index===n?ms.length>0?`${ti(ms)} + …`:u(`press_a_key`):ti(t)}),w.jsx(sh,{onClick:()=>my(e,n),title:u(`remove`),type:`button`,children:w.jsx(g,{size:9})})]},t+`-`+n)),r.length===0&&w.jsx(ch,{children:u(`none`)}),w.jsx(lh,{$listening:i&&E.index<0,onClick:()=>ps({action:e,index:-1}),title:u(`add`),type:`button`,children:i&&E.index<0?ms.length>0?`${ti(ms)} + …`:u(`press_a_key`):w.jsx(x,{size:11})})]})})]},e)}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`reset`)}),w.jsx(z,{children:u(`back_to_the_default_combination_for_every_action`)})]}),w.jsx(I,{children:w.jsxs(G,{onClick:()=>void $({shortcuts:na(_i()),globalHotkey:null}),type:`button`,children:[w.jsx(h,{size:13}),u(`reset`)]})})]})]})]}),w.jsxs(j,{ref:Q(`memory`),children:[w.jsx(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),w.jsxs(M,{children:[w.jsxs(_d,{children:[w.jsxs(ef,{children:[w.jsx(L,{children:u(`process_memory`)}),w.jsx(V,{children:_?`${ue(_.private)} · ${id(_.private,_.available)}`:`—`})]}),w.jsx(on,{duration:220,floor:2,height:6,radius:3,ratio:_?_.private/Math.max(_.available,1):0,tone:ee(_?_.private/Math.max(_.available,1):0)}),w.jsx(z,{children:_?u(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:ue(_.available),resident:ue(_.workingSet)}):u(`reading_the_current_usage`)})]}),w.jsxs(_d,{children:[w.jsxs(ef,{children:[w.jsx(L,{children:u(`managed_heap`)}),w.jsx(V,{children:_?`${ue(_.managed)} · ${id(_.managed,_.private)}`:`—`})]}),w.jsx(on,{duration:220,floor:2,height:6,radius:3,ratio:_?_.managed/Math.max(_.private,1):0,tone:`var(--accent-secondary)`}),w.jsx(z,{children:u(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),w.jsxs(_d,{children:[w.jsxs(ef,{children:[w.jsx(L,{children:u(`native_and_runtime`)}),w.jsx(V,{children:_?`${ue(Math.max(0,_.private-_.managed))} · ${id(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),w.jsx(on,{duration:220,floor:2,height:6,radius:3,ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,tone:`var(--accent-primary)`}),w.jsx(z,{children:u(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`free_memory`)}),w.jsx(z,{children:u(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),w.jsx(I,{children:w.jsxs(G,{onClick:()=>void fa().then(dt),type:`button`,children:[w.jsx(i,{size:13}),u(`trim_now`)]})})]}),Z&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`release_webview_memory`)}),w.jsx(z,{children:u(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),w.jsx(I,{children:w.jsxs(G,{disabled:ht,onClick:()=>{_t(!0),ro().finally(()=>_t(!1))},type:`button`,children:[w.jsx(i,{size:13}),u(`release_now`)]})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`reduce_usage_in_background`)}),w.jsx(z,{children:u(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),w.jsx(I,{children:w.jsx(H,{$on:p?.reduceUsageInBackground??S().reduceUsageInBackground,disabled:!p,onClick:()=>void $({reduceUsageInBackground:!(p?.reduceUsageInBackground??S().reduceUsageInBackground)}),type:`button`,children:w.jsx(U,{})})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`automatic_trim`)}),w.jsx(z,{children:u(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),w.jsx(I,{children:w.jsx(H,{$on:p?.memoryAutoTrim??S().memoryAutoTrim,disabled:!p,onClick:()=>void $({memoryAutoTrim:!(p?.memoryAutoTrim??S().memoryAutoTrim)}),type:`button`,children:w.jsx(U,{})})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`heap_threshold_mb`)}),w.jsx(z,{children:u(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),w.jsx(I,{children:w.jsx(uf,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:p?.memoryTrimThresholdMb??S().memoryTrimThresholdMb})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`check_every_seconds`)}),w.jsx(z,{children:u(`seconds_between_background_memory_checks`)})]}),w.jsx(I,{children:w.jsx(uf,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:p?.memoryTrimIntervalSeconds??S().memoryTrimIntervalSeconds})})]}),g_&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`trim_when_hidden_to_the_tray`)}),w.jsx(z,{children:u(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),w.jsx(I,{children:w.jsx(H,{$on:p?.memoryTrimOnTray??S().memoryTrimOnTray,disabled:!p,onClick:()=>void $({memoryTrimOnTray:!(p?.memoryTrimOnTray??S().memoryTrimOnTray)}),type:`button`,children:w.jsx(U,{})})})]})]})]}),w.jsxs(j,{ref:Q(`overview`),children:[w.jsx(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>q({id:`overview`,label:`overview`})}),w.jsx(M,{children:w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`recent_items`)}),w.jsx(z,{children:u(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),w.jsx(I,{children:w.jsx(up,{max:50,min:0,onChange:e=>void hy(Number(e.target.value)),type:`number`,value:p?.recentLimit??S().recentLimit})})]})})]}),w.jsxs(j,{ref:Q(`gallery`),children:[w.jsx(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>q({id:`gallery`,label:`gallery`})}),w.jsxs(M,{children:[(p?.galleryRoots??[]).map(e=>w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:dr(e)}),w.jsx(z,{children:e})]}),w.jsx(I,{children:w.jsx(dh,{onClick:()=>void s2((p?.galleryRoots??[]).filter(t=>t!==e)),title:u(`stop_scanning_this_folder`),type:`button`,children:w.jsx(g,{size:12})})})]},e)),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`scan_folders`)}),w.jsx(z,{children:(p?.galleryRoots??[]).length===0?u(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):u(`only_these_folders_are_scanned_three_levels_deep`)})]}),w.jsx(I,{children:w.jsxs(G,{onClick:()=>void c2(),type:`button`,children:[w.jsx(ir,{size:13}),u(`choose_folder`)]})})]})]})]}),w.jsxs(j,{ref:Q(`icons`),children:[w.jsx(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>q({id:`icons`,label:`icons`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`use_system_file_icons`)}),w.jsx(z,{children:u(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),w.jsx(H,{$on:p?.systemIcons??S().systemIcons,disabled:!p,onClick:()=>void $({systemIcons:!p?.systemIcons}),type:`button`,children:w.jsx(U,{})})]}),Z&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`use_custom_folder_icons`)}),w.jsx(z,{children:u(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),w.jsx(H,{$on:p?.customFolderIcons??S().customFolderIcons,disabled:!p,onClick:()=>void $({customFolderIcons:!p?.customFolderIcons}),type:`button`,children:w.jsx(U,{})})]})]})]}),w.jsxs(j,{ref:Q(`extension-icons`),children:[w.jsx(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>q({id:`extension-icons`,label:`icons_by_extension`})}),w.jsxs(M,{children:[Object.entries(p?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:e}),w.jsx(z,{children:function(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}(u,t)})]}),w.jsxs(I,{children:[w.jsx(ll,{source:t}),w.jsx(dh,{onClick:()=>void cy(e,null),title:u(`remove_this_rule`),type:`button`,children:w.jsx(g,{size:12})})]})]},e)),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`add_a_rule`)}),w.jsx(z,{children:u(`extension_and_the_icon_to_draw_for_it`)})]}),w.jsxs(I,{children:[w.jsx(up,{onChange:e=>_e(e.target.value),placeholder:`.psd`,spellCheck:!1,value:he}),w.jsxs(mp,{children:[w.jsx(dh,{onClick:()=>st(e=>!e),title:u(`choose_the_icon`),type:`button`,children:w.jsx(ll,{source:tt})}),ot&&w.jsx(mr,{allowDefault:!1,onClose:()=>st(!1),onPick:e=>{rt(e??`file`),st(!1)},value:tt})]}),w.jsx(dh,{onClick:()=>void l2(),title:u(`add_the_rule`),type:`button`,children:w.jsx(x,{size:13})})]})]})]})]}),w.jsxs(j,{ref:Q(`folder-index`),children:[w.jsx(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>q({id:`folder-index`,label:`folder_index`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),w.jsx(z,{children:u(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),w.jsx(H,{$on:p?.writeDirectoryIndex??S().writeDirectoryIndex,disabled:!p,onClick:()=>void $({writeDirectoryIndex:!p?.writeDirectoryIndex}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`folder_size_lifetime`)}),w.jsx(z,{children:u(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),w.jsx(I,{children:w.jsx(up,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:p?.directoryIndexSizeDays??S().directoryIndexSizeDays})})]}),w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:u(`directory_index_blacklist`)}),w.jsx(z,{children:u(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),w.jsx(um,{children:(p?.directoryIndexBlacklist??[]).map(e=>w.jsxs(dm,{children:[w.jsx(fm,{"aria-label":u(`directory_index_blacklist_rule`),onBlur:g0,onChange:t=>hl({from:e,value:t.target.value}),onFocus:()=>hl({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),g0()):e.key===`Escape`&&hl(null)},spellCheck:!1,value:(fl?.from===e?fl.value:e)??``}),w.jsx(un,{onClick:()=>tv(e),title:u(`remove`),type:`button`,children:w.jsx(g,{size:10})})]},e))}),w.jsxs(mm,{children:[w.jsx(hm,{"aria-label":u(`directory_index_blacklist_rule`),onChange:e=>rf(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_0())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:nf}),w.jsxs(b,{onClick:_0,type:`button`,children:[w.jsx(x,{size:13}),u(`add_the_rule`)]})]}),w.jsxs(pm,{children:[w.jsxs(b,{onClick:nv,type:`button`,children:[w.jsx(h,{size:13}),u(`restore_defaults`)]}),w.jsxs(b,{onClick:()=>void ev(),type:`button`,children:[w.jsx(ir,{size:13}),u(`add_folder_2`)]})]})]})]}),!(p?.writeDirectoryIndex??S().writeDirectoryIndex)&&w.jsx(ar,{lineHeight:1.6,padding:`9px 11px`,size:11,children:function(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}(u,e?.platform)})]}),w.jsxs(j,{ref:Q(`files`),children:[w.jsx(A,{note:`what_the_listings_include`,title:`files`}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`show_hidden_files`)}),w.jsxs(z,{children:[u(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),d?.overridden&&w.jsx(ap,{disabled:se,onClick:()=>void ry(null),type:`button`,children:u(`follow_system`)})]})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:d?.showHidden??!1,children:d?.overridden?cl(u,d.showHidden):u(`follow_system`)}),w.jsx(H,{$on:d?.showHidden??!1,disabled:!d||se,onClick:()=>void ry(!(d?.showHidden??!1)),title:u(`show_hidden_files`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:u(`treat_dotfiles_as_hidden`)}),w.jsx(z,{children:u(`hide_files_and_folders_whose_names_start_with_a_dot`)})]}),w.jsx(I,{children:w.jsx(H,{$on:p?.hideDotfiles??S().hideDotfiles,disabled:!p,onClick:()=>void $({hideDotfiles:!(p?.hideDotfiles??S().hideDotfiles)}),title:u(`treat_dotfiles_as_hidden`),type:`button`,children:w.jsx(U,{})})})]}),Z&&w.jsxs(P,{children:[w.jsx(L,{children:u(`protected_operating_system_files`)}),w.jsx(V,{children:cl(u,d?.showSystem)})]})]}),Z&&w.jsx(fh,{children:u(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),w.jsxs(gu,{onClick:()=>ec(!0),type:`button`,children:[w.jsx(a,{size:13}),u(`open_source_attribution`)]})]}),w.jsxs(_u,{"aria-label":u(`settings_sections`),onWheel:e0,ref:i1,children:[w.jsx(ed,{children:u(`sections`)}),w.jsx(td,{children:k.map(({id:e,label:t})=>w.jsxs(nd,{$active:ig===e,"data-section":e,onClick:()=>g1(e),type:`button`,children:[w.jsx(_l,{children:il[t]}),w.jsx(`span`,{children:u(t)})]},e))}),w.jsx(rd,{children:u(`changes_are_saved_as_you_make_them`)})]}),_s&&w.jsx(C.Suspense,{fallback:null,children:w.jsx(uc,{onClose:()=>ec(!1)})}),ng&&w.jsx(gr,{confirmLabel:u(`restore_defaults`),message:u(`restore_section_to_its_defaults`,{section:u(ng.label)}),onCancel:()=>q(null),onConfirm:()=>{let e=ng;q(null),t0(e.id)},open:!0,title:u(`restore_defaults`)}),K&&is.createPortal(w.jsx(od,{children:w.jsxs(sd,{"aria-modal":`true`,role:`dialog`,children:[w.jsxs(cd,{children:[w.jsx(`h2`,{children:u(`software_update`)}),w.jsx(`p`,{children:W?.latest?u(`version_version`,{version:W.latest}):u(`preparing_the_update`)})]}),w.jsx(ld,{children:u(`changelog`)}),K.changelog?w.jsx(ud,{onClick:fd,children:w.jsx(ut,{source:K.changelog})}):w.jsx(dd,{children:K.phase===`changelog`?u(`loading_the_changelog`):u(`the_changelog_could_not_be_loaded`)}),w.jsxs(pd,{children:[w.jsx(`span`,{children:ad(K,u)}),w.jsx(`span`,{children:(l=K).total>0?`${ue(l.downloaded)} / ${ue(l.total)}`:l.downloaded>0?ue(l.downloaded):``})]}),w.jsx(md,{children:w.jsx(hd,{$percent:Math.max(0,Math.min(100,K.percent))})}),K.error&&w.jsx(B,{children:K.error}),w.jsxs(gd,{children:[(K.phase===`changelog`||K.phase===`downloading`)&&w.jsxs(G,{onClick:()=>void uv(),type:`button`,children:[w.jsx(g,{size:13}),u(`cancel`)]}),K.phase===`ready`&&w.jsxs(G,{onClick:()=>void dv(),type:`button`,children:[w.jsx(oe,{size:13}),u(`install_update`)]}),K.phase===`installing`&&w.jsxs(G,{disabled:!0,type:`button`,children:[w.jsx(h,{size:13}),u(`installing`)]}),(K.phase===`ready`||K.phase===`error`||K.phase===`cancelled`||K.phase===`installing`)&&w.jsxs(G,{onClick:()=>tg(null),type:`button`,children:[w.jsx(g,{size:13}),u(`close`)]})]})]})}),document.body)]}):null}function sl({approvalMinutes:e,denialSeconds:n}){let r=ur(),[i,a]=C.useState([]),[o,s]=C.useState(!1),[c,l]=C.useState(()=>Date.now());C.useEffect(()=>{let e=window.setInterval(()=>{document.hidden||l(Date.now())},1e3);return()=>window.clearInterval(e)},[]),C.useEffect(()=>{let e=()=>void ca().then(a,()=>a([]));if(e(),p.available)return p.on(t=>{t.type===`share.devices.changed`&&e()})},[]),C.useEffect(()=>{i.some(e=>e.expiresAt>0&&e.expiresAt<=c)&&ca().then(a,()=>void 0)},[c,i]);let ee=e=>{let t=Math.max(0,Math.ceil((e-c)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{s(!0);try{a(await ua(e,t,n))}finally{s(!1)}},te=async()=>{if(window.confirm(r(`share_access_clear_devices_confirm`))){s(!0);try{a(await eo())}finally{s(!1)}}},ne=async e=>{s(!0);try{a(await io(e))}finally{s(!1)}},d=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_allowed`)} · ${r(`share_access_expired`)}`:r(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_denied`)} · ${r(`share_access_expired`)}`:r(`share_access_denied`),f=i.filter(e=>e.state===`allowed`||e.state===`denied`),re=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return w.jsxs(tf,{children:[f.length>0&&w.jsxs(rf,{children:[w.jsxs(lf,{children:[r(`devices`),` · `,f.length]}),w.jsx(sf,{disabled:o,onClick:()=>void te(),title:r(`share_access_clear_devices`),type:`button`,children:w.jsx(t,{size:13})})]}),f.length===0&&w.jsx(nf,{children:r(`share_access_no_devices`)}),f.map(i=>w.jsxs(af,{children:[w.jsxs(cf,{children:[w.jsx(N,{children:i.name||i.address||i.id}),w.jsxs(lf,{children:[i.address,i.address?` · `:``,r(`share_access_last_seen`),`: `,new Date(i.lastSeen).toLocaleString()]}),w.jsxs(lf,{title:re(i),children:[d(i),` · `,i.expiresAt===0?r(`share_access_forever`):r(`share_access_expires_in`,{time:ee(i.expiresAt)})]})]}),w.jsxs(of,{children:[w.jsx(et,{disabled:o,onChange:e=>{let[t,n]=e.split(`:`);u(i.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:r(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:r(`share_access_allow_forever`)},{value:`denied:timed`,label:r(`share_access_denied_for_seconds`,{seconds:n})},{value:`denied:forever`,label:r(`share_access_block_forever`)}],value:i.state===`allowed`?i.expiresAt===0?`allowed:forever`:`allowed:timed`:i.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),w.jsx(sf,{disabled:o,onClick:()=>void ne(i.id),title:r(`remove`),type:`button`,children:w.jsx(t,{size:13})})]})]},i.id))]})}function cl(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function ll({source:e}){let t=ta(e.startsWith(`file:`)?e.slice(5):null);return w.jsx(K,{children:t?w.jsx(`img`,{alt:``,height:16,src:t,width:16}):w.jsx(pi,{name:e,size:16})})}function ul({path:e,active:t,onSelect:n,onRemove:r}){let i=ur(),a=re(e),o=ea(a?null:e),s=a?e:o,c=l(e.split(/[?#]/)[0]);return w.jsxs(am,{children:[w.jsxs(im,{$active:t,onClick:n,title:e,type:`button`,children:[s&&(c?w.jsx(`video`,{muted:!0,preload:`metadata`,src:`${s}#t=0.5`}):w.jsx(`img`,{alt:``,src:s})),c&&w.jsx(sm,{children:w.jsx(er,{size:11})})]}),w.jsx(om,{onClick:r,title:i(`remove`),type:`button`,children:w.jsx(g,{size:9})})]})}function dl({value:e,options:t,onChange:n,disabled:r}){let i=ur(),[a,o]=C.useState(null),s=C.useRef(null);return C.useEffect(()=>{if(!a)return;let e=()=>o(null),t=t=>{let n=t.target;n instanceof Node&&s.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[a]),w.jsxs(w.Fragment,{children:[w.jsxs(W,{"aria-expanded":a!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(a){o(null);return}let e=s.current?.getBoundingClientRect();e&&o({left:e.left,top:e.bottom+4,width:e.width})},ref:s,type:`button`,children:[w.jsx(`span`,{children:fl(i,e)}),w.jsx(dp,{children:w.jsx(ge,{size:11})})]}),a&&is.createPortal(w.jsx(fp,{"data-language-menu":`true`,role:`listbox`,style:{left:a.left,minWidth:a.width,top:a.top},children:t.map(t=>w.jsxs(pp,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),o(null)},role:`option`,type:`button`,children:[w.jsx(`span`,{children:fl(i,t)}),t===e&&w.jsx(fe,{size:11})]},t))}),document.body)]})}function fl(e,t){return t===tl?e(`system_default`):nl[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let i=ur();return w.jsxs(hl,{children:[w.jsxs(`h2`,{children:[w.jsx(_l,{children:il[e]}),i(e),n&&w.jsx(y,{})]}),t&&w.jsx(`p`,{children:i(t)}),r&&w.jsx(gl,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:w.jsx(h,{size:12})})]})}var pl=v.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,ml=v.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,j=v.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,hl=v.header`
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
`,gl=v.button`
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
`,_l=v.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,M=v.div`
    display: flex;
    flex-direction: column;
    ${or}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,eu=v.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,tu=v.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,nu=v.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,ru=v.button`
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
`,iu=v.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,au=v.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,ou=v.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,su=v.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,cu=v.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,lu=v.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,uu=v.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,du=v.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,fu=v(un)`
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
`,pu=v.button`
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
`,mu=v.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,hu=v(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,gu=v.button`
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
`,_u=v.nav`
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
`,ed=v.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${ht}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,td=v.div`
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
`,nd=v.button`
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

    ${({$active:e})=>e&&r`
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
`,rd=v.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function id(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function ad(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}var od=v.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,sd=v.div`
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
`,cd=v.div`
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
`,ld=v.span`
    margin-top: 4px;
    ${ht}
`,ud=v.div`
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
`,dd=v.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function fd(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),mt(t.href))}var pd=v.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,md=v.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,hd=v.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,gd=v.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,_d=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,ef=v.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,tf=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,nf=v.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,rf=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,af=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,of=v.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,sf=v(un)`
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
`,cf=v.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,N=v.span`
    color: var(--text-primary);
    font-size: 12px;
`,lf=v.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,uf=v(e)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,df=v(e)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,ff=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,pf=v.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,mf=v.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,hf=v.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,gf=v.span`
    padding: 4px 0;
    color: var(--text-muted);
    font-size: 10.5px;
`,_f=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ep=v.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 2px;
    min-width: 0;
`,tp=v.span`
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
    overflow-wrap: anywhere;
`,np=v.span`
    color: var(--text-muted);
    font-size: 10px;
`,rp=v(un)`
    width: 26px;
    height: 26px;
    border: 1px solid rgba(248, 113, 113, 0.35);
    color: #fca5a5;

    &:hover:not(:disabled) {
        color: #fecaca;
    }

    &:disabled {
        opacity: 0.45;
        cursor: default;
    }
`,ip=v.div`
    padding: 8px 16px;
    border-top: 1px solid var(--border-color);
`,P=v.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,F=v.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,I=v.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,L=v.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,R=v.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,z=v.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,B=v.span`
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
`,V=v.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ap=v.button`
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
`,op=v(e)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,sp=v(b)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,cp=v.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,lp=v.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,H=v.button`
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
`,U=v.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,up=v(e)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,W=v.button`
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
`,dp=v.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,fp=v.div`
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
`,pp=v.button`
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
`,mp=v.span`
    position: relative;
    display: inline-flex;
`,hp=v.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,gp=v.button`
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
`,_p=v(dt)`
    width: 150px;
`,em=v.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,tm=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,nm=v.span`
    ${ht}
    letter-spacing: 0.1em;
`,rm=v.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,im=v.button`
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
`,am=v.div`
    position: relative;
    width: 102px;
    height: 58px;
`,om=v.button`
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
`,sm=v.span`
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
`,cm=v.button`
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
`,lm=v.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,um=v.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,dm=v.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,fm=v.input`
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
`,pm=v.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,mm=v.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,hm=v(tt)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,gm=v.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,_m=v.button`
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
`,eh=v(e)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,th=v.div`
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
`,nh=v.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,rh=v.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,ih=v.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,ah=v.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,oh=v.button`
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
`,sh=v.button`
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
`,ch=v.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,lh=v.button`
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
`,uh=v.span`
    font-size: 10px;
    color: #fbbf24;
`,G=v(b)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,dh=v.button`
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
`,K=v.span`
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
`,fh=v.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,ph=v.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,mh=v.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,hh=v.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${st}
`,gh=v.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,_h=v.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,eg=v.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{ol as SettingsView};