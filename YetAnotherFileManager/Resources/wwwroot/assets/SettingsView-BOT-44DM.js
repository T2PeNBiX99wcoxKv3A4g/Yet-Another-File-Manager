const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-B3xt2kQz.js","assets/scrollbars-D52j5MTj.js","assets/scrollbars-CVtdg9be.css"])))=>i.map(i=>d[i]);
import{$ as e,An as t,Bn as n,Cr as r,Ct as i,Dn as a,Ei as o,En as s,Er as c,Fn as l,Gn as u,Gr as ee,Gt as te,Hn as ne,Ii as d,Jn as f,Jt as re,Kn as ie,Li as ae,Lr as oe,Mr as se,Ni as p,Nn as m,On as h,Ot as ce,Pi as le,Pn as ue,Rt as de,St as fe,Ti as pe,Un as g,Y as me,Yr as he,Yt as ge,Z as _e,_ as et,_i as tt,_n as nt,a as rt,ar as it,bi as at,bt as ot,cr as st,di as ct,dn as lt,dr as ut,dt,er as _,et as ft,fi as pt,ft as v,gi as mt,hi as ht,hn as gt,ht as _t,ii as en,ki as y,kn as tn,kr as nn,mi as rn,mn as an,o as on,oi as sn,pi as cn,pn as ln,qr as un,qt as dn,r as b,rn as fn,rr as pn,sn as mn,sr as hn,tn as x,tt as gn,u as _n,ur as er,vi as tr,vr as nr,wi as rr,wn as ir,wt as ar,x as or,yi as sr,yt as cr,zi as lr,zn as ur,zr as dr}from"./scrollbars-D52j5MTj.js";import{An as S,B as fr,Bt as pr,Ct as mr,Dt as hr,Et as gr,Fn as _r,Ft as ei,Gt as ti,Ht as ni,In as ri,Kn as ii,Kt as ai,Ln as oi,Mn as si,Mt as ci,Nn as li,On as ui,Pn as di,Qn as fi,Qt as pi,Rn as mi,St as hi,Tt as gi,Un as _i,Ut as ea,Vt as ta,Wt as na,Xn as ra,Yn as ia,Zn as aa,_t as oa,an as sa,at as ca,c as la,cn as ua,ct as da,dt as fa,en as pa,ft as ma,gn as ha,gt as ga,ht as _a,in as eo,it as to,jn as no,jt as ro,ln as io,lt as ao,nn as oo,o as so,on as co,ot as lo,pn as uo,pt as fo,qn as po,rn as mo,sn as ho,st as go,t as _o,tn as es,ut as ts,zn as ns}from"./main-DdNz3Q6G.js";import{t as rs}from"./textSearch-BIEn5f6f.js";var C=lr(ae(),1),is=d();async function as(){return y.available?(await y.request(`app.tags`)).tags:[]}async function os(e){return!y.available||!e?!1:(await y.request(`app.tags.delete`,{name:e})).ok}async function ss(e,t){return!y.available||!e?[]:(await y.request(`app.tags.create`,{name:e,color:t})).tags}async function cs(e,t){return!y.available||!e?!1:(await y.request(`app.tags.color`,{name:e,color:t})).ok}async function ls(e,t){return!y.available||!e||!t?!1:(await y.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var w=o(),T=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],us=5256e3,ds=1;function fs({minutes:e,disabled:t,onChange:n}){let r=pe(),[i,a]=C.useState(()=>E(e)),[o,s]=C.useState(()=>ps(e,E(e))),[c,l]=C.useState(!1);C.useEffect(()=>{if(c)return;let t=E(e);a(t),s(ps(e,t))},[e,c]);let u=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(us,Math.max(ds,r*e.minutes)))};return w.jsxs(ms,{children:[w.jsx(hs,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(us/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),u(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),w.jsx(me,{disabled:t,onChange:e=>{let t=T.find(t=>t.id===e)??T[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),u(t,r)},options:T.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function E(e){for(let t=T.length-1;t>=0;t--)if(e%T[t].minutes===0)return T[t];return T[0]}function ps(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var ms=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,hs=p(e)`
    width: 72px;
    font-size: 12px;
`;function gs({value:e,fonts:t,defaultLabel:n,sample:r,disabled:i,onChange:a}){let o=pe(),[s,c]=C.useState(null),[l,u]=C.useState(``),ee=C.useRef(null),te=C.useRef(null),ne=C.useMemo(()=>{let e=l.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,l]);fe(ee,()=>c(null),{enabled:s!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),C.useEffect(()=>{s&&te.current?.focus()},[s]);let d=()=>{if(s){c(null);return}let e=ee.current?.getBoundingClientRect();if(!e)return;u(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;c({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},f=e=>{a(e),c(null)};return w.jsxs(w.Fragment,{children:[w.jsxs(_s,{"aria-expanded":s!==null,"aria-haspopup":`listbox`,disabled:i,onClick:d,ref:ee,type:`button`,children:[w.jsx(ec,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),w.jsx(tc,{children:`▾`})]}),s&&is.createPortal(w.jsxs(nc,{"data-font-menu":`true`,role:`listbox`,style:{left:s.left,maxHeight:s.maxHeight,top:s.top,width:s.width},children:[w.jsxs(rc,{children:[w.jsx(ie,{size:12}),w.jsx(ic,{onChange:e=>u(e.target.value),placeholder:o(`filter_fonts`),ref:te,value:l})]}),w.jsxs(D,{children:[w.jsxs(ac,{$active:!e,"aria-selected":!e,onClick:()=>f(null),role:`option`,type:`button`,children:[w.jsxs(O,{children:[n,` `,w.jsx(cc,{children:o(`default_2`)})]}),!e&&w.jsx(dn,{size:11})]}),ne.map(t=>w.jsxs(ac,{$active:e===t,"aria-selected":e===t,onClick:()=>f(t),role:`option`,type:`button`,children:[w.jsxs(oc,{children:[w.jsx(O,{children:t}),w.jsx(sc,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&w.jsx(dn,{size:11})]},t)),ne.length===0&&w.jsx(lc,{children:o(`no_matching_font`)})]})]}),document.body)]})}var _s=p.button`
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
`,ec=p.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,tc=p.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,nc=p.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ce}
`,rc=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,ic=p.input`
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
`,D=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,ac=p.button`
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
`,oc=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,O=p.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sc=p.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,cc=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,lc=p.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,uc=C.lazy(()=>hi(()=>import(`./AttributionDialog-B3xt2kQz.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2]))),dc=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),fc=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],pc=`globalHotkey`,mc=[...fc,{id:pc,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],hc=`en`,gc=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],_c=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],el=new Date(2026,10,5,16,8).getTime(),tl=`system`,nl={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},k=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`archive-passwords`,label:`archive_password_manager`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],rl=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),il={application:w.jsx(nt,{size:13}),share_access:w.jsx(f,{size:13}),startup:w.jsx(ne,{size:13}),fonts:w.jsx(gt,{size:13}),time_format:w.jsx(ge,{size:13}),updates:w.jsx(u,{size:13}),colors:w.jsx(l,{size:13}),background:w.jsx(n,{size:13}),safety:w.jsx(tn,{size:13}),tags:w.jsx(_,{size:13}),files_view:w.jsx(h,{size:13}),archive_password_manager:w.jsx(tn,{size:13}),context_menu:w.jsx(t,{size:13}),shortcuts:w.jsx(s,{size:13}),memory:w.jsx(fn,{size:13}),overview:w.jsx(m,{size:13}),gallery:w.jsx(te,{size:13}),icons:w.jsx(ir,{size:13}),icons_by_extension:w.jsx(ln,{size:13}),folder_index:w.jsx(ue,{size:13}),files:w.jsx(lt,{size:13})},al={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"archive-passwords":[`archivePasswordAutoDecrypt`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function ol({appInfo:e,focusSection:t,onSettingsChanged:n,find:i,onSearchMatches:o}){var s;let l=pe(),[te,d]=C.useState([]),[f,ie]=C.useState(null),[ae,p]=C.useState(!1),[m,h]=C.useState(null),ce=sn(ut(m?.themeMode)),[le,fe]=C.useState(``),[ge,_e]=C.useState(`file`),[ot,lt]=C.useState(!1),[_,ft]=C.useState(null),[gt,y]=C.useState(!1),[tn,ln]=C.useState(pi),[fn,ir]=C.useState(!1),[ar,lr]=C.useState(null),[dr,ei]=C.useState(null),[ii,hi]=C.useState(null),[da,fa]=C.useState(!1),[to,ao]=C.useState(null),[po,T]=C.useState(!1),[us,ds]=C.useState(null),[E,ps]=C.useState(null),[ms,hs]=C.useState(``),[_s,ec]=C.useState(!1),[tc,nc]=C.useState([]),[rc,ic]=C.useState(null),[D,ac]=C.useState(!1),[oc,O]=C.useState(null),[sc,cc]=C.useState(``),[lc,fc]=C.useState(_a),[nl,ol]=C.useState(null),[fl,hl]=C.useState(null),[gl,tf]=C.useState(``),[nf,rf]=C.useState(``),[af,of]=C.useState(null),[sf,cf]=C.useState({}),[N,lf]=C.useState(null),[W,dp]=C.useState(null),[fp,pp]=C.useState(!1),[am,om]=C.useState(null),[K,tg]=C.useState(null),[ng,q]=C.useState(null),rg=C.useRef(!1),[ig,ag]=C.useState(k[0].id),[og,sg]=C.useState([]),[cg,lg]=C.useState(null),[ug,dg]=C.useState(``),[fg,pg]=C.useState(!1),[mg,hg]=C.useState(null),[gg,_g]=C.useState(null),[e_,t_]=C.useState(``),[n_,r_]=C.useState(null),[i_,a_]=C.useState(!1),[o_,s_]=C.useState(null),[c_,l_]=C.useState(null),[u_,d_]=C.useState(null),[f_,p_]=C.useState(null),[m_,h_]=C.useState(!1),[g_,__]=C.useState(!1),[e1,t1]=C.useState(``),n1=C.useRef(null),r1=C.useRef({}),i1=C.useRef(null),a1=m!==null,J=C.useRef(null),Y=C.useRef(0),o1=()=>{J.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=m?.defaultView??uo(),s1=m?.themePresets??[],Z=e?.platform===`windows`,c1=new Set(m?.contextMenuHidden??[]),l1=gr(Z),u1=l1.filter(e=>e.scope!==`folder`&&!c1.has(e.id)),d1=Z?dr?dr.registered&&dr.pathMatches:!1:m?.archiveHandler??S().archiveHandler,f1=dr?.registered??m?.archiveHandler??S().archiveHandler,p1=Z?ii?ii.registered&&ii.pathMatches:!1:m?.defaultFileManager??S().defaultFileManager,m1=Z?tn.registered&&tn.pathMatches:m?.linksEnabled??S().linksEnabled;rs(n1,i??null,`section`,o??(()=>void 0),[m]),C.useEffect(()=>{if(!a1)return;let e=n1.current;if(!e)return;let t=()=>{if(!e.isConnected||J.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=k[0].id,a=i;for(let{id:e}of k){let t=r1.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?ag(a):ag(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of k){let t=r1.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[a1]);let Q=e=>t=>{r1.current[e]=t},h1=()=>{if(Y.current!==0)return;let e=()=>{let t=n1.current,n=J.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){J.current=null,Y.current=0;return}let r=n.index>=0?k[n.index]?.id:void 0,i=r?r1.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){J.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0;return}let u=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*u,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),J.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},g1=e=>{let t=n1.current,n=r1.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(o1(),et(t),ag(e)):(et(t),J.current={index:k.findIndex(t=>t.id===e),top:r},ag(e),h1())};C.useEffect(()=>{if(!a1)return;let e=i1.current,t=e?.querySelector(`[data-section="${ig}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[ig,a1]),C.useEffect(()=>{if(!a1)return;let e=n1.current;if(!e)return;let t=()=>{o1(),et(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&i1.current?.contains(t)||o1()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||i1.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||i1.current?.contains(r))||rl.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),o1(),et(e)}},[a1]);let _1=C.useRef(0),e0=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<_1.current)return;_1.current=r+220;let i=J.current?.index??k.findIndex(e=>e.id===ig),a=Math.min(Math.max((i<0?0:i)+t,0),k.length-1);a!==(i<0?0:i)&&g1(k[a].id)};C.useEffect(()=>{a1&&t&&g1(t)},[t,a1]),C.useEffect(()=>{let e=_o();e?d(e):rr().then(e=>d(e.available),()=>d([]))},[]),C.useEffect(()=>{la().then(sg,()=>sg([]))},[]),C.useEffect(()=>{oo().then(d_,()=>d_(null))},[]),C.useEffect(()=>{let e=e=>__(e.available);return mo().then(e,()=>__(!1)),eo(e)},[]),C.useEffect(()=>{cn().then(dp,()=>void 0)},[]),C.useEffect(()=>{ha().then(ie,()=>ie(null)),_r().then(h,()=>h(null)),es().then(ln,()=>ln(pi)),no().then(ei,()=>ei(null)),si().then(hi,()=>hi(null)),as().then(nc,()=>nc([])),ra().then(l_,()=>l_(null))},[]),C.useEffect(()=>{let e=()=>{document.hidden||pa().then(ft,()=>ft(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!m)return;let t={...m,...e},r=Object.keys(e);r.every(e=>t[e]===m[e])||(h(t),r.some(e=>dc.has(e)&&t[e]!==m[e])&&_i(),h(await oi(t)),n())},t0=async e=>{if(!m)return;if(e===`startup`){await o2(`none`),await $({startHidden:!1});return}let t=al[e];if(!t?.length)return;let n=await di(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},n0=e=>e?m?.backgroundLooks[e]??null:null,r0=e=>{let t=n0(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},i0=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},a0=e=>{m&&$({backgroundSource:e,backgroundLooks:i0(m),...r0(e)})},o0=e=>{m&&$({...e,backgroundLooks:i0({...m,...e})})},s0=()=>{if(!m)return;let e={...m.backgroundLooks};m.backgroundSource&&delete e[m.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},c0=async e=>{let t=await ro(e);if(!t||!m)return;let n=m.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:i0(m),...r0(r)})},l0=async()=>{let e=e1.trim();if(!m||!oe(e))return;let t=m.backgroundCustom,n=`url:${e}`;t1(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:i0(m),...r0(n)})},u0=e=>{if(!m)return;let t=m.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:m.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:i0(m),...r0(null)}:{}})},d0=async()=>{if(!m)return;let t=await ci();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;m.protectedPaths.includes(r)||await $({protectedPaths:[...m.protectedPaths,r]})},f0=()=>{let e=gl.trim();m&&e&&!m.protectedPaths.includes(e)&&(tf(``),$({protectedPaths:[...m.protectedPaths,e]}))},p0=()=>{if(!m||!nl)return;let e=nl.value.trim(),t=nl.from;ol(null),e.length!==0&&e!==t&&$({protectedPaths:m.protectedPaths.map(n=>n===t?e:n)})},m0=e=>{m&&$({protectedPaths:m.protectedPaths.filter(t=>t!==e)})},h0=async()=>{let e=await li();e.length>0&&await $({protectedPaths:e})},g0=()=>{if(!m||!fl)return;let e=fl.value.trim(),t=fl.from;hl(null),e&&e!==t&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.map(n=>n===t?e:n)})},_0=()=>{let e=nf.trim();m&&e&&!m.directoryIndexBlacklist.includes(e)&&(rf(``),$({directoryIndexBlacklist:[...m.directoryIndexBlacklist,e]}))},ev=async()=>{if(!m)return;let t=await ci();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;m.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...m.directoryIndexBlacklist,r]})},tv=e=>{m&&$({directoryIndexBlacklist:m.directoryIndexBlacklist.filter(t=>t!==e)})},nv=async()=>{let e=await di();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},rv=()=>{if(!m||af===null)return;let e=af.trim()||S().timeFormatPattern;of(null),e!==m.timeFormatPattern&&$({timeFormatPattern:e})},iv=er(m?.accentColor,hn),av=er(m?.secondaryColor,st),ov=(e,t)=>{m&&(oa(e),oa(t),$({accentColor:e,secondaryColor:t}))},sv=async()=>{pp(!0),om(null);try{dp(await pt())}catch{om(l(`could_not_check_for_updates`))}finally{pp(!1)}},cv=async()=>{if(Z){rg.current=!1,om(null),tg({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await at();e.ok||lv(e.error??``)}catch(e){lv(c(e))}}},lv=e=>tg(t=>t&&{...t,phase:`error`,error:e}),uv=()=>{tg(null),ct().catch(e=>om(c(e)))},dv=async()=>{tg(e=>e&&{...e,phase:`installing`});try{let e=await rn();e.ok||lv(e.error??l(`the_update_failed`))}catch(e){lv(c(e))}};C.useEffect(()=>mt(e=>tg(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),C.useEffect(()=>ht(e=>tg(t=>t&&{...t,changelog:e.text})),[]),C.useEffect(()=>{K?.phase!==`ready`||rg.current||(rg.current=!0,dv())},[K?.phase]);let fv=async()=>{if(!m||!N)return;let e=N.name.trim()||`${N.accent.toUpperCase()} / ${N.secondary.toUpperCase()}`,t=[...m.themePresets,{name:e,accent:N.accent,secondary:N.secondary}];lf(null),await $({themePresets:t})},pv=async e=>{m&&await $({themePresets:m.themePresets.filter((t,n)=>n!==e)})},mv=async()=>{let e=sc.trim();if(e&&!D){ac(!0),O(null);try{nc(await ss(e,lc)),cc(``)}catch{O(l(`could_not_add_the_tag`))}finally{ac(!1)}}},hv=async(e,t)=>{nc(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await cs(e,t)||O(l(`could_not_change_the_tag_s_color`))},gv=async e=>{if(D)return;ac(!0),O(null);let t=await os(e);nc(await as()),t||O(`"${e}" is still used by a folder whose index could not be updated.`),ac(!1)},_v=async()=>{let e=rc;if(!e||D)return;let t=e.value.trim();t.length===0||t===e.name?ic(null):(ac(!0),O(null),await ls(e.name,t)?(nc(await as()),ic(null)):O(`Could not rename "${e.name}".`),ac(!1))},ey=async e=>{let t=new Set(X.columns??uo().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=or.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},ty=async e=>{if(!m)return;let t=m.contextMenuHidden.includes(e)?m.contextMenuHidden.filter(t=>t!==e):[...m.contextMenuHidden,e];await $({contextMenuHidden:t})},ny=async()=>{if(fn)return;let e=!m1;ir(!0),lr(null);try{let t=await ho(e),r=t.registered&&t.pathMatches;ln(t),h(e=>e&&{...e,linksEnabled:r}),n(),r!==e&&lr(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{lr(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{ir(!1)}},ry=async e=>{if(!ae){p(!0);try{ie(await ui(e)),n()}finally{p(!1)}}},iy=async()=>{if(po||!m)return;let e=!p1;T(!0),ds(null);try{let t=await mi(e);hi(t);let r=Z?t.registered&&t.pathMatches:e;h(e=>e&&{...e,defaultFileManager:r}),n(),Z&&r!==e&&ds(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{ds(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{T(!1)}},ay=async()=>{if(!da){fa(!0),ao(null);try{let e=await ri();ei(e);let t=e.registered&&e.pathMatches;h(e=>e&&{...e,archiveHandler:t}),n(),t||ao(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{ao(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{fa(!1)}}},oy=async()=>{if(!da){fa(!0),ao(null);try{let e=await ns();ei(e),h(e=>e&&{...e,archiveHandler:!1}),n(),e.registered&&ao(`The registration is still there. Try turning it off again.`)}catch{ao(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{fa(!1)}}},sy=async e=>{if(!i_){a_(!0),s_(null);try{l_(await e())}catch{s_(l(`could_not_update_saved_archive_passwords`))}finally{a_(!1)}}},cy=async(e,t)=>{if(!m)return;let n={...m.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};C.useEffect(()=>{ca().then(hg,()=>void 0)},[]);let ly=ea(m?.shortcuts),uy=e=>e===pc?na(m?.globalHotkey):ly[e],dy=C.useMemo(()=>{let e=new Map;for(let{id:t}of mc)for(let n of t===pc?na(m?.globalHotkey):ly[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[ly,m?.globalHotkey]),fy=e=>{let t=new Set;for(let n of uy(e))for(let r of dy.get(n)??[]){if(r===e)continue;let n=mc.find(e=>e.id===r);n&&t.add(l(n.label))}return[...t]},py=(e,t)=>{$(e===pc?{globalHotkey:t.length>0?ti(t):null}:{shortcuts:{...m?.shortcuts,[e]:ti(t)}})},my=(e,t)=>{let n=[...uy(e)];n.splice(t,1),py(e,n)};C.useEffect(()=>{if(!E)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...uy(E.action)];E.index>=0?t[E.index]=e:t.includes(e)||t.push(e),ps(null),hs(``),py(E.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){ps(null),hs(``);return}if(e(n.key)){E.action===`openInNewTab`?t(pr(n)):hs(pr(n));return}let r=pr(n);r&&t(r)},r=t=>{e(t.key)&&hs(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[E,m]);let hy=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},gy=(e,t)=>{let n=t??sf[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};cf(t=>({...t,[e]:void 0})),$(i)},_y=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;lg(null),await $({sharePortMode:`custom`,sharePort:n}),await fo(n,`custom`)},e2=async e=>{let t=e===`custom`,n=t?m?.sharePort??S().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await fo(n,t?`custom`:`random`)};C.useEffect(()=>{lo().then(pg,()=>void 0)},[]);let t2=async()=>{ug.length!==0&&(pg(await ma(ug)),dg(``))},n2=async()=>{pg(await ma(null))},r2=async()=>{let e=await ro([`.pfx`,`.p12`]);e&&(_g(e),t_(``),r_(null))},i2=async()=>{if(gg)try{hg(await go(gg,e_.length>0?e_:null)),_g(null),t_(``),r_(null)}catch(e){r_(c(e))}},a2=async()=>{try{hg(await ts()),r_(null)}catch(e){r_(c(e))}},o2=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;h_(!0),p_(null);try{let e=await ua(t);d_(e),p_(e.error),e.error||await $({startupMode:t})}finally{h_(!1)}},s2=async e=>{await $({galleryRoots:e.length>0?e:null})},c2=async()=>{let e=await ci(),t=m?.galleryRoots??[];e&&!t.some(t=>un(t,e))&&await s2([...t,e])},l2=async()=>{let e=le.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await cy(e,ge),fe(``))},u2=async(e,t)=>{let n={...m?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return m?w.jsxs(pl,{children:[w.jsxs(ml,{ref:n1,children:[w.jsxs(j,{ref:Q(`application`),children:[w.jsx(A,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>q({id:`application`,label:`application`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsx(L,{children:l(`version`)}),w.jsx(V,{children:e?`v${e.version}`:`—`})]}),w.jsxs(P,{children:[w.jsx(L,{children:l(`platform`)}),w.jsx(V,{children:e?.platform??`—`})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`language`)}),w.jsx(z,{children:l(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),w.jsx(I,{children:w.jsx(dl,{disabled:!m,onChange:e=>void $({language:e}),options:[tl,...te.length>0?te:[hc]],value:m?.language??hc})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`picker_window_size`)}),w.jsx(z,{children:l(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),w.jsxs(I,{children:[w.jsx(up,{inputMode:`numeric`,onBlur:e=>gy(`width`,e.currentTarget.value),onChange:e=>cf(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:sf.width??String(m?.pickerWindowWidth??S().pickerWindowWidth)}),w.jsx(V,{children:`×`}),w.jsx(up,{inputMode:`numeric`,onBlur:e=>gy(`height`,e.currentTarget.value),onChange:e=>cf(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:sf.height??String(m?.pickerWindowHeight??S().pickerWindowHeight)})]})]}),Z&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`windows_properties`)}),w.jsx(z,{children:l(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),w.jsx(I,{children:w.jsx(H,{$on:m?.systemPropertiesSheet??S().systemPropertiesSheet,disabled:!m,onClick:()=>void $({systemPropertiesSheet:!m?.systemPropertiesSheet}),type:`button`,children:w.jsx(U,{})})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`web_server_port`)}),w.jsx(z,{children:l(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),w.jsx(I,{children:w.jsx(me,{disabled:!m,onChange:e=>void e2(e),options:[{value:`random`,label:l(`random`)},{value:`custom`,label:l(`custom_port`)}],value:m?.sharePortMode??S().sharePortMode,width:160})})]}),m?.sharePortMode===`custom`&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`custom_port`)}),w.jsx(z,{children:l(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),w.jsx(I,{children:w.jsx(up,{inputMode:`numeric`,onBlur:e=>void _y(e.currentTarget.value),onChange:e=>lg(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:cg??(m?.sharePort?String(m.sharePort):``)})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`link_paths`)}),w.jsx(z,{children:l(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),w.jsx(I,{children:w.jsx(me,{disabled:!m,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:l(`relative`)},{value:`absolute`,label:l(`absolute`)}],value:m?.linkPathMode??S().linkPathMode,width:160})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`open_yafm_links`)}),w.jsx(z,{children:l(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),tn.registered&&!tn.pathMatches&&w.jsx(B,{children:l(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:tn.registeredPath??`?`})}),ar&&w.jsx(B,{children:ar})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:m1,children:l(m1?`active`:`off`)}),w.jsx(H,{$on:m1,disabled:fn,onClick:()=>void ny(),title:l(m1?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`use_as_the_default_file_manager`)}),w.jsx(z,{children:l(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),ii?.registered&&!ii.pathMatches&&w.jsx(B,{children:l(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:ii.registeredPath??`?`})}),us&&w.jsx(B,{children:us})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:p1,children:l(p1?`active`:`off`)}),w.jsx(H,{$on:p1,disabled:!m||po,onClick:()=>void iy(),title:l(p1?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`open_archives_with_this_app`)}),w.jsx(z,{children:l(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),w.jsx(z,{children:l(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),dr?.registered&&!dr.pathMatches&&w.jsx(B,{children:l(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:dr.registeredPath??`?`})}),to&&w.jsx(B,{children:to})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:d1,children:l(d1?`active`:`off`)}),w.jsxs(G,{disabled:!m||da||d1,onClick:()=>void ay(),type:`button`,children:[w.jsx(de,{size:13}),l(`register`)]}),e?.platform===`windows`&&w.jsxs(G,{onClick:()=>void sr(`ms-settings:defaultapps`),type:`button`,children:[w.jsx(nt,{size:13}),l(`default_apps`)]}),w.jsxs(sp,{disabled:!m||da||!f1,onClick:()=>void oy(),type:`button`,children:[w.jsx(x,{size:13}),l(`unregister`)]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`reopen_the_tabs_that_were_open`)}),w.jsx(z,{children:l(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),w.jsx(H,{$on:m?.restoreTabs??S().restoreTabs,disabled:!m,onClick:()=>void $({restoreTabs:!m?.restoreTabs}),type:`button`,children:w.jsx(U,{})})]})]})]}),w.jsxs(j,{ref:Q(`share-access`),children:[w.jsx(A,{note:`share_access_note`,title:`share_access`,onReset:()=>q({id:`share-access`,label:`share_access`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`share_access_require_approval`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`share_access_note`)})]}),w.jsx(H,{$on:m?.shareAccessEnabled??S().shareAccessEnabled,disabled:!m,onClick:()=>void $({shareAccessEnabled:!(m?.shareAccessEnabled??S().shareAccessEnabled)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsx(F,{children:w.jsx(L,{children:l(`share_access_approval_minutes`)})}),w.jsx(I,{children:w.jsx(uf,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:m?.shareApprovalMinutes??S().shareApprovalMinutes})})]}),w.jsxs(P,{children:[w.jsx(F,{children:w.jsx(L,{children:l(`share_access_denial_seconds`)})}),w.jsx(I,{children:w.jsx(uf,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:m?.shareDenialSeconds??S().shareDenialSeconds})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(R,{children:w.jsx(L,{children:l(`password`)})}),w.jsx(z,{children:l(`share_access_password_note`)}),fg&&w.jsx(z,{children:l(`share_access_password_is_set`)})]}),w.jsxs(I,{children:[w.jsx(df,{autoComplete:`new-password`,onChange:e=>dg(e.target.value),placeholder:l(`password`),type:`password`,value:ug}),w.jsxs(G,{disabled:ug.length===0,onClick:()=>void t2(),type:`button`,children:[w.jsx(dn,{size:13}),l(`save`)]}),fg&&w.jsxs(sp,{onClick:()=>void n2(),type:`button`,children:[w.jsx(x,{size:13}),l(`clear`)]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`share_access_https`)}),w.jsx(z,{children:l(`share_access_https_note`)})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:m?.shareHttps??S().shareHttps,children:m?.shareHttps?l(`active`):l(`off`)}),w.jsx(H,{$on:m?.shareHttps??S().shareHttps,disabled:!m,onClick:()=>void $({shareHttps:!(m?.shareHttps??S().shareHttps)}),title:m?.shareHttps?l(`share_access_https_off`):l(`share_access_https_on`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`share_access_certificate`)}),w.jsx(z,{children:mg?`${mg.subject} · ${l(`share_access_expires`)}: ${new Date(mg.expiresAt).toLocaleString()}`:l(`share_access_certificate_self_signed`)}),mg&&w.jsx(z,{children:mg.selfSigned?l(`share_access_certificate_self_signed`):l(`share_access_certificate_imported`)}),n_&&w.jsx(B,{children:n_})]}),w.jsxs(I,{children:[w.jsx(v,{onClick:()=>void r2(),type:`button`,children:l(`share_access_import_certificate`)}),w.jsx(v,{onClick:()=>void a2(),type:`button`,children:l(`share_access_reset_certificate`)})]})]}),gg&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`password`)}),w.jsx(z,{children:gg})]}),w.jsxs(I,{children:[w.jsx(df,{autoComplete:`off`,onChange:e=>t_(e.target.value),placeholder:l(`password`),type:`password`,value:e_}),w.jsx(v,{onClick:()=>void i2(),type:`button`,children:l(`ok`)}),w.jsx(v,{onClick:()=>_g(null),type:`button`,children:l(`cancel`)})]})]}),w.jsx(P,{children:w.jsxs(F,{children:[w.jsx(R,{children:w.jsx(L,{children:l(`devices`)})}),w.jsx(z,{children:l(`share_access_devices_note`)})]})}),w.jsx(sl,{approvalMinutes:m?.shareApprovalMinutes??S().shareApprovalMinutes,denialSeconds:m?.shareDenialSeconds??S().shareDenialSeconds})]})]}),w.jsxs(j,{ref:Q(`startup`),children:[w.jsx(A,{note:g_?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>q({id:`startup`,label:`startup`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`start_with_the_computer`)}),w.jsx(z,{children:l(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),f_&&w.jsx(B,{children:f_}),u_&&!u_.supported&&w.jsx(B,{children:l(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),w.jsx(I,{children:w.jsx(me,{disabled:!m||m_||u_!==null&&!u_.supported,onChange:e=>void o2(e),options:[{value:`none`,label:l(`none`)},{value:`shortcut`,label:l(`shortcut`)},{value:`task`,label:l(`scheduled_task`)}],value:u_?.mode??m?.startupMode??S().startupMode,width:170})})]}),g_&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`start_hidden_in_the_tray`)}),w.jsx(z,{children:l(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),w.jsx(I,{children:w.jsx(H,{$on:m?.startHidden??S().startHidden,disabled:!m,onClick:()=>void $({startHidden:!m?.startHidden}),type:`button`,children:w.jsx(U,{})})})]})]})]}),w.jsxs(j,{ref:Q(`fonts`),children:[w.jsx(A,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>q({id:`fonts`,label:`fonts`})}),w.jsxs(M,{children:[so.map(e=>w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(e.label)}),w.jsx(z,{children:l(`falls_back_to_font_until_another_family_is_chosen`,{font:l(e.fallback)})})]}),w.jsx(I,{children:w.jsx(gs,{defaultLabel:l(e.fallback),disabled:!m,fonts:og,onChange:t=>void u2(e.id,t),sample:e.sample,value:m?.fonts?.[e.id]??null})})]},e.id)),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`reset`)}),w.jsx(z,{children:l(`back_to_the_app_s_built_in_font_for_every_role`)})]}),w.jsx(I,{children:w.jsxs(G,{onClick:()=>void $({fonts:{}}),type:`button`,children:[w.jsx(u,{size:13}),l(`reset`)]})})]})]})]}),w.jsxs(j,{ref:Q(`time`),children:[w.jsx(A,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>q({id:`time`,label:`time_format`})}),w.jsxs(M,{children:[w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:l(`format`)}),w.jsx(z,{children:l(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),w.jsx(gm,{children:_c.map(e=>w.jsx(_m,{$active:(m?.timeFormat??S().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:l(e.label)},e.id))}),(m?.timeFormat??S().timeFormat)===`custom`&&w.jsxs(w.Fragment,{children:[w.jsx(eh,{"aria-label":l(`pattern`),onBlur:rv,onChange:e=>of(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),rv()):e.key===`Escape`&&of(null)},spellCheck:!1,value:af??m?.timeFormatPattern??S().timeFormatPattern}),w.jsx(z,{children:l(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),w.jsxs(th,{children:[w.jsx(`span`,{children:l(`preview`)}),w.jsx(`code`,{children:se(el,m?.timeFormat,af??m?.timeFormatPattern)})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`relative_times`)}),w.jsx(z,{children:l(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:m?.relativeTime??S().relativeTime,children:m?.relativeTime??S().relativeTime?l(`active`):l(`off`)}),w.jsx(H,{$on:m?.relativeTime??S().relativeTime,disabled:!m,onClick:()=>void $({relativeTime:!(m?.relativeTime??S().relativeTime)}),title:l(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`switch_to_the_full_time_after`)}),w.jsx(z,{children:l(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),w.jsx(I,{children:w.jsx(fs,{disabled:!(m?.relativeTime??S().relativeTime),minutes:m?.relativeTimeWindowMinutes??S().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),w.jsxs(j,{ref:Q(`updates`),children:[w.jsx(A,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsx(L,{children:l(`current_version`)}),w.jsx(V,{children:e?`v${e.version}`:`—`})]}),w.jsxs(P,{children:[w.jsx(L,{children:l(`latest_version`)}),w.jsx(V,{children:W?`v${W.latest}`:`—`})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:W?W.available?l(`version_version_is_available`,{version:W.latest}):l(`you_are_on_the_latest_version`):l(`not_checked_yet`)}),w.jsx(z,{children:W?.available?l(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):l(`reads_the_version_file_the_release_workflow_publishes`)})]}),w.jsxs(I,{children:[W?.available&&w.jsxs(w.Fragment,{children:[w.jsxs(G,{onClick:()=>void tr(),type:`button`,children:[w.jsx(a,{size:13}),l(`open_release_page`)]}),Z&&w.jsxs(G,{disabled:K!==null,onClick:()=>void cv(),type:`button`,children:[w.jsx(mn,{size:13}),l(`download_and_install`)]})]}),w.jsxs(G,{disabled:fp||K!==null,onClick:()=>void sv(),type:`button`,children:[w.jsx(u,{size:13}),l(fp?`checking`:`check_for_updates`)]}),w.jsxs(G,{onClick:()=>void tt(),type:`button`,children:[w.jsx(an,{size:13}),l(`open_log_folder`)]}),w.jsxs(G,{onClick:()=>void sa(),type:`button`,children:[w.jsx(an,{size:13}),l(`open_crash_dumps`)]})]})]}),am&&w.jsx(P,{children:w.jsx(B,{children:am})})]})]}),w.jsxs(j,{ref:Q(`colors`),children:[w.jsx(A,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>q({id:`colors`,label:`colors`})}),w.jsxs(M,{children:[w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:l(`theme`)}),w.jsx(z,{children:l(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),w.jsx(gm,{children:gc.map(e=>w.jsx(_m,{$active:(m?.themeMode??S().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:l(e.label)},e.id))})]}),w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:l(`presets`)}),w.jsx(z,{children:l(`one_click_changes_the_accent_and_the_highlight_together`)})]}),w.jsxs(nu,{children:[_n.map(e=>w.jsxs(ru,{$on:iv.toLowerCase()===e.accent&&av.toLowerCase()===e.secondary,onClick:()=>ov(e.accent,e.secondary),title:`${l(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[w.jsxs(iu,{$accent:e.accent,$secondary:e.secondary,children:[w.jsx(au,{}),w.jsx(ou,{}),w.jsx(su,{style:{background:e.accent}}),w.jsx(cu,{style:{background:e.secondary}}),w.jsx(lu,{})]}),w.jsx(uu,{children:l(e.name)})]},e.name)),s1.map((e,t)=>w.jsxs(du,{children:[w.jsxs(ru,{$on:iv.toLowerCase()===e.accent.toLowerCase()&&av.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>ov(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[w.jsxs(iu,{$accent:e.accent,$secondary:e.secondary,children:[w.jsx(au,{}),w.jsx(ou,{}),w.jsx(su,{style:{background:e.accent}}),w.jsx(cu,{style:{background:e.secondary}}),w.jsx(lu,{})]}),w.jsx(uu,{children:e.name})]}),w.jsx(fu,{onClick:()=>void pv(t),title:l(`remove_preset`),type:`button`,children:w.jsx(x,{size:9})})]},`${e.name}-${t}`)),N?w.jsxs(mu,{children:[w.jsxs(iu,{$accent:N.accent,$secondary:N.secondary,style:{width:68,height:42,flexShrink:0},children:[w.jsx(au,{}),w.jsx(ou,{}),w.jsx(su,{style:{background:N.accent}}),w.jsx(cu,{style:{background:N.secondary}}),w.jsx(lu,{})]}),w.jsx(hu,{autoFocus:!0,maxLength:24,onChange:e=>lf({...N,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),fv()):e.key===`Escape`&&(e.preventDefault(),lf(null))},placeholder:l(`preset_name`),spellCheck:!1,value:N.name}),w.jsxs(v,{onClick:()=>void fv(),type:`button`,children:[w.jsx(dn,{size:13}),l(`save`)]}),w.jsxs(v,{onClick:()=>lf(null),type:`button`,children:[w.jsx(x,{size:13}),l(`cancel`)]})]}):w.jsxs(pu,{disabled:!m,onClick:()=>lf({name:``,accent:iv,secondary:av}),title:l(`save_the_current_colours_as_a_preset`),type:`button`,children:[w.jsx(g,{size:12}),l(`add_preset`)]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`accent_color`)}),w.jsx(z,{children:l(`buttons_selections_focus_rings_and_active_navigation`)})]}),w.jsxs(I,{children:[w.jsx(ga,{ariaLabel:l(`accent_color`),disabled:!m,variant:`well`,value:iv,onChange:e=>void $({accentColor:e})}),w.jsx(cp,{children:iv.toUpperCase()})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`secondary_color`)}),w.jsx(z,{children:l(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),w.jsxs(I,{children:[w.jsx(ga,{ariaLabel:l(`secondary_color`),disabled:!m,variant:`well`,value:av,onChange:e=>void $({secondaryColor:e})}),w.jsx(cp,{children:av.toUpperCase()})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`reset_colors`)}),w.jsx(z,{children:l(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),w.jsx(I,{children:w.jsxs(v,{disabled:!m,onClick:()=>{oa(iv),oa(av),$({accentColor:null,secondaryColor:null})},type:`button`,children:[w.jsx(u,{size:13}),l(`reset`)]})})]})]})]}),w.jsxs(j,{ref:Q(`background`),children:[w.jsx(A,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>q({id:`background`,label:`background`})}),w.jsxs(M,{children:[w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:l(`wallpaper`)}),w.jsx(z,{children:l(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),w.jsx(rm,{children:w.jsx(im,{$active:!m?.backgroundSource,onClick:()=>a0(null),title:l(`none`),type:`button`,children:w.jsx(lm,{children:l(`none`)})})}),w.jsxs(em,{children:[rt.map(e=>w.jsxs(tm,{children:[w.jsx(nm,{children:l(e.name)}),w.jsx(rm,{children:e.variants.map(t=>w.jsx(im,{$active:m?.backgroundSource===t.id,onClick:()=>a0(t.id),title:`${l(e.name)} · ${l(t.preset)}`,type:`button`,children:w.jsx(`img`,{alt:``,src:ce===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),w.jsxs(tm,{children:[w.jsx(nm,{children:l(`motion`)}),w.jsx(rm,{children:on.map(e=>w.jsxs(im,{$active:m?.backgroundSource===e.id,onClick:()=>a0(e.id),title:l(e.name),type:`button`,children:[w.jsx(`img`,{alt:``,src:e.poster}),w.jsx(sm,{children:w.jsx(it,{size:11})})]},e.id))})]}),w.jsxs(tm,{children:[w.jsx(nm,{children:l(`custom`)}),w.jsxs(rm,{children:[(m?.backgroundCustom??[]).map(e=>w.jsx(ul,{active:m?.backgroundSource===`file:${e}`||m?.backgroundSource===`url:${e}`||m?.backgroundSource===e,onRemove:()=>u0(e),onSelect:()=>a0(oe(e)?`url:${e}`:`file:${e}`),path:e},e)),w.jsxs(cm,{onClick:()=>void c0(nr),type:`button`,children:[w.jsx(g,{size:12}),l(`image_2`)]}),w.jsxs(cm,{onClick:()=>void c0([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[w.jsx(g,{size:12}),l(`video`)]})]})]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`image_or_video_url`)}),w.jsx(z,{children:l(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),w.jsxs(I,{children:[w.jsx(up,{onChange:e=>t1(e.target.value),onKeyDown:e=>{e.key===`Enter`&&l0()},placeholder:`https://…`,value:e1}),w.jsxs(v,{disabled:!oe(e1),onClick:()=>void l0(),type:`button`,children:[w.jsx(g,{size:13}),l(`add`)]})]})]}),w.jsxs(P,{children:[w.jsx(L,{children:l(`blur`)}),w.jsxs(I,{children:[w.jsx(_p,{$fill:gn(m?.backgroundBlur??S().backgroundBlur,0,40),max:40,min:0,onChange:e=>o0({backgroundBlur:Number(e.target.value)}),type:`range`,value:m?.backgroundBlur??S().backgroundBlur}),w.jsxs(V,{children:[m?.backgroundBlur??S().backgroundBlur,`px`]})]})]}),w.jsxs(P,{children:[w.jsx(L,{children:l(`saturation`)}),w.jsxs(I,{children:[w.jsx(_p,{$fill:gn(m?.backgroundSaturation??S().backgroundSaturation,0,200),max:200,min:0,onChange:e=>o0({backgroundSaturation:Number(e.target.value)}),type:`range`,value:m?.backgroundSaturation??S().backgroundSaturation}),w.jsxs(V,{children:[m?.backgroundSaturation??S().backgroundSaturation,`%`]})]})]}),w.jsxs(P,{children:[w.jsx(L,{children:l(`brightness`)}),w.jsxs(I,{children:[w.jsx(_p,{$fill:gn(m?.backgroundBrightness??S().backgroundBrightness,40,150),max:150,min:40,onChange:e=>o0({backgroundBrightness:Number(e.target.value)}),type:`range`,value:m?.backgroundBrightness??S().backgroundBrightness}),w.jsxs(V,{children:[m?.backgroundBrightness??S().backgroundBrightness,`%`]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`reset_the_look`)}),w.jsx(z,{children:l(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),w.jsx(I,{children:w.jsxs(v,{disabled:!m||m.backgroundBlur===0&&m.backgroundSaturation===100&&m.backgroundBrightness===100&&!n0(m.backgroundSource),onClick:s0,type:`button`,children:[w.jsx(u,{size:13}),l(`reset`)]})})]})]})]}),w.jsxs(j,{ref:Q(`safety`),children:[w.jsx(A,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>q({id:`safety`,label:`safety`})}),w.jsxs(M,{children:[w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:l(`protected_folders`)}),w.jsx(z,{children:l(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),w.jsx(um,{children:(m?.protectedPaths??[]).map(e=>w.jsxs(dm,{children:[w.jsx(fm,{"aria-label":l(`protected_path`),onBlur:p0,onChange:t=>ol({from:e,value:t.target.value}),onFocus:()=>ol({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),p0()):e.key===`Escape`&&ol(null)},spellCheck:!1,value:(nl?.from===e?nl.value:e)??``}),w.jsx(dt,{onClick:()=>m0(e),title:l(`remove`),type:`button`,children:w.jsx(x,{size:10})})]},e))}),w.jsxs(mm,{children:[w.jsx(hm,{"aria-label":l(`new_protected_rule`),onChange:e=>tf(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),f0())},placeholder:`*.log`,spellCheck:!1,value:gl}),w.jsxs(v,{onClick:f0,type:`button`,children:[w.jsx(g,{size:13}),l(`add_the_rule`)]})]}),w.jsxs(pm,{children:[w.jsxs(v,{onClick:()=>void h0(),type:`button`,children:[w.jsx(u,{size:13}),l(`restore_defaults`)]}),w.jsxs(v,{onClick:()=>void d0(),type:`button`,children:[w.jsx(an,{size:13}),l(`add_folder_2`)]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`confirmation_delay`)}),w.jsx(z,{children:l(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),w.jsxs(I,{children:[w.jsx(_p,{$fill:gn(m?.deleteDelaySeconds??S().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:m?.deleteDelaySeconds??S().deleteDelaySeconds}),w.jsxs(V,{children:[m?.deleteDelaySeconds??S().deleteDelaySeconds,`s`]})]})]})]})]}),w.jsxs(j,{ref:Q(`tags`),children:[w.jsx(A,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(ga,{ariaLabel:l(`color_of_the_new_tag`),value:lc,onChange:fc}),w.jsx(up,{onChange:e=>cc(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),mv())},placeholder:l(`new_tag`),spellCheck:!1,value:sc})]}),w.jsx(z,{children:l(`add_a_tag_here_it_is_available_in_every_folder`)})]}),w.jsx(I,{children:w.jsxs(v,{disabled:D||sc.trim().length===0,onClick:()=>void mv(),type:`button`,children:[w.jsx(g,{size:13}),l(`add`)]})})]}),oc&&w.jsx(P,{children:w.jsx(B,{children:oc})}),tc.length===0&&w.jsx(P,{children:w.jsx(z,{children:l(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),tc.map(e=>w.jsx(P,{children:rc?.name===e.name?w.jsxs(w.Fragment,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(ga,{ariaLabel:l(`color_of_tag`,{tag:e.name}),disabled:D,title:l(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void hv(e.name,t)}),w.jsx(op,{autoFocus:!0,disabled:D,onChange:t=>ic({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),_v()):e.key===`Escape`&&(e.preventDefault(),ic(null))},value:rc.value})]}),w.jsx(z,{children:l(`press_enter_to_save_escape_to_cancel`)})]}),w.jsxs(I,{children:[w.jsxs(v,{disabled:D,onClick:()=>void _v(),type:`button`,children:[w.jsx(dn,{size:13}),l(`save`)]}),w.jsxs(v,{disabled:D,onClick:()=>ic(null),type:`button`,children:[w.jsx(x,{size:13}),l(`cancel`)]})]})]}):w.jsxs(w.Fragment,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(ga,{ariaLabel:l(`color_of_tag`,{tag:e.name}),disabled:D,title:l(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void hv(e.name,t)}),w.jsx(L,{children:e.name})]}),w.jsx(z,{children:ee(l,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),w.jsxs(I,{children:[w.jsxs(v,{disabled:D,onClick:()=>ic({name:e.name,value:e.name}),type:`button`,children:[w.jsx(ur,{size:13}),l(`edit`)]}),w.jsxs(sp,{disabled:D,onClick:()=>void gv(e.name),type:`button`,children:[w.jsx(pn,{size:13}),l(`remove`)]})]})]})},e.name))]})]}),w.jsxs(j,{ref:Q(`files-view`),children:[w.jsx(A,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>q({id:`files-view`,label:`files_view`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`default_view`)}),w.jsx(z,{children:l(`the_mode_every_folder_starts_with_auto_list_or_grid_a_folder_can_still_remember_its_own_from_the_title_bar`)}),X.mode===`auto`&&w.jsx(z,{children:l(`auto_view_note`)})]}),w.jsx(I,{children:w.jsxs(hp,{children:[w.jsx(gp,{$on:X.mode===`auto`,onClick:()=>void $({defaultView:{...X,mode:`auto`}}),type:`button`,children:l(`auto`)}),w.jsx(gp,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:l(`list`)}),w.jsx(gp,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:l(`grid`)})]})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`show_categories_in_list_view`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`show_categories_in_list_view_note`)})]}),w.jsx(H,{$on:X.showListCategories??!1,onClick:()=>void $({defaultView:{...X,showListCategories:!(X.showListCategories??!1)}}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`show_categories_in_grid_view`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`show_categories_in_grid_view_note`)})]}),w.jsx(H,{$on:X.showGridCategories??!0,onClick:()=>void $({defaultView:{...X,showGridCategories:!(X.showGridCategories??!0)}}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`show_previews_in_list_view`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`shows_thumbnails_for_pictures_videos_models_documents_and_designs_in_list_rows`)})]}),w.jsx(H,{$on:X.listPreviews??!0,onClick:()=>void $({defaultView:{...X,listPreviews:!(X.listPreviews??!0)}}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`list_icon_size`)}),w.jsx(z,{children:l(`the_icon_in_the_list_rows`)})]}),w.jsxs(I,{children:[w.jsx(_p,{$fill:gn(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),w.jsxs(V,{children:[X.iconSize,`px`]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`grid_size`)}),w.jsx(z,{children:l(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),w.jsxs(I,{children:[w.jsx(_p,{$fill:gn(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),w.jsxs(V,{children:[X.gridSize,`px`]})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`selection_checkboxes`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),w.jsx(H,{$on:m?.showCheckboxes??S().showCheckboxes,disabled:!m,onClick:()=>void $({showCheckboxes:!(m?.showCheckboxes??S().showCheckboxes)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`open_with_a_single_click`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),w.jsx(H,{$on:m?.openOnSingleClick??S().openOnSingleClick,disabled:!m,onClick:()=>void $({openOnSingleClick:!(m?.openOnSingleClick??S().openOnSingleClick)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`open_the_file_tray_while_dragging`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),w.jsx(H,{$on:m?.trayAutoShow??S().trayAutoShow,disabled:!m,onClick:()=>void $({trayAutoShow:!(m?.trayAutoShow??S().trayAutoShow)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`confirm_before_deleting`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),w.jsx(H,{$on:m?.confirmDelete??S().confirmDelete,disabled:!m,onClick:()=>void $({confirmDelete:!(m?.confirmDelete??S().confirmDelete)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`automatic_rename_suffix`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),w.jsx(I,{children:w.jsx(me,{disabled:!m,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:m?.conflictNameStyle??S().conflictNameStyle,width:160})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`default_conflict_handling`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),w.jsx(I,{children:w.jsx(me,{disabled:!m,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:l(`no_action_selected`)},{value:`overwrite`,label:l(`overwrite`)},{value:`rename`,label:l(`rename`)},{value:`skip`,label:l(`skip`)}],value:m?.conflictDefaultAction??S().conflictDefaultAction,width:160})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`remember_the_last_conflict_choice`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),w.jsx(I,{children:w.jsx(H,{$on:m?.conflictRememberChoice??S().conflictRememberChoice,disabled:!m,onClick:()=>void $({conflictRememberChoice:!(m?.conflictRememberChoice??S().conflictRememberChoice)}),type:`button`,children:w.jsx(U,{})})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`play_audio_in_video_previews`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),w.jsx(H,{$on:m?.previewVideoAudio??S().previewVideoAudio,disabled:!m,onClick:()=>void $({previewVideoAudio:!(m?.previewVideoAudio??S().previewVideoAudio)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`autoplay_video_previews`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),w.jsx(H,{$on:m?.previewVideoAutoplay??S().previewVideoAutoplay,disabled:!m,onClick:()=>void $({previewVideoAutoplay:!(m?.previewVideoAutoplay??S().previewVideoAutoplay)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`autoplay_audio_previews`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),w.jsx(H,{$on:m?.previewAudioAutoplay??S().previewAudioAutoplay,disabled:!m,onClick:()=>void $({previewAudioAutoplay:!(m?.previewAudioAutoplay??S().previewAudioAutoplay)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`preview_panel_under_the_list`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),w.jsx(H,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:w.jsx(U,{})})]}),w.jsx(P,{children:w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`columns`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),w.jsx(P,{children:w.jsxs(nh,{children:[or.map(e=>w.jsxs(rh,{children:[w.jsx(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void ey(e.id),type:`checkbox`}),w.jsx(`span`,{children:l(e.label)})]},e.id)),w.jsxs(rh,{children:[w.jsx(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void ey(`linkTarget`),type:`checkbox`}),w.jsx(`span`,{children:l(`link_target_after_the_name`)})]})]})}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`extract_nested_archives`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),w.jsx(H,{$on:m?.extractNestedArchives??S().extractNestedArchives,disabled:!m,onClick:()=>void $({extractNestedArchives:!(m?.extractNestedArchives??S().extractNestedArchives)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`delete_nested_archives`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),w.jsx(H,{$on:m?.deleteNestedArchives??S().deleteNestedArchives,disabled:!m||!(m?.extractNestedArchives??S().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(m?.deleteNestedArchives??S().deleteNestedArchives)}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`free_the_archive_s_space_while_extracting`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),w.jsx(H,{$on:m?.extractInPlace??S().extractInPlace,disabled:!m,onClick:()=>void $({extractInPlace:!(m?.extractInPlace??S().extractInPlace)}),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(fh,{children:[l(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,w.jsx(b,{}),` `,l(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),w.jsxs(j,{ref:Q(`archive-passwords`),children:[w.jsx(A,{note:`archive_password_manager_note`,title:`archive_password_manager`,onReset:()=>q({id:`archive-passwords`,label:`archive_password_manager`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsxs(R,{children:[w.jsx(L,{children:l(`auto_decrypt_saved_archives`)}),w.jsx(b,{})]}),w.jsx(z,{children:l(`auto_decrypt_saved_archives_note`)})]}),w.jsx(H,{$on:m?.archivePasswordAutoDecrypt??S().archivePasswordAutoDecrypt,disabled:!m,onClick:()=>void $({archivePasswordAutoDecrypt:!(m?.archivePasswordAutoDecrypt??S().archivePasswordAutoDecrypt)}),title:l(`auto_decrypt_saved_archives`),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(ff,{children:[w.jsxs(pf,{children:[w.jsx(mf,{children:l(`saved_archive_passwords`)}),w.jsx(hf,{children:l(`saved_archive_passwords_note`)})]}),(c_?.passwords??[]).length===0?w.jsx(gf,{children:l(`saved_archive_passwords_empty`)}):(c_?.passwords??[]).map(e=>{let t=(c_?.archives??[]).filter(t=>t.password===e.password).length;return w.jsxs(_f,{children:[w.jsxs(ep,{children:[w.jsx(tp,{title:e.password,children:e.password}),w.jsx(np,{children:ee(l,t,`used_by_1_archive`,`used_by_count_archives`)})]}),w.jsx(rp,{"aria-label":l(`remove_saved_password`),disabled:i_,onClick:()=>void sy(()=>aa(e.password)),title:l(`remove_saved_password`),type:`button`,children:w.jsx(pn,{size:12})})]},e.password)})]}),w.jsxs(ff,{children:[w.jsxs(pf,{children:[w.jsx(mf,{children:l(`saved_archive_auto_decrypt`)}),w.jsx(hf,{children:l(`saved_archive_auto_decrypt_note`)})]}),(c_?.archives??[]).length===0?w.jsx(gf,{children:l(`saved_archive_auto_decrypt_empty`)}):(c_?.archives??[]).map(e=>w.jsxs(_f,{children:[w.jsxs(ep,{children:[w.jsx(tp,{title:e.path,children:e.path}),w.jsx(np,{children:e.autoDecrypt?l(`auto_decrypt`):l(`manual_password`)})]}),w.jsxs(I,{children:[w.jsx(H,{$on:e.autoDecrypt,disabled:i_,onClick:()=>void sy(()=>fi(e.path,!e.autoDecrypt)),title:l(`auto_decrypt`),type:`button`,children:w.jsx(U,{})}),w.jsx(rp,{"aria-label":l(`forget_saved_archive`),disabled:i_,onClick:()=>void sy(()=>ia(e.path)),title:l(`forget_saved_archive`),type:`button`,children:w.jsx(pn,{size:12})})]})]},e.path))]}),o_&&w.jsx(ip,{children:w.jsx(B,{children:o_})})]})]}),w.jsxs(j,{ref:Q(`context-menu`),children:[w.jsx(A,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>q({id:`context-menu`,label:`context_menu`})}),w.jsxs(M,{children:[gi.map(e=>{let t=l1.filter(t=>t.scope===e.id);return t.length===0?null:w.jsx(P,{children:w.jsxs(ph,{children:[w.jsx(mh,{children:l(e.label)}),w.jsx(nh,{children:t.map(e=>w.jsxs(rh,{children:[w.jsx(`input`,{checked:!c1.has(e.id),disabled:!m,onChange:()=>void ty(e.id),type:`checkbox`}),w.jsx(`span`,{children:l(hr(e,Z))})]},e.id))})]})},e.id)}),w.jsx(P,{children:w.jsxs(ph,{children:[w.jsx(mh,{children:l(`preview`)}),w.jsx(hh,{children:u1.map(e=>w.jsxs(gh,{children:[w.jsx(_h,{children:e.icon}),w.jsx(eg,{children:l(hr(e,Z))}),e.submenu&&w.jsx(re,{size:12})]},e.id))})]})})]})]}),w.jsxs(j,{ref:Q(`shortcuts`),children:[w.jsx(A,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>q({id:`shortcuts`,label:`shortcuts`})}),w.jsxs(M,{children:[mc.map(({id:e,label:t,note:n})=>{let r=uy(e),i=E?.action===e,a=fy(e);return w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(t)}),w.jsx(z,{children:l(n)}),a.length>0&&w.jsx(uh,{children:l(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),w.jsx(I,{children:w.jsxs(ih,{children:[r.map((t,n)=>w.jsxs(ah,{$conflict:(dy.get(t)?.length??0)>1,$listening:i&&E.index===n,children:[w.jsx(oh,{onClick:()=>ps({action:e,index:n}),title:l(`click_to_record_this_shortcut_again`),type:`button`,children:i&&E.index===n?ms.length>0?`${ni(ms)} + …`:l(`press_a_key`):ni(t)}),w.jsx(sh,{onClick:()=>my(e,n),title:l(`remove`),type:`button`,children:w.jsx(x,{size:9})})]},t+`-`+n)),r.length===0&&w.jsx(ch,{children:l(`none`)}),w.jsx(lh,{$listening:i&&E.index<0,onClick:()=>ps({action:e,index:-1}),title:l(`add`),type:`button`,children:i&&E.index<0?ms.length>0?`${ni(ms)} + …`:l(`press_a_key`):w.jsx(g,{size:11})})]})})]},e)}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`reset`)}),w.jsx(z,{children:l(`back_to_the_default_combination_for_every_action`)})]}),w.jsx(I,{children:w.jsxs(G,{onClick:()=>void $({shortcuts:ai(ta()),globalHotkey:null}),type:`button`,children:[w.jsx(u,{size:13}),l(`reset`)]})})]})]})]}),w.jsxs(j,{ref:Q(`memory`),children:[w.jsx(A,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),w.jsxs(M,{children:[w.jsxs(_d,{children:[w.jsxs(ef,{children:[w.jsx(L,{children:l(`process_memory`)}),w.jsx(V,{children:_?`${nn(_.private)} · ${id(_.private,_.available)}`:`—`})]}),w.jsx(cr,{duration:220,floor:2,height:6,radius:3,ratio:_?_.private/Math.max(_.available,1):0,tone:he(_?_.private/Math.max(_.available,1):0)}),w.jsx(z,{children:_?l(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:nn(_.available),resident:nn(_.workingSet)}):l(`reading_the_current_usage`)})]}),w.jsxs(_d,{children:[w.jsxs(ef,{children:[w.jsx(L,{children:l(`managed_heap`)}),w.jsx(V,{children:_?`${nn(_.managed)} · ${id(_.managed,_.private)}`:`—`})]}),w.jsx(cr,{duration:220,floor:2,height:6,radius:3,ratio:_?_.managed/Math.max(_.private,1):0,tone:`var(--accent-secondary)`}),w.jsx(z,{children:l(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),w.jsxs(_d,{children:[w.jsxs(ef,{children:[w.jsx(L,{children:l(`native_and_runtime`)}),w.jsx(V,{children:_?`${nn(Math.max(0,_.private-_.managed))} · ${id(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),w.jsx(cr,{duration:220,floor:2,height:6,radius:3,ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,tone:`var(--accent-primary)`}),w.jsx(z,{children:l(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`free_memory`)}),w.jsx(z,{children:l(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),w.jsx(I,{children:w.jsxs(G,{onClick:()=>void io().then(ft),type:`button`,children:[w.jsx(ue,{size:13}),l(`trim_now`)]})})]}),Z&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`release_webview_memory`)}),w.jsx(z,{children:l(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),w.jsx(I,{children:w.jsxs(G,{disabled:gt,onClick:()=>{y(!0),co().finally(()=>y(!1))},type:`button`,children:[w.jsx(ue,{size:13}),l(`release_now`)]})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`reduce_usage_in_background`)}),w.jsx(z,{children:l(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),w.jsx(I,{children:w.jsx(H,{$on:m?.reduceUsageInBackground??S().reduceUsageInBackground,disabled:!m,onClick:()=>void $({reduceUsageInBackground:!(m?.reduceUsageInBackground??S().reduceUsageInBackground)}),type:`button`,children:w.jsx(U,{})})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`automatic_trim`)}),w.jsx(z,{children:l(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),w.jsx(I,{children:w.jsx(H,{$on:m?.memoryAutoTrim??S().memoryAutoTrim,disabled:!m,onClick:()=>void $({memoryAutoTrim:!(m?.memoryAutoTrim??S().memoryAutoTrim)}),type:`button`,children:w.jsx(U,{})})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`heap_threshold_mb`)}),w.jsx(z,{children:l(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),w.jsx(I,{children:w.jsx(uf,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:m?.memoryTrimThresholdMb??S().memoryTrimThresholdMb})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`check_every_seconds`)}),w.jsx(z,{children:l(`seconds_between_background_memory_checks`)})]}),w.jsx(I,{children:w.jsx(uf,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:m?.memoryTrimIntervalSeconds??S().memoryTrimIntervalSeconds})})]}),g_&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`trim_when_hidden_to_the_tray`)}),w.jsx(z,{children:l(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),w.jsx(I,{children:w.jsx(H,{$on:m?.memoryTrimOnTray??S().memoryTrimOnTray,disabled:!m,onClick:()=>void $({memoryTrimOnTray:!(m?.memoryTrimOnTray??S().memoryTrimOnTray)}),type:`button`,children:w.jsx(U,{})})})]})]})]}),w.jsxs(j,{ref:Q(`overview`),children:[w.jsx(A,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>q({id:`overview`,label:`overview`})}),w.jsx(M,{children:w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`recent_items`)}),w.jsx(z,{children:l(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),w.jsx(I,{children:w.jsx(up,{max:50,min:0,onChange:e=>void hy(Number(e.target.value)),type:`number`,value:m?.recentLimit??S().recentLimit})})]})})]}),w.jsxs(j,{ref:Q(`gallery`),children:[w.jsx(A,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>q({id:`gallery`,label:`gallery`})}),w.jsxs(M,{children:[(m?.galleryRoots??[]).map(e=>w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:r(e)}),w.jsx(z,{children:e})]}),w.jsx(I,{children:w.jsx(dh,{onClick:()=>void s2((m?.galleryRoots??[]).filter(t=>t!==e)),title:l(`stop_scanning_this_folder`),type:`button`,children:w.jsx(x,{size:12})})})]},e)),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`scan_folders`)}),w.jsx(z,{children:(m?.galleryRoots??[]).length===0?l(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):l(`only_these_folders_are_scanned_three_levels_deep`)})]}),w.jsx(I,{children:w.jsxs(G,{onClick:()=>void c2(),type:`button`,children:[w.jsx(an,{size:13}),l(`choose_folder`)]})})]})]})]}),w.jsxs(j,{ref:Q(`icons`),children:[w.jsx(A,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>q({id:`icons`,label:`icons`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`use_system_file_icons`)}),w.jsx(z,{children:l(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),w.jsx(H,{$on:m?.systemIcons??S().systemIcons,disabled:!m,onClick:()=>void $({systemIcons:!m?.systemIcons}),type:`button`,children:w.jsx(U,{})})]}),Z&&w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`use_custom_folder_icons`)}),w.jsx(z,{children:l(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),w.jsx(H,{$on:m?.customFolderIcons??S().customFolderIcons,disabled:!m,onClick:()=>void $({customFolderIcons:!m?.customFolderIcons}),type:`button`,children:w.jsx(U,{})})]})]})]}),w.jsxs(j,{ref:Q(`extension-icons`),children:[w.jsx(A,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>q({id:`extension-icons`,label:`icons_by_extension`})}),w.jsxs(M,{children:[Object.entries(m?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:e}),w.jsx(z,{children:function(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}(l,t)})]}),w.jsxs(I,{children:[w.jsx(ll,{source:t}),w.jsx(dh,{onClick:()=>void cy(e,null),title:l(`remove_this_rule`),type:`button`,children:w.jsx(x,{size:12})})]})]},e)),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`add_a_rule`)}),w.jsx(z,{children:l(`extension_and_the_icon_to_draw_for_it`)})]}),w.jsxs(I,{children:[w.jsx(up,{onChange:e=>fe(e.target.value),placeholder:`.psd`,spellCheck:!1,value:le}),w.jsxs(mp,{children:[w.jsx(dh,{onClick:()=>lt(e=>!e),title:l(`choose_the_icon`),type:`button`,children:w.jsx(ll,{source:ge})}),ot&&w.jsx(fr,{allowDefault:!1,onClose:()=>lt(!1),onPick:e=>{_e(e??`file`),lt(!1)},value:ge})]}),w.jsx(dh,{onClick:()=>void l2(),title:l(`add_the_rule`),type:`button`,children:w.jsx(g,{size:13})})]})]})]})]}),w.jsxs(j,{ref:Q(`folder-index`),children:[w.jsx(A,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>q({id:`folder-index`,label:`folder_index`})}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),w.jsx(z,{children:l(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),w.jsx(H,{$on:m?.writeDirectoryIndex??S().writeDirectoryIndex,disabled:!m,onClick:()=>void $({writeDirectoryIndex:!m?.writeDirectoryIndex}),type:`button`,children:w.jsx(U,{})})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`folder_size_lifetime`)}),w.jsx(z,{children:l(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),w.jsx(I,{children:w.jsx(up,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:m?.directoryIndexSizeDays??S().directoryIndexSizeDays})})]}),w.jsxs(eu,{children:[w.jsxs(tu,{children:[w.jsx(L,{children:l(`directory_index_blacklist`)}),w.jsx(z,{children:l(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),w.jsx(um,{children:(m?.directoryIndexBlacklist??[]).map(e=>w.jsxs(dm,{children:[w.jsx(fm,{"aria-label":l(`directory_index_blacklist_rule`),onBlur:g0,onChange:t=>hl({from:e,value:t.target.value}),onFocus:()=>hl({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),g0()):e.key===`Escape`&&hl(null)},spellCheck:!1,value:(fl?.from===e?fl.value:e)??``}),w.jsx(dt,{onClick:()=>tv(e),title:l(`remove`),type:`button`,children:w.jsx(x,{size:10})})]},e))}),w.jsxs(mm,{children:[w.jsx(hm,{"aria-label":l(`directory_index_blacklist_rule`),onChange:e=>rf(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_0())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:nf}),w.jsxs(v,{onClick:_0,type:`button`,children:[w.jsx(g,{size:13}),l(`add_the_rule`)]})]}),w.jsxs(pm,{children:[w.jsxs(v,{onClick:nv,type:`button`,children:[w.jsx(u,{size:13}),l(`restore_defaults`)]}),w.jsxs(v,{onClick:()=>void ev(),type:`button`,children:[w.jsx(an,{size:13}),l(`add_folder_2`)]})]})]})]}),!(m?.writeDirectoryIndex??S().writeDirectoryIndex)&&w.jsx(_t,{lineHeight:1.6,padding:`9px 11px`,size:11,children:function(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}(l,e?.platform)})]}),w.jsxs(j,{ref:Q(`files`),children:[w.jsx(A,{note:`what_the_listings_include`,title:`files`}),w.jsxs(M,{children:[w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`show_hidden_files`)}),w.jsxs(z,{children:[l(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),f?.overridden&&w.jsx(ap,{disabled:ae,onClick:()=>void ry(null),type:`button`,children:l(`follow_system`)})]})]}),w.jsxs(I,{children:[w.jsx(lp,{$on:f?.showHidden??!1,children:f?.overridden?cl(l,f.showHidden):l(`follow_system`)}),w.jsx(H,{$on:f?.showHidden??!1,disabled:!f||ae,onClick:()=>void ry(!(f?.showHidden??!1)),title:l(`show_hidden_files`),type:`button`,children:w.jsx(U,{})})]})]}),w.jsxs(P,{children:[w.jsxs(F,{children:[w.jsx(L,{children:l(`treat_dotfiles_as_hidden`)}),w.jsx(z,{children:l(`hide_files_and_folders_whose_names_start_with_a_dot`)})]}),w.jsx(I,{children:w.jsx(H,{$on:m?.hideDotfiles??S().hideDotfiles,disabled:!m,onClick:()=>void $({hideDotfiles:!(m?.hideDotfiles??S().hideDotfiles)}),title:l(`treat_dotfiles_as_hidden`),type:`button`,children:w.jsx(U,{})})})]}),Z&&w.jsxs(P,{children:[w.jsx(L,{children:l(`protected_operating_system_files`)}),w.jsx(V,{children:cl(l,f?.showSystem)})]})]}),Z&&w.jsx(fh,{children:l(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),w.jsxs(gu,{onClick:()=>ec(!0),type:`button`,children:[w.jsx(a,{size:13}),l(`open_source_attribution`)]})]}),w.jsxs(_u,{"aria-label":l(`settings_sections`),onWheel:e0,ref:i1,children:[w.jsx(ed,{children:l(`sections`)}),w.jsx(td,{children:k.map(({id:e,label:t})=>w.jsxs(nd,{$active:ig===e,"data-section":e,onClick:()=>g1(e),type:`button`,children:[w.jsx(_l,{children:il[t]}),w.jsx(`span`,{children:l(t)})]},e))}),w.jsx(rd,{children:l(`changes_are_saved_as_you_make_them`)})]}),_s&&w.jsx(C.Suspense,{fallback:null,children:w.jsx(uc,{onClose:()=>ec(!1)})}),ng&&w.jsx(mr,{confirmLabel:l(`restore_defaults`),message:l(`restore_section_to_its_defaults`,{section:l(ng.label)}),onCancel:()=>q(null),onConfirm:()=>{let e=ng;q(null),t0(e.id)},open:!0,title:l(`restore_defaults`)}),K&&is.createPortal(w.jsx(od,{children:w.jsxs(sd,{"aria-modal":`true`,role:`dialog`,children:[w.jsxs(cd,{children:[w.jsx(`h2`,{children:l(`software_update`)}),w.jsx(`p`,{children:W?.latest?l(`version_version`,{version:W.latest}):l(`preparing_the_update`)})]}),w.jsx(ld,{children:l(`changelog`)}),K.changelog?w.jsx(ud,{onClick:fd,children:w.jsx(en,{source:K.changelog})}):w.jsx(dd,{children:K.phase===`changelog`?l(`loading_the_changelog`):l(`the_changelog_could_not_be_loaded`)}),w.jsxs(pd,{children:[w.jsx(`span`,{children:ad(K,l)}),w.jsx(`span`,{children:(s=K).total>0?`${nn(s.downloaded)} / ${nn(s.total)}`:s.downloaded>0?nn(s.downloaded):``})]}),w.jsx(md,{children:w.jsx(hd,{$percent:Math.max(0,Math.min(100,K.percent))})}),K.error&&w.jsx(B,{children:K.error}),w.jsxs(gd,{children:[(K.phase===`changelog`||K.phase===`downloading`)&&w.jsxs(G,{onClick:()=>void uv(),type:`button`,children:[w.jsx(x,{size:13}),l(`cancel`)]}),K.phase===`ready`&&w.jsxs(G,{onClick:()=>void dv(),type:`button`,children:[w.jsx(ne,{size:13}),l(`install_update`)]}),K.phase===`installing`&&w.jsxs(G,{disabled:!0,type:`button`,children:[w.jsx(u,{size:13}),l(`installing`)]}),(K.phase===`ready`||K.phase===`error`||K.phase===`cancelled`||K.phase===`installing`)&&w.jsxs(G,{onClick:()=>tg(null),type:`button`,children:[w.jsx(x,{size:13}),l(`close`)]})]})]})}),document.body)]}):null}function sl({approvalMinutes:e,denialSeconds:t}){let n=pe(),[r,i]=C.useState([]),[a,o]=C.useState(!1),[s,c]=C.useState(()=>Date.now());C.useEffect(()=>{let e=window.setInterval(()=>{document.hidden||c(Date.now())},1e3);return()=>window.clearInterval(e)},[]),C.useEffect(()=>{let e=()=>void da().then(i,()=>i([]));if(e(),y.available)return y.on(t=>{t.type===`share.devices.changed`&&e()})},[]),C.useEffect(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=s)&&da().then(i,()=>void 0)},[s,r]);let l=e=>{let t=Math.max(0,Math.ceil((e-s)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await fa(e,t,n))}finally{o(!1)}},ee=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await to())}finally{o(!1)}}},te=async e=>{o(!0);try{i(await ao(e))}finally{o(!1)}},ne=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),d=r.filter(e=>e.state===`allowed`||e.state===`denied`),f=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return w.jsxs(tf,{children:[d.length>0&&w.jsxs(rf,{children:[w.jsxs(lf,{children:[n(`devices`),` · `,d.length]}),w.jsx(sf,{disabled:a,onClick:()=>void ee(),title:n(`share_access_clear_devices`),type:`button`,children:w.jsx(pn,{size:13})})]}),d.length===0&&w.jsx(nf,{children:n(`share_access_no_devices`)}),d.map(r=>w.jsxs(af,{children:[w.jsxs(cf,{children:[w.jsx(N,{children:r.name||r.address||r.id}),w.jsxs(lf,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),w.jsxs(lf,{title:f(r),children:[ne(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:l(r.expiresAt)})]})]}),w.jsxs(of,{children:[w.jsx(me,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),w.jsx(sf,{disabled:a,onClick:()=>void te(r.id),title:n(`remove`),type:`button`,children:w.jsx(pn,{size:13})})]})]},r.id))]})}function cl(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function ll({source:e}){let t=ii(e.startsWith(`file:`)?e.slice(5):null);return w.jsx(K,{children:t?w.jsx(`img`,{alt:``,height:16,src:t,width:16}):w.jsx(ei,{name:e,size:16})})}function ul({path:e,active:t,onSelect:n,onRemove:r}){let i=pe(),a=oe(e),o=po(a?null:e),s=a?e:o,c=dr(e.split(/[?#]/)[0]);return w.jsxs(am,{children:[w.jsxs(im,{$active:t,onClick:n,title:e,type:`button`,children:[s&&(c?w.jsx(`video`,{muted:!0,preload:`metadata`,src:`${s}#t=0.5`}):w.jsx(`img`,{alt:``,src:s})),c&&w.jsx(sm,{children:w.jsx(it,{size:11})})]}),w.jsx(om,{onClick:r,title:i(`remove`),type:`button`,children:w.jsx(x,{size:9})})]})}function dl({value:e,options:t,onChange:n,disabled:r}){let i=pe(),[a,o]=C.useState(null),s=C.useRef(null);return C.useEffect(()=>{if(!a)return;let e=()=>o(null),t=t=>{let n=t.target;n instanceof Node&&s.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[a]),w.jsxs(w.Fragment,{children:[w.jsxs(W,{"aria-expanded":a!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(a){o(null);return}let e=s.current?.getBoundingClientRect();e&&o({left:e.left,top:e.bottom+4,width:e.width})},ref:s,type:`button`,children:[w.jsx(`span`,{children:fl(i,e)}),w.jsx(dp,{children:w.jsx(re,{size:11})})]}),a&&is.createPortal(w.jsx(fp,{"data-language-menu":`true`,role:`listbox`,style:{left:a.left,minWidth:a.width,top:a.top},children:t.map(t=>w.jsxs(pp,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),o(null)},role:`option`,type:`button`,children:[w.jsx(`span`,{children:fl(i,t)}),t===e&&w.jsx(dn,{size:11})]},t))}),document.body)]})}function fl(e,t){return t===tl?e(`system_default`):nl[t]??t}function A({title:e,note:t,global:n=!1,onReset:r}){let i=pe();return w.jsxs(hl,{children:[w.jsxs(`h2`,{children:[w.jsx(_l,{children:il[e]}),i(e),n&&w.jsx(b,{})]}),t&&w.jsx(`p`,{children:i(t)}),r&&w.jsx(gl,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:w.jsx(u,{size:12})})]})}var pl=p.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,ml=p.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,j=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,hl=p.header`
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
`,gl=p.button`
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
`,_l=p.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,M=p.div`
    display: flex;
    flex-direction: column;
    ${i}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,eu=p.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,tu=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,nu=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,ru=p.button`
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
`,iu=p.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,au=p.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,ou=p.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,su=p.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,cu=p.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,lu=p.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,uu=p.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,du=p.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,fu=p(dt)`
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
`,pu=p.button`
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
`,mu=p.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,hu=p(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,gu=p.button`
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
`,_u=p.nav`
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
`,ed=p.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${ot}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,td=p.div`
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
`,nd=p.button`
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

    ${({$active:e})=>e&&le`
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
`,rd=p.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function id(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function ad(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}var od=p.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,sd=p.div`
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
`,cd=p.div`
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
`,ld=p.span`
    margin-top: 4px;
    ${ot}
`,ud=p.div`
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
`,dd=p.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function fd(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),sr(t.href))}var pd=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,md=p.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,hd=p.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,gd=p.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,_d=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,ef=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,tf=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,nf=p.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,rf=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,af=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,of=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,sf=p(dt)`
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
`,cf=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,N=p.span`
    color: var(--text-primary);
    font-size: 12px;
`,lf=p.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,uf=p(e)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,df=p(e)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,ff=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,pf=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,mf=p.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,hf=p.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,gf=p.span`
    padding: 4px 0;
    color: var(--text-muted);
    font-size: 10.5px;
`,_f=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,ep=p.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 2px;
    min-width: 0;
`,tp=p.span`
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
    overflow-wrap: anywhere;
`,np=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,rp=p(dt)`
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
`,ip=p.div`
    padding: 8px 16px;
    border-top: 1px solid var(--border-color);
`,P=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,F=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,I=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,L=p.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,R=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,z=p.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,B=p.span`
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
`,V=p.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ap=p.button`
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
`,op=p(e)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,sp=p(v)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,cp=p.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,lp=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,H=p.button`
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
`,U=p.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,up=p(e)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,W=p.button`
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
`,dp=p.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,fp=p.div`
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
`,pp=p.button`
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
`,mp=p.span`
    position: relative;
    display: inline-flex;
`,hp=p.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,gp=p.button`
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
`,_p=p(ft)`
    width: 150px;
`,em=p.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,tm=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,nm=p.span`
    ${ot}
    letter-spacing: 0.1em;
`,rm=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,im=p.button`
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
`,am=p.div`
    position: relative;
    width: 102px;
    height: 58px;
`,om=p.button`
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
`,sm=p.span`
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
`,cm=p.button`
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
`,lm=p.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,um=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,dm=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,fm=p.input`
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
`,pm=p.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,mm=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,hm=p(_e)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,gm=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,_m=p.button`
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
`,eh=p(e)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,th=p.div`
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
`,nh=p.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,rh=p.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,ih=p.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,ah=p.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,oh=p.button`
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
`,sh=p.button`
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
`,ch=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,lh=p.button`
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
`,uh=p.span`
    font-size: 10px;
    color: #fbbf24;
`,G=p(v)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,dh=p.button`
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
`,K=p.span`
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
`,fh=p.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,ph=p.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,mh=p.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,hh=p.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${ar}
`,gh=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,_h=p.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,eg=p.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{ol as SettingsView};