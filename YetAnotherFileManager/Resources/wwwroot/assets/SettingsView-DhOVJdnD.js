const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-DgQtbgq5.js","assets/scrollbars-C0UqbDr_.js","assets/scrollbars-CVtdg9be.css","assets/main-DuzNZTM5.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,$r as n,$t as r,An as i,Br as a,Cn as o,Dr as s,En as c,Fn as l,Gt as ee,Hn as te,Hr as ne,In as u,Mi as d,Mr as f,Oi as p,Pi as re,Pr as m,Pt as ie,Rn as ae,Sn as oe,Tn as se,Ut as ce,Vn as h,Vt as le,Wn as g,Wr as ue,Wt as de,Xn as _,Y as fe,Z as pe,Zt as v,_t as me,a as he,bi as ge,bn as _e,bt as et,ci as tt,di as nt,dn as rt,et as it,fi as at,hi as ot,ht as st,ir as ct,ji as y,jn as lt,ki as ut,kn as dt,li as ft,ln as pt,mi as mt,mt as ht,o as gt,oi as _t,or as en,ot as tn,pi as nn,pn as rn,pr as an,r as b,rn as on,rr as sn,si as cn,sn as ln,sr as un,st as x,ti as dn,tr as fn,tt as pn,u as mn,ui as hn,un as gn,ut as _n,v as er,vr as tr,vt as nr,wi as S,wn as rr,wr as ir,wt as ar,xi as or,xr as sr,y as cr,yi as lr,zn as ur}from"./scrollbars-C0UqbDr_.js";import{$n as dr,At as fr,B as pr,Bn as mr,Ct as hr,Fn as gr,Ft as _r,Gt as ei,Hn as ti,In as ni,Jt as ri,Kn as ii,Kt as ai,Ln as oi,Nn as C,Ot as si,Pn as ci,Pt as li,Qn as ui,Rn as di,Rt as fi,St as pi,Ut as mi,Vn as hi,Wt as gi,Xn as _i,Yn as ea,Yt as ta,_t as na,an as ra,at as ia,c as aa,cn as oa,ct as sa,dn as ca,dt as la,er as ua,fn as da,ft as fa,gn as pa,gt as ma,ht as ha,in as ga,it as _a,jn as eo,kt as to,ln as no,lt as ro,o as io,on as ao,ot as oo,pt as so,qt as co,rn as lo,sn as uo,st as fo,t as po,tn as mo,tr as ho,un as go,ut as _o,yn as es,zn as ts}from"./main-DuzNZTM5.js";import{t as ns}from"./textSearch-BCpQCZC5.js";var w=re(d(),1),rs=y();async function is(){return S.available?(await S.request(`app.tags`)).tags:[]}async function as(e){return!S.available||!e?!1:(await S.request(`app.tags.delete`,{name:e})).ok}async function os(e,t){return!S.available||!e?[]:(await S.request(`app.tags.create`,{name:e,color:t})).tags}async function ss(e,t){return!S.available||!e?!1:(await S.request(`app.tags.color`,{name:e,color:t})).ok}async function cs(e,t){return!S.available||!e||!t?!1:(await S.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var T=or(),E=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],ls=5256e3,us=1;function ds({minutes:e,disabled:t,onChange:n}){let r=ge(),[i,a]=w.useState(()=>D(e)),[o,s]=w.useState(()=>fs(e,D(e))),[c,l]=w.useState(!1);w.useEffect(()=>{if(c)return;let t=D(e);a(t),s(fs(e,t))},[e,c]);let ee=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(ls,Math.max(us,r*e.minutes)))};return T.jsxs(ps,{children:[T.jsx(ms,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(ls/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),ee(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),T.jsx(fe,{disabled:t,onChange:e=>{let t=E.find(t=>t.id===e)??E[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),ee(t,r)},options:E.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function D(e){for(let t=E.length-1;t>=0;t--)if(e%E[t].minutes===0)return E[t];return E[0]}function fs(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var ps=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,ms=p(e)`
    width: 72px;
    font-size: 12px;
`;function hs({value:e,fonts:t,defaultLabel:n,sample:r,disabled:i,onChange:a}){let o=ge(),[s,c]=w.useState(null),[l,ee]=w.useState(``),ne=w.useRef(null),u=w.useRef(null),d=w.useMemo(()=>{let e=l.trim().toLowerCase();return e.length===0?t:t.filter(t=>t.toLowerCase().includes(e))},[t,l]);me(ne,()=>c(null),{enabled:s!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),w.useEffect(()=>{s&&u.current?.focus()},[s]);let f=()=>{if(s){c(null);return}let e=ne.current?.getBoundingClientRect();if(!e)return;ee(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;c({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},p=e=>{a(e),c(null)};return T.jsxs(T.Fragment,{children:[T.jsxs(gs,{"aria-expanded":s!==null,"aria-haspopup":`listbox`,disabled:i,onClick:f,ref:ne,type:`button`,children:[T.jsx(_s,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??n}),T.jsx(ec,{children:`▾`})]}),s&&rs.createPortal(T.jsxs(tc,{"data-font-menu":`true`,role:`listbox`,style:{left:s.left,maxHeight:s.maxHeight,top:s.top,width:s.width},children:[T.jsxs(nc,{children:[T.jsx(te,{size:12}),T.jsx(rc,{onChange:e=>ee(e.target.value),placeholder:o(`filter_fonts`),ref:u,value:l})]}),T.jsxs(O,{children:[T.jsxs(ic,{$active:!e,"aria-selected":!e,onClick:()=>p(null),role:`option`,type:`button`,children:[T.jsxs(k,{children:[n,` `,T.jsx(sc,{children:o(`default_2`)})]}),!e&&T.jsx(ce,{size:11})]}),d.map(t=>T.jsxs(ic,{$active:e===t,"aria-selected":e===t,onClick:()=>p(t),role:`option`,type:`button`,children:[T.jsxs(ac,{children:[T.jsx(k,{children:t}),T.jsx(oc,{style:{fontFamily:`"${t}"`},children:r})]}),e===t&&T.jsx(ce,{size:11})]},t)),d.length===0&&T.jsx(cc,{children:o(`no_matching_font`)})]})]}),document.body)]})}var gs=p.button`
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
`,_s=p.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,ec=p.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,tc=p.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${ar}
`,nc=p.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,rc=p.input`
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
`,O=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,ic=p.button`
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
`,ac=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,k=p.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,oc=p.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,sc=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,cc=p.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,lc=w.lazy(()=>pi(()=>import(`./AttributionDialog-DgQtbgq5.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3]))),uc=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),dc=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],fc=`globalHotkey`,pc=[...dc,{id:fc,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],mc=`en`,hc=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],gc=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],_c=new Date(2026,10,5,16,8).getTime(),el=`system`,tl={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},A=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`archive-passwords`,label:`archive_password_manager`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],nl=new Set([`PageUp`,`PageDown`,`Home`,`End`,`ArrowUp`,`ArrowDown`,` `]),rl={application:T.jsx(rn,{size:13}),share_access:T.jsx(g,{size:13}),startup:T.jsx(ae,{size:13}),fonts:T.jsx(rt,{size:13}),time_format:T.jsx(ee,{size:13}),updates:T.jsx(h,{size:13}),colors:T.jsx(lt,{size:13}),background:T.jsx(u,{size:13}),safety:T.jsx(se,{size:13}),tags:T.jsx(_,{size:13}),files_view:T.jsx(rr,{size:13}),archive_password_manager:T.jsx(se,{size:13}),context_menu:T.jsx(c,{size:13}),shortcuts:T.jsx(oe,{size:13}),memory:T.jsx(r,{size:13}),overview:T.jsx(dt,{size:13}),gallery:T.jsx(le,{size:13}),icons:T.jsx(_e,{size:13}),icons_by_extension:T.jsx(pt,{size:13}),folder_index:T.jsx(i,{size:13}),files:T.jsx(ln,{size:13})},il={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"archive-passwords":[`archivePasswordAutoDecrypt`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`,`overviewBanner`,`overviewBannerHeight`,`overviewBannerOffset`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function al({appInfo:e,focusSection:r,onSettingsChanged:c,find:ee,onSearchMatches:te}){var u;let d=ge(),[p,re]=w.useState([]),[m,oe]=w.useState(null),[se,le]=w.useState(!1),[g,_]=w.useState(null),pe=dn(un(g?.themeMode)),[me,_e]=w.useState(``),[et,rt]=w.useState(`file`),[it,st]=w.useState(!1),[y,lt]=w.useState(null),[ut,dt]=w.useState(!1),[pt,ln]=w.useState(mo),[nr,S]=w.useState(!1),[rr,ar]=w.useState(null),[or,fi]=w.useState(null),[pi,_i]=w.useState(null),[ea,sa]=w.useState(!1),[la,_a]=w.useState(null),[ro,E]=w.useState(!1),[ls,us]=w.useState(null),[D,fs]=w.useState(null),[ps,ms]=w.useState(``),[gs,_s]=w.useState(!1),[ec,tc]=w.useState([]),[nc,rc]=w.useState(null),[O,ic]=w.useState(!1),[ac,k]=w.useState(null),[oc,sc]=w.useState(``),[cc,dc]=w.useState(ha),[tl,al]=w.useState(null),[dl,ml]=w.useState(null),[hl,ef]=w.useState(``),[tf,nf]=w.useState(``),[rf,af]=w.useState(null),[of,sf]=w.useState({}),[P,cf]=w.useState(null),[G,up]=w.useState(null),[dp,fp]=w.useState(!1),[im,am]=w.useState(null),[q,eg]=w.useState(null),[tg,J]=w.useState(null),ng=w.useRef(!1),[rg,ig]=w.useState(A[0].id),[ag,og]=w.useState([]),[sg,cg]=w.useState(null),[lg,ug]=w.useState(``),[dg,fg]=w.useState(!1),[pg,mg]=w.useState(null),[hg,gg]=w.useState(null),[_g,e_]=w.useState(``),[t_,n_]=w.useState(null),[r_,i_]=w.useState(!1),[a_,o_]=w.useState(null),[s_,c_]=w.useState(null),[l_,u_]=w.useState(null),[d_,f_]=w.useState(null),[p_,m_]=w.useState(!1),[h_,g_]=w.useState(!1),[__,e1]=w.useState(``),t1=w.useRef(null),n1=w.useRef({}),r1=w.useRef(null),i1=g!==null,a1=w.useRef(null),Y=w.useRef(0),o1=()=>{a1.current=null,Y.current!==0&&(cancelAnimationFrame(Y.current),Y.current=0)},X=g?.defaultView??pa(),s1=g?.themePresets??[],Z=e?.platform===`windows`,c1=new Set(g?.contextMenuHidden??[]),l1=to(Z),u1=l1.filter(e=>e.scope!==`folder`&&!c1.has(e.id)),d1=Z?or?or.registered&&or.pathMatches:!1:g?.archiveHandler??C().archiveHandler,f1=or?.registered??g?.archiveHandler??C().archiveHandler,p1=Z?pi?pi.registered&&pi.pathMatches:!1:g?.defaultFileManager??C().defaultFileManager,m1=Z?pt.registered&&pt.pathMatches:g?.linksEnabled??C().linksEnabled;ns(t1,ee??null,`section`,te??(()=>void 0),[g]),w.useEffect(()=>{if(!i1)return;let e=t1.current;if(!e)return;let t=()=>{if(!e.isConnected||a1.current)return;let t=e.getBoundingClientRect().top,n=Math.max(0,e.scrollHeight-e.clientHeight),r=t+110,i=A[0].id,a=i;for(let{id:e}of A){let t=n1.current[e];if(!t)continue;let n=t.getBoundingClientRect();(n.width!==0||n.height!==0)&&(a=e,n.top<=r&&(i=e))}n>0&&e.scrollTop>=n-8?ig(a):ig(i)};t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t);let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let{id:e}of A){let t=n1.current[e];t&&n?.observe(t)}return document.fonts?.ready.then(()=>{e.isConnected&&t()}),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.disconnect()}},[i1]);let Q=e=>t=>{n1.current[e]=t},h1=()=>{if(Y.current!==0)return;let e=()=>{let t=t1.current,n=a1.current;if(!t||!t.isConnected||t.clientHeight<=0||!n){a1.current=null,Y.current=0;return}let r=n.index>=0?A[n.index]?.id:void 0,i=r?n1.current[r]:null,a=n.top;if(i&&i.getClientRects().length>0&&(a=t.scrollTop+i.getBoundingClientRect().top-t.getBoundingClientRect().top),!Number.isFinite(a)){a1.current=null,Y.current=0;return}let o=Math.max(0,t.scrollHeight-t.clientHeight),s=Math.min(Math.max(a,0),o),c=t.scrollTop,l=s-c;if(!Number.isFinite(l)||Math.abs(l)<.5){t.scrollTo({top:s,behavior:`instant`}),a1.current=null,Y.current=0;return}let ee=Math.min(Math.max(Math.abs(l)*.2,1),140);t.scrollTo({top:c+Math.sign(l)*ee,behavior:`instant`}),Math.abs(t.scrollTop-c)<.25?(t.scrollTo({top:s,behavior:`instant`}),a1.current=null,Y.current=0):Y.current=requestAnimationFrame(e)};Y.current=requestAnimationFrame(e)},g1=e=>{let t=t1.current,n=n1.current[e];if(!t||!n)return;let r=t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top,i=t.scrollHeight-t.clientHeight;!Number.isFinite(r)||t.clientHeight<=0||i<=0||n.getClientRects().length===0?(o1(),cr(t),ig(e)):(cr(t),a1.current={index:A.findIndex(t=>t.id===e),top:r},ig(e),h1())};w.useEffect(()=>{if(!i1)return;let e=r1.current,t=e?.querySelector(`[data-section="${rg}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[rg,i1]),w.useEffect(()=>{if(!i1)return;let e=t1.current;if(!e)return;let t=()=>{o1(),cr(e)},n=e=>{let t=e.target instanceof Element?e.target:null;t&&r1.current?.contains(t)||o1()},r=n=>{let r=n.target instanceof Element?n.target:null;r&&(e.contains(r)||r1.current?.contains(r)||r.closest(`.yafm-scrollbar-thumb`)!==null)&&t()},i=n=>{let r=n.target instanceof Element?n.target:null;(r&&(e.contains(r)||r1.current?.contains(r))||nl.has(n.key))&&t()};return window.addEventListener(`wheel`,n,{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,r,{capture:!0,passive:!0}),window.addEventListener(`keydown`,i,!0),()=>{window.removeEventListener(`wheel`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i,!0),o1(),cr(e)}},[i1]);let _1=w.useRef(0),e0=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<_1.current)return;_1.current=r+220;let i=a1.current?.index??A.findIndex(e=>e.id===rg),a=Math.min(Math.max((i<0?0:i)+t,0),A.length-1);a!==(i<0?0:i)&&g1(A[a].id)};w.useEffect(()=>{i1&&r&&g1(r)},[r,i1]),w.useEffect(()=>{let e=po();e?re(e):lr().then(e=>re(e.available),()=>re([]))},[]),w.useEffect(()=>{aa().then(og,()=>og([]))},[]),w.useEffect(()=>{ra().then(u_,()=>u_(null))},[]),w.useEffect(()=>{let e=e=>g_(e.available);return ao().then(e,()=>g_(!1)),uo(e)},[]),w.useEffect(()=>{tt().then(up,()=>void 0)},[]),w.useEffect(()=>{es().then(oe,()=>oe(null)),di().then(_,()=>_(null)),ga().then(ln,()=>ln(mo)),ci().then(fi,()=>fi(null)),gr().then(_i,()=>_i(null)),is().then(tc,()=>tc([])),dr().then(c_,()=>c_(null))},[]),w.useEffect(()=>{let e=()=>{document.hidden||lo().then(lt,()=>lt(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!g)return;let t={...g,...e},n=Object.keys(e);n.every(e=>t[e]===g[e])||(_(t),n.some(e=>uc.has(e)&&t[e]!==g[e])&&ii(),_(await mr(t)),c())},t0=async e=>{if(!g)return;if(e===`startup`){await o2(`none`),await $({startHidden:!1});return}let t=il[e];if(!t?.length)return;let n=await oi(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},n0=e=>e?g?.backgroundLooks[e]??null:null,r0=e=>{let t=n0(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},i0=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},a0=e=>{g&&$({backgroundSource:e,backgroundLooks:i0(g),...r0(e)})},o0=e=>{g&&$({...e,backgroundLooks:i0({...g,...e})})},s0=()=>{if(!g)return;let e={...g.backgroundLooks};g.backgroundSource&&delete e[g.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},c0=async e=>{let t=await li(e);if(!t||!g)return;let n=g.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:i0(g),...r0(r)})},l0=async()=>{let e=__.trim();if(!g||!f(e))return;let t=g.backgroundCustom,n=`url:${e}`;e1(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:i0(g),...r0(n)})},u0=e=>{if(!g)return;let t=g.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:g.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:i0(g),...r0(null)}:{}})},d0=async()=>{if(!g)return;let t=await _r();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;g.protectedPaths.includes(r)||await $({protectedPaths:[...g.protectedPaths,r]})},f0=()=>{let e=hl.trim();g&&e&&!g.protectedPaths.includes(e)&&(ef(``),$({protectedPaths:[...g.protectedPaths,e]}))},p0=()=>{if(!g||!tl)return;let e=tl.value.trim(),t=tl.from;al(null),e.length!==0&&e!==t&&$({protectedPaths:g.protectedPaths.map(n=>n===t?e:n)})},m0=e=>{g&&$({protectedPaths:g.protectedPaths.filter(t=>t!==e)})},h0=async()=>{let e=await ni();e.length>0&&await $({protectedPaths:e})},g0=()=>{if(!g||!dl)return;let e=dl.value.trim(),t=dl.from;ml(null),e&&e!==t&&$({directoryIndexBlacklist:g.directoryIndexBlacklist.map(n=>n===t?e:n)})},_0=()=>{let e=tf.trim();g&&e&&!g.directoryIndexBlacklist.includes(e)&&(nf(``),$({directoryIndexBlacklist:[...g.directoryIndexBlacklist,e]}))},ev=async()=>{if(!g)return;let t=await _r();if(!t)return;let n=e?.platform===`windows`?`\\`:`/`,r=`${t.replace(/[\\/]+$/,``)}${n}**`;g.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...g.directoryIndexBlacklist,r]})},tv=e=>{g&&$({directoryIndexBlacklist:g.directoryIndexBlacklist.filter(t=>t!==e)})},nv=async()=>{let e=await oi();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},rv=()=>{if(!g||rf===null)return;let e=rf.trim()||C().timeFormatPattern;af(null),e!==g.timeFormatPattern&&$({timeFormatPattern:e})},iv=en(g?.accentColor,sn),av=en(g?.secondaryColor,ct),ov=(e,t)=>{g&&(na(e),na(t),$({accentColor:e,secondaryColor:t}))},sv=async()=>{fp(!0),am(null);try{up(await cn())}catch{am(d(`could_not_check_for_updates`))}finally{fp(!1)}},cv=async()=>{if(Z){ng.current=!1,am(null),eg({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await ot();e.ok||lv(e.error??``)}catch(e){lv(sr(e))}}},lv=e=>eg(t=>t&&{...t,phase:`error`,error:e}),uv=()=>{eg(null),_t().catch(e=>am(sr(e)))},dv=async()=>{eg(e=>e&&{...e,phase:`installing`});try{let e=await ft();e.ok||lv(e.error??d(`the_update_failed`))}catch(e){lv(sr(e))}};w.useEffect(()=>nt(e=>eg(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),w.useEffect(()=>hn(e=>eg(t=>t&&{...t,changelog:e.text})),[]),w.useEffect(()=>{q?.phase!==`ready`||ng.current||(ng.current=!0,dv())},[q?.phase]);let fv=async()=>{if(!g||!P)return;let e=P.name.trim()||`${P.accent.toUpperCase()} / ${P.secondary.toUpperCase()}`,t=[...g.themePresets,{name:e,accent:P.accent,secondary:P.secondary}];cf(null),await $({themePresets:t})},pv=async e=>{g&&await $({themePresets:g.themePresets.filter((t,n)=>n!==e)})},mv=async()=>{let e=oc.trim();if(e&&!O){ic(!0),k(null);try{tc(await os(e,cc)),sc(``)}catch{k(d(`could_not_add_the_tag`))}finally{ic(!1)}}},hv=async(e,t)=>{tc(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await ss(e,t)||k(d(`could_not_change_the_tag_s_color`))},gv=async e=>{if(O)return;ic(!0),k(null);let t=await as(e);tc(await is()),t||k(`"${e}" is still used by a folder whose index could not be updated.`),ic(!1)},_v=async()=>{let e=nc;if(!e||O)return;let t=e.value.trim();t.length===0||t===e.name?rc(null):(ic(!0),k(null),await cs(e.name,t)?(tc(await is()),rc(null)):k(`Could not rename "${e.name}".`),ic(!1))},ey=async e=>{let t=new Set(X.columns??pa().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=er.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},ty=async e=>{if(!g)return;let t=g.contextMenuHidden.includes(e)?g.contextMenuHidden.filter(t=>t!==e):[...g.contextMenuHidden,e];await $({contextMenuHidden:t})},ny=async()=>{if(nr)return;let e=!m1;S(!0),ar(null);try{let t=await go(e),n=t.registered&&t.pathMatches;ln(t),_(e=>e&&{...e,linksEnabled:n}),c(),n!==e&&ar(e?Z?`Windows did not accept the registration. Try again.`:`The registration did not take effect. Try again.`:`The registration is still there. Try turning it off again.`)}catch{ar(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{S(!1)}},ry=async e=>{if(!se){le(!0);try{oe(await eo(e)),c()}finally{le(!1)}}},iy=async()=>{if(ro||!g)return;let e=!p1;E(!0),us(null);try{let t=await hi(e);_i(t);let n=Z?t.registered&&t.pathMatches:e;_(e=>e&&{...e,defaultFileManager:n}),c(),Z&&n!==e&&us(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{us(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{E(!1)}},ay=async()=>{if(!ea){sa(!0),_a(null);try{let e=await ts();fi(e);let t=e.registered&&e.pathMatches;_(e=>e&&{...e,archiveHandler:t}),c(),t||_a(Z?`Windows did not accept the archive registration. Try again.`:`The archive registration did not take effect. Try again.`)}catch{_a(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{sa(!1)}}},oy=async()=>{if(!ea){sa(!0),_a(null);try{let e=await ti();fi(e),_(e=>e&&{...e,archiveHandler:!1}),c(),e.registered&&_a(`The registration is still there. Try turning it off again.`)}catch{_a(Z?`The request to Windows failed. Try again.`:`The request failed. Try again.`)}finally{sa(!1)}}},sy=async e=>{if(!r_){i_(!0),o_(null);try{c_(await e())}catch{o_(d(`could_not_update_saved_archive_passwords`))}finally{i_(!1)}}},cy=async(e,t)=>{if(!g)return;let n={...g.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};w.useEffect(()=>{ia().then(mg,()=>void 0)},[]);let ly=ai(g?.shortcuts),uy=e=>e===fc?co(g?.globalHotkey):ly[e],dy=w.useMemo(()=>{let e=new Map;for(let{id:t}of pc)for(let n of t===fc?co(g?.globalHotkey):ly[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[ly,g?.globalHotkey]),fy=e=>{let t=new Set;for(let n of uy(e))for(let r of dy.get(n)??[]){if(r===e)continue;let n=pc.find(e=>e.id===r);n&&t.add(d(n.label))}return[...t]},py=(e,t)=>{$(e===fc?{globalHotkey:t.length>0?ri(t):null}:{shortcuts:{...g?.shortcuts,[e]:ri(t)}})},my=(e,t)=>{let n=[...uy(e)];n.splice(t,1),py(e,n)};w.useEffect(()=>{if(!D)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...uy(D.action)];D.index>=0?t[D.index]=e:t.includes(e)||t.push(e),fs(null),ms(``),py(D.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){fs(null),ms(``);return}if(e(n.key)){D.action===`openInNewTab`?t(mi(n)):ms(mi(n));return}let r=mi(n);r&&t(r)},r=t=>{e(t.key)&&ms(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[D,g]);let hy=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},gy=(e,t)=>{let n=t??of[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};sf(t=>({...t,[e]:void 0})),$(i)},_y=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;cg(null),await $({sharePortMode:`custom`,sharePort:n}),await so(n,`custom`)},e2=async e=>{let t=e===`custom`,n=t?g?.sharePort??C().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await so(n,t?`custom`:`random`)};w.useEffect(()=>{oo().then(fg,()=>void 0)},[]);let t2=async()=>{lg.length!==0&&(fg(await fa(lg)),ug(``))},n2=async()=>{fg(await fa(null))},r2=async()=>{let e=await li([`.pfx`,`.p12`]);e&&(gg(e),e_(``),n_(null))},i2=async()=>{if(hg)try{mg(await fo(hg,_g.length>0?_g:null)),gg(null),e_(``),n_(null)}catch(e){n_(sr(e))}},a2=async()=>{try{mg(await _o()),n_(null)}catch(e){n_(sr(e))}},o2=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;m_(!0),f_(null);try{let e=await ca(t);u_(e),f_(e.error),e.error||await $({startupMode:t})}finally{m_(!1)}},s2=async e=>{await $({galleryRoots:e.length>0?e:null})},c2=async()=>{let e=await _r(),t=g?.galleryRoots??[];e&&!t.some(t=>ne(t,e))&&await s2([...t,e])},l2=async()=>{let e=me.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await cy(e,et),_e(``))},u2=async(e,t)=>{let n={...g?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return g?T.jsxs(fl,{children:[T.jsxs(pl,{ref:t1,children:[T.jsxs(M,{ref:Q(`application`),children:[T.jsx(j,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>J({id:`application`,label:`application`})}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsx(R,{children:d(`version`)}),T.jsx(H,{children:e?`v${e.version}`:`—`})]}),T.jsxs(F,{children:[T.jsx(R,{children:d(`platform`)}),T.jsx(H,{children:e?.platform??`—`})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`language`)}),T.jsx(B,{children:d(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),T.jsx(L,{children:T.jsx(ul,{disabled:!g,onChange:e=>void $({language:e}),options:[el,...p.length>0?p:[mc]],value:g?.language??mc})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`picker_window_size`)}),T.jsx(B,{children:d(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),T.jsxs(L,{children:[T.jsx(lp,{inputMode:`numeric`,onBlur:e=>gy(`width`,e.currentTarget.value),onChange:e=>sf(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:of.width??String(g?.pickerWindowWidth??C().pickerWindowWidth)}),T.jsx(H,{children:`×`}),T.jsx(lp,{inputMode:`numeric`,onBlur:e=>gy(`height`,e.currentTarget.value),onChange:e=>sf(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:of.height??String(g?.pickerWindowHeight??C().pickerWindowHeight)})]})]}),Z&&T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`windows_properties`)}),T.jsx(B,{children:d(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),T.jsx(L,{children:T.jsx(U,{$on:g?.systemPropertiesSheet??C().systemPropertiesSheet,disabled:!g,onClick:()=>void $({systemPropertiesSheet:!g?.systemPropertiesSheet}),type:`button`,children:T.jsx(W,{})})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`web_server_port`)}),T.jsx(B,{children:d(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),T.jsx(L,{children:T.jsx(fe,{disabled:!g,onChange:e=>void e2(e),options:[{value:`random`,label:d(`random`)},{value:`custom`,label:d(`custom_port`)}],value:g?.sharePortMode??C().sharePortMode,width:160})})]}),g?.sharePortMode===`custom`&&T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`custom_port`)}),T.jsx(B,{children:d(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),T.jsx(L,{children:T.jsx(lp,{inputMode:`numeric`,onBlur:e=>void _y(e.currentTarget.value),onChange:e=>cg(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:sg??(g?.sharePort?String(g.sharePort):``)})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`link_paths`)}),T.jsx(B,{children:d(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),T.jsx(L,{children:T.jsx(fe,{disabled:!g,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:d(`relative`)},{value:`absolute`,label:d(`absolute`)}],value:g?.linkPathMode??C().linkPathMode,width:160})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`open_yafm_links`)}),T.jsx(B,{children:d(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),pt.registered&&!pt.pathMatches&&T.jsx(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:pt.registeredPath??`?`})}),rr&&T.jsx(V,{children:rr})]}),T.jsxs(L,{children:[T.jsx(cp,{$on:m1,children:d(m1?`active`:`off`)}),T.jsx(U,{$on:m1,disabled:nr,onClick:()=>void ny(),title:d(m1?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:T.jsx(W,{})})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`use_as_the_default_file_manager`)}),T.jsx(B,{children:d(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),pi?.registered&&!pi.pathMatches&&T.jsx(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:pi.registeredPath??`?`})}),ls&&T.jsx(V,{children:ls})]}),T.jsxs(L,{children:[T.jsx(cp,{$on:p1,children:d(p1?`active`:`off`)}),T.jsx(U,{$on:p1,disabled:!g||ro,onClick:()=>void iy(),title:d(p1?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:T.jsx(W,{})})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`open_archives_with_this_app`)}),T.jsx(B,{children:d(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),T.jsx(B,{children:d(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),or?.registered&&!or.pathMatches&&T.jsx(V,{children:d(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:or.registeredPath??`?`})}),la&&T.jsx(V,{children:la})]}),T.jsxs(L,{children:[T.jsx(cp,{$on:d1,children:d(d1?`active`:`off`)}),T.jsxs(K,{disabled:!g||ea||d1,onClick:()=>void ay(),type:`button`,children:[T.jsx(ie,{size:13}),d(`register`)]}),e?.platform===`windows`&&T.jsxs(K,{onClick:()=>void mt(`ms-settings:defaultapps`),type:`button`,children:[T.jsx(rn,{size:13}),d(`default_apps`)]}),T.jsxs(op,{disabled:!g||ea||!f1,onClick:()=>void oy(),type:`button`,children:[T.jsx(v,{size:13}),d(`unregister`)]})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`reopen_the_tabs_that_were_open`)}),T.jsx(B,{children:d(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),T.jsx(U,{$on:g?.restoreTabs??C().restoreTabs,disabled:!g,onClick:()=>void $({restoreTabs:!g?.restoreTabs}),type:`button`,children:T.jsx(W,{})})]})]})]}),T.jsxs(M,{ref:Q(`share-access`),children:[T.jsx(j,{note:`share_access_note`,title:`share_access`,onReset:()=>J({id:`share-access`,label:`share_access`})}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`share_access_require_approval`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`share_access_note`)})]}),T.jsx(U,{$on:g?.shareAccessEnabled??C().shareAccessEnabled,disabled:!g,onClick:()=>void $({shareAccessEnabled:!(g?.shareAccessEnabled??C().shareAccessEnabled)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsx(I,{children:T.jsx(R,{children:d(`share_access_approval_minutes`)})}),T.jsx(L,{children:T.jsx(lf,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:g?.shareApprovalMinutes??C().shareApprovalMinutes})})]}),T.jsxs(F,{children:[T.jsx(I,{children:T.jsx(R,{children:d(`share_access_denial_seconds`)})}),T.jsx(L,{children:T.jsx(lf,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:g?.shareDenialSeconds??C().shareDenialSeconds})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(z,{children:T.jsx(R,{children:d(`password`)})}),T.jsx(B,{children:d(`share_access_password_note`)}),dg&&T.jsx(B,{children:d(`share_access_password_is_set`)})]}),T.jsxs(L,{children:[T.jsx(uf,{autoComplete:`new-password`,onChange:e=>ug(e.target.value),placeholder:d(`password`),type:`password`,value:lg}),T.jsxs(K,{disabled:lg.length===0,onClick:()=>void t2(),type:`button`,children:[T.jsx(ce,{size:13}),d(`save`)]}),dg&&T.jsxs(op,{onClick:()=>void n2(),type:`button`,children:[T.jsx(v,{size:13}),d(`clear`)]})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`share_access_https`)}),T.jsx(B,{children:d(`share_access_https_note`)})]}),T.jsxs(L,{children:[T.jsx(cp,{$on:g?.shareHttps??C().shareHttps,children:g?.shareHttps?d(`active`):d(`off`)}),T.jsx(U,{$on:g?.shareHttps??C().shareHttps,disabled:!g,onClick:()=>void $({shareHttps:!(g?.shareHttps??C().shareHttps)}),title:g?.shareHttps?d(`share_access_https_off`):d(`share_access_https_on`),type:`button`,children:T.jsx(W,{})})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`share_access_certificate`)}),T.jsx(B,{children:pg?`${pg.subject} · ${d(`share_access_expires`)}: ${new Date(pg.expiresAt).toLocaleString()}`:d(`share_access_certificate_self_signed`)}),pg&&T.jsx(B,{children:pg.selfSigned?d(`share_access_certificate_self_signed`):d(`share_access_certificate_imported`)}),t_&&T.jsx(V,{children:t_})]}),T.jsxs(L,{children:[T.jsx(x,{onClick:()=>void r2(),type:`button`,children:d(`share_access_import_certificate`)}),T.jsx(x,{onClick:()=>void a2(),type:`button`,children:d(`share_access_reset_certificate`)})]})]}),hg&&T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`password`)}),T.jsx(B,{children:hg})]}),T.jsxs(L,{children:[T.jsx(uf,{autoComplete:`off`,onChange:e=>e_(e.target.value),placeholder:d(`password`),type:`password`,value:_g}),T.jsx(x,{onClick:()=>void i2(),type:`button`,children:d(`ok`)}),T.jsx(x,{onClick:()=>gg(null),type:`button`,children:d(`cancel`)})]})]}),T.jsx(F,{children:T.jsxs(I,{children:[T.jsx(z,{children:T.jsx(R,{children:d(`devices`)})}),T.jsx(B,{children:d(`share_access_devices_note`)})]})}),T.jsx(ol,{approvalMinutes:g?.shareApprovalMinutes??C().shareApprovalMinutes,denialSeconds:g?.shareDenialSeconds??C().shareDenialSeconds})]})]}),T.jsxs(M,{ref:Q(`startup`),children:[T.jsx(j,{note:h_?`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`:void 0,title:`startup`,onReset:()=>J({id:`startup`,label:`startup`})}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`start_with_the_computer`)}),T.jsx(B,{children:d(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),d_&&T.jsx(V,{children:d_}),l_&&!l_.supported&&T.jsx(V,{children:d(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),T.jsx(L,{children:T.jsx(fe,{disabled:!g||p_||l_!==null&&!l_.supported,onChange:e=>void o2(e),options:[{value:`none`,label:d(`none`)},{value:`shortcut`,label:d(`shortcut`)},{value:`task`,label:d(`scheduled_task`)}],value:l_?.mode??g?.startupMode??C().startupMode,width:170})})]}),h_&&T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`start_hidden_in_the_tray`)}),T.jsx(B,{children:d(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),T.jsx(L,{children:T.jsx(U,{$on:g?.startHidden??C().startHidden,disabled:!g,onClick:()=>void $({startHidden:!g?.startHidden}),type:`button`,children:T.jsx(W,{})})})]})]})]}),T.jsxs(M,{ref:Q(`fonts`),children:[T.jsx(j,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>J({id:`fonts`,label:`fonts`})}),T.jsxs(N,{children:[io.map(e=>T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(e.label)}),T.jsx(B,{children:d(`falls_back_to_font_until_another_family_is_chosen`,{font:d(e.fallback)})})]}),T.jsx(L,{children:T.jsx(hs,{defaultLabel:d(e.fallback),disabled:!g,fonts:ag,onChange:t=>void u2(e.id,t),sample:e.sample,value:g?.fonts?.[e.id]??null})})]},e.id)),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`reset`)}),T.jsx(B,{children:d(`back_to_the_app_s_built_in_font_for_every_role`)})]}),T.jsx(L,{children:T.jsxs(K,{onClick:()=>void $({fonts:{}}),type:`button`,children:[T.jsx(h,{size:13}),d(`reset`)]})})]})]})]}),T.jsxs(M,{ref:Q(`time`),children:[T.jsx(j,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>J({id:`time`,label:`time_format`})}),T.jsxs(N,{children:[T.jsxs(_l,{children:[T.jsxs(eu,{children:[T.jsx(R,{children:d(`format`)}),T.jsx(B,{children:d(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),T.jsx(hm,{children:gc.map(e=>T.jsx(gm,{$active:(g?.timeFormat??C().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:d(e.label)},e.id))}),(g?.timeFormat??C().timeFormat)===`custom`&&T.jsxs(T.Fragment,{children:[T.jsx(_m,{"aria-label":d(`pattern`),onBlur:rv,onChange:e=>af(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),rv()):e.key===`Escape`&&af(null)},spellCheck:!1,value:rf??g?.timeFormatPattern??C().timeFormatPattern}),T.jsx(B,{children:d(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),T.jsxs(eh,{children:[T.jsx(`span`,{children:d(`preview`)}),T.jsx(`code`,{children:s(_c,g?.timeFormat,rf??g?.timeFormatPattern)})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`relative_times`)}),T.jsx(B,{children:d(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),T.jsxs(L,{children:[T.jsx(cp,{$on:g?.relativeTime??C().relativeTime,children:g?.relativeTime??C().relativeTime?d(`active`):d(`off`)}),T.jsx(U,{$on:g?.relativeTime??C().relativeTime,disabled:!g,onClick:()=>void $({relativeTime:!(g?.relativeTime??C().relativeTime)}),title:d(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:T.jsx(W,{})})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`switch_to_the_full_time_after`)}),T.jsx(B,{children:d(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),T.jsx(L,{children:T.jsx(ds,{disabled:!(g?.relativeTime??C().relativeTime),minutes:g?.relativeTimeWindowMinutes??C().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),T.jsxs(M,{ref:Q(`updates`),children:[T.jsx(j,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsx(R,{children:d(`current_version`)}),T.jsx(H,{children:e?`v${e.version}`:`—`})]}),T.jsxs(F,{children:[T.jsx(R,{children:d(`latest_version`)}),T.jsx(H,{children:G?`v${G.latest}`:`—`})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:G?G.available?d(`version_version_is_available`,{version:G.latest}):d(`you_are_on_the_latest_version`):d(`not_checked_yet`)}),T.jsx(B,{children:G?.available?d(Z?`the_installer_downloads_installs_itself_and_closes_the_app`:`download_the_new_build_from_the_releases_page`):d(`reads_the_version_file_the_release_workflow_publishes`)})]}),T.jsxs(L,{children:[G?.available&&T.jsxs(T.Fragment,{children:[T.jsxs(K,{onClick:()=>void nn(),type:`button`,children:[T.jsx(o,{size:13}),d(`open_release_page`)]}),Z&&T.jsxs(K,{disabled:q!==null,onClick:()=>void cv(),type:`button`,children:[T.jsx(on,{size:13}),d(`download_and_install`)]})]}),T.jsxs(K,{disabled:dp||q!==null,onClick:()=>void sv(),type:`button`,children:[T.jsx(h,{size:13}),d(dp?`checking`:`check_for_updates`)]}),T.jsxs(K,{onClick:()=>void at(),type:`button`,children:[T.jsx(gn,{size:13}),d(`open_log_folder`)]}),T.jsxs(K,{onClick:()=>void oa(),type:`button`,children:[T.jsx(gn,{size:13}),d(`open_crash_dumps`)]})]})]}),im&&T.jsx(F,{children:T.jsx(V,{children:im})})]})]}),T.jsxs(M,{ref:Q(`colors`),children:[T.jsx(j,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>J({id:`colors`,label:`colors`})}),T.jsxs(N,{children:[T.jsxs(_l,{children:[T.jsxs(eu,{children:[T.jsx(R,{children:d(`theme`)}),T.jsx(B,{children:d(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),T.jsx(hm,{children:hc.map(e=>T.jsx(gm,{$active:(g?.themeMode??C().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:d(e.label)},e.id))})]}),T.jsxs(_l,{children:[T.jsxs(eu,{children:[T.jsx(R,{children:d(`presets`)}),T.jsx(B,{children:d(`one_click_changes_the_accent_and_the_highlight_together`)})]}),T.jsxs(tu,{children:[mn.map(e=>T.jsxs(nu,{$on:iv.toLowerCase()===e.accent&&av.toLowerCase()===e.secondary,onClick:()=>ov(e.accent,e.secondary),title:`${d(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[T.jsxs(ru,{$accent:e.accent,$secondary:e.secondary,children:[T.jsx(iu,{}),T.jsx(au,{}),T.jsx(ou,{style:{background:e.accent}}),T.jsx(su,{style:{background:e.secondary}}),T.jsx(cu,{})]}),T.jsx(lu,{children:d(e.name)})]},e.name)),s1.map((e,t)=>T.jsxs(uu,{children:[T.jsxs(nu,{$on:iv.toLowerCase()===e.accent.toLowerCase()&&av.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>ov(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[T.jsxs(ru,{$accent:e.accent,$secondary:e.secondary,children:[T.jsx(iu,{}),T.jsx(au,{}),T.jsx(ou,{style:{background:e.accent}}),T.jsx(su,{style:{background:e.secondary}}),T.jsx(cu,{})]}),T.jsx(lu,{children:e.name})]}),T.jsx(du,{onClick:()=>void pv(t),title:d(`remove_preset`),type:`button`,children:T.jsx(v,{size:9})})]},`${e.name}-${t}`)),P?T.jsxs(pu,{children:[T.jsxs(ru,{$accent:P.accent,$secondary:P.secondary,style:{width:68,height:42,flexShrink:0},children:[T.jsx(iu,{}),T.jsx(au,{}),T.jsx(ou,{style:{background:P.accent}}),T.jsx(su,{style:{background:P.secondary}}),T.jsx(cu,{})]}),T.jsx(mu,{autoFocus:!0,maxLength:24,onChange:e=>cf({...P,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),fv()):e.key===`Escape`&&(e.preventDefault(),cf(null))},placeholder:d(`preset_name`),spellCheck:!1,value:P.name}),T.jsxs(x,{onClick:()=>void fv(),type:`button`,children:[T.jsx(ce,{size:13}),d(`save`)]}),T.jsxs(x,{onClick:()=>cf(null),type:`button`,children:[T.jsx(v,{size:13}),d(`cancel`)]})]}):T.jsxs(fu,{disabled:!g,onClick:()=>cf({name:``,accent:iv,secondary:av}),title:d(`save_the_current_colours_as_a_preset`),type:`button`,children:[T.jsx(ur,{size:12}),d(`add_preset`)]})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`accent_color`)}),T.jsx(B,{children:d(`buttons_selections_focus_rings_and_active_navigation`)})]}),T.jsxs(L,{children:[T.jsx(ma,{ariaLabel:d(`accent_color`),disabled:!g,variant:`well`,value:iv,onChange:e=>void $({accentColor:e})}),T.jsx(sp,{children:iv.toUpperCase()})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`secondary_color`)}),T.jsx(B,{children:d(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),T.jsxs(L,{children:[T.jsx(ma,{ariaLabel:d(`secondary_color`),disabled:!g,variant:`well`,value:av,onChange:e=>void $({secondaryColor:e})}),T.jsx(sp,{children:av.toUpperCase()})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`reset_colors`)}),T.jsx(B,{children:d(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),T.jsx(L,{children:T.jsxs(x,{disabled:!g,onClick:()=>{na(iv),na(av),$({accentColor:null,secondaryColor:null})},type:`button`,children:[T.jsx(h,{size:13}),d(`reset`)]})})]})]})]}),T.jsxs(M,{ref:Q(`background`),children:[T.jsx(j,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>J({id:`background`,label:`background`})}),T.jsxs(N,{children:[T.jsxs(_l,{children:[T.jsxs(eu,{children:[T.jsx(R,{children:d(`wallpaper`)}),T.jsx(B,{children:d(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),T.jsx(nm,{children:T.jsx(rm,{$active:!g?.backgroundSource,onClick:()=>a0(null),title:d(`none`),type:`button`,children:T.jsx(cm,{children:d(`none`)})})}),T.jsxs(_p,{children:[he.map(e=>T.jsxs(em,{children:[T.jsx(tm,{children:d(e.name)}),T.jsx(nm,{children:e.variants.map(t=>T.jsx(rm,{$active:g?.backgroundSource===t.id,onClick:()=>a0(t.id),title:`${d(e.name)} · ${d(t.preset)}`,type:`button`,children:T.jsx(`img`,{alt:``,src:pe===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),T.jsxs(em,{children:[T.jsx(tm,{children:d(`motion`)}),T.jsx(nm,{children:gt.map(e=>T.jsxs(rm,{$active:g?.backgroundSource===e.id,onClick:()=>a0(e.id),title:d(e.name),type:`button`,children:[T.jsx(`img`,{alt:``,src:e.poster}),T.jsx(om,{children:T.jsx(fn,{size:11})})]},e.id))})]}),T.jsxs(em,{children:[T.jsx(tm,{children:d(`custom`)}),T.jsxs(nm,{children:[(g?.backgroundCustom??[]).map(e=>T.jsx(ll,{active:g?.backgroundSource===`file:${e}`||g?.backgroundSource===`url:${e}`||g?.backgroundSource===e,onRemove:()=>u0(e),onSelect:()=>a0(f(e)?`url:${e}`:`file:${e}`),path:e},e)),T.jsxs(sm,{onClick:()=>void c0(an),type:`button`,children:[T.jsx(ur,{size:12}),d(`image_2`)]}),T.jsxs(sm,{onClick:()=>void c0([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[T.jsx(ur,{size:12}),d(`video`)]})]})]})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`image_or_video_url`)}),T.jsx(B,{children:d(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),T.jsxs(L,{children:[T.jsx(lp,{onChange:e=>e1(e.target.value),onKeyDown:e=>{e.key===`Enter`&&l0()},placeholder:`https://…`,value:__}),T.jsxs(x,{disabled:!f(__),onClick:()=>void l0(),type:`button`,children:[T.jsx(ur,{size:13}),d(`add`)]})]})]}),T.jsxs(F,{children:[T.jsx(R,{children:d(`blur`)}),T.jsxs(L,{children:[T.jsx(gp,{$fill:pn(g?.backgroundBlur??C().backgroundBlur,0,40),max:40,min:0,onChange:e=>o0({backgroundBlur:Number(e.target.value)}),type:`range`,value:g?.backgroundBlur??C().backgroundBlur}),T.jsxs(H,{children:[g?.backgroundBlur??C().backgroundBlur,`px`]})]})]}),T.jsxs(F,{children:[T.jsx(R,{children:d(`saturation`)}),T.jsxs(L,{children:[T.jsx(gp,{$fill:pn(g?.backgroundSaturation??C().backgroundSaturation,0,200),max:200,min:0,onChange:e=>o0({backgroundSaturation:Number(e.target.value)}),type:`range`,value:g?.backgroundSaturation??C().backgroundSaturation}),T.jsxs(H,{children:[g?.backgroundSaturation??C().backgroundSaturation,`%`]})]})]}),T.jsxs(F,{children:[T.jsx(R,{children:d(`brightness`)}),T.jsxs(L,{children:[T.jsx(gp,{$fill:pn(g?.backgroundBrightness??C().backgroundBrightness,40,150),max:150,min:40,onChange:e=>o0({backgroundBrightness:Number(e.target.value)}),type:`range`,value:g?.backgroundBrightness??C().backgroundBrightness}),T.jsxs(H,{children:[g?.backgroundBrightness??C().backgroundBrightness,`%`]})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`reset_the_look`)}),T.jsx(B,{children:d(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),T.jsx(L,{children:T.jsxs(x,{disabled:!g||g.backgroundBlur===0&&g.backgroundSaturation===100&&g.backgroundBrightness===100&&!n0(g.backgroundSource),onClick:s0,type:`button`,children:[T.jsx(h,{size:13}),d(`reset`)]})})]})]})]}),T.jsxs(M,{ref:Q(`safety`),children:[T.jsx(j,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>J({id:`safety`,label:`safety`})}),T.jsxs(N,{children:[T.jsxs(_l,{children:[T.jsxs(eu,{children:[T.jsx(R,{children:d(`protected_folders`)}),T.jsx(B,{children:d(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),T.jsx(lm,{children:(g?.protectedPaths??[]).map(e=>T.jsxs(um,{children:[T.jsx(dm,{"aria-label":d(`protected_path`),onBlur:p0,onChange:t=>al({from:e,value:t.target.value}),onFocus:()=>al({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),p0()):e.key===`Escape`&&al(null)},spellCheck:!1,value:(tl?.from===e?tl.value:e)??``}),T.jsx(tn,{onClick:()=>m0(e),title:d(`remove`),type:`button`,children:T.jsx(v,{size:10})})]},e))}),T.jsxs(pm,{children:[T.jsx(mm,{"aria-label":d(`new_protected_rule`),onChange:e=>ef(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),f0())},placeholder:`*.log`,spellCheck:!1,value:hl}),T.jsxs(x,{onClick:f0,type:`button`,children:[T.jsx(ur,{size:13}),d(`add_the_rule`)]})]}),T.jsxs(fm,{children:[T.jsxs(x,{onClick:()=>void h0(),type:`button`,children:[T.jsx(h,{size:13}),d(`restore_defaults`)]}),T.jsxs(x,{onClick:()=>void d0(),type:`button`,children:[T.jsx(gn,{size:13}),d(`add_folder_2`)]})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`confirmation_delay`)}),T.jsx(B,{children:d(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),T.jsxs(L,{children:[T.jsx(gp,{$fill:pn(g?.deleteDelaySeconds??C().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:g?.deleteDelaySeconds??C().deleteDelaySeconds}),T.jsxs(H,{children:[g?.deleteDelaySeconds??C().deleteDelaySeconds,`s`]})]})]})]})]}),T.jsxs(M,{ref:Q(`tags`),children:[T.jsx(j,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(ma,{ariaLabel:d(`color_of_the_new_tag`),value:cc,onChange:dc}),T.jsx(lp,{onChange:e=>sc(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),mv())},placeholder:d(`new_tag`),spellCheck:!1,value:oc})]}),T.jsx(B,{children:d(`add_a_tag_here_it_is_available_in_every_folder`)})]}),T.jsx(L,{children:T.jsxs(x,{disabled:O||oc.trim().length===0,onClick:()=>void mv(),type:`button`,children:[T.jsx(ur,{size:13}),d(`add`)]})})]}),ac&&T.jsx(F,{children:T.jsx(V,{children:ac})}),ec.length===0&&T.jsx(F,{children:T.jsx(B,{children:d(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),ec.map(e=>T.jsx(F,{children:nc?.name===e.name?T.jsxs(T.Fragment,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(ma,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:O,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void hv(e.name,t)}),T.jsx(ap,{autoFocus:!0,disabled:O,onChange:t=>rc({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),_v()):e.key===`Escape`&&(e.preventDefault(),rc(null))},value:nc.value})]}),T.jsx(B,{children:d(`press_enter_to_save_escape_to_cancel`)})]}),T.jsxs(L,{children:[T.jsxs(x,{disabled:O,onClick:()=>void _v(),type:`button`,children:[T.jsx(ce,{size:13}),d(`save`)]}),T.jsxs(x,{disabled:O,onClick:()=>rc(null),type:`button`,children:[T.jsx(v,{size:13}),d(`cancel`)]})]})]}):T.jsxs(T.Fragment,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(ma,{ariaLabel:d(`color_of_tag`,{tag:e.name}),disabled:O,title:d(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void hv(e.name,t)}),T.jsx(R,{children:e.name})]}),T.jsx(B,{children:a(d,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),T.jsxs(L,{children:[T.jsxs(x,{disabled:O,onClick:()=>rc({name:e.name,value:e.name}),type:`button`,children:[T.jsx(l,{size:13}),d(`edit`)]}),T.jsxs(op,{disabled:O,onClick:()=>void gv(e.name),type:`button`,children:[T.jsx(t,{size:13}),d(`remove`)]})]})]})},e.name))]})]}),T.jsxs(M,{ref:Q(`files-view`),children:[T.jsx(j,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>J({id:`files-view`,label:`files_view`})}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`default_view`)}),T.jsx(B,{children:d(`the_mode_every_folder_starts_with_auto_list_or_grid_a_folder_can_still_remember_its_own_from_the_title_bar`)}),X.mode===`auto`&&T.jsx(B,{children:d(`auto_view_note`)})]}),T.jsx(L,{children:T.jsxs(mp,{children:[T.jsx(hp,{$on:X.mode===`auto`,onClick:()=>void $({defaultView:{...X,mode:`auto`}}),type:`button`,children:d(`auto`)}),T.jsx(hp,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:d(`list`)}),T.jsx(hp,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:d(`grid`)})]})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`show_categories_in_list_view`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`show_categories_in_list_view_note`)})]}),T.jsx(U,{$on:X.showListCategories??!1,onClick:()=>void $({defaultView:{...X,showListCategories:!(X.showListCategories??!1)}}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`show_categories_in_grid_view`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`show_categories_in_grid_view_note`)})]}),T.jsx(U,{$on:X.showGridCategories??!0,onClick:()=>void $({defaultView:{...X,showGridCategories:!(X.showGridCategories??!0)}}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`list_icon_size`)}),T.jsx(B,{children:d(`the_icon_in_the_list_rows`)})]}),T.jsxs(L,{children:[T.jsx(gp,{$fill:pn(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),T.jsxs(H,{children:[X.iconSize,`px`]})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`grid_size`)}),T.jsx(B,{children:d(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),T.jsxs(L,{children:[T.jsx(gp,{$fill:pn(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),T.jsxs(H,{children:[X.gridSize,`px`]})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`selection_checkboxes`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),T.jsx(U,{$on:g?.showCheckboxes??C().showCheckboxes,disabled:!g,onClick:()=>void $({showCheckboxes:!(g?.showCheckboxes??C().showCheckboxes)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`open_with_a_single_click`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),T.jsx(U,{$on:g?.openOnSingleClick??C().openOnSingleClick,disabled:!g,onClick:()=>void $({openOnSingleClick:!(g?.openOnSingleClick??C().openOnSingleClick)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`open_the_file_tray_while_dragging`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),T.jsx(U,{$on:g?.trayAutoShow??C().trayAutoShow,disabled:!g,onClick:()=>void $({trayAutoShow:!(g?.trayAutoShow??C().trayAutoShow)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`confirm_before_deleting`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),T.jsx(U,{$on:g?.confirmDelete??C().confirmDelete,disabled:!g,onClick:()=>void $({confirmDelete:!(g?.confirmDelete??C().confirmDelete)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`automatic_rename_suffix`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),T.jsx(L,{children:T.jsx(fe,{disabled:!g,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:g?.conflictNameStyle??C().conflictNameStyle,width:160})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`default_conflict_handling`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),T.jsx(L,{children:T.jsx(fe,{disabled:!g,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:d(`no_action_selected`)},{value:`overwrite`,label:d(`overwrite`)},{value:`rename`,label:d(`rename`)},{value:`skip`,label:d(`skip`)}],value:g?.conflictDefaultAction??C().conflictDefaultAction,width:160})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`remember_the_last_conflict_choice`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),T.jsx(L,{children:T.jsx(U,{$on:g?.conflictRememberChoice??C().conflictRememberChoice,disabled:!g,onClick:()=>void $({conflictRememberChoice:!(g?.conflictRememberChoice??C().conflictRememberChoice)}),type:`button`,children:T.jsx(W,{})})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`play_audio_in_video_previews`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),T.jsx(U,{$on:g?.previewVideoAudio??C().previewVideoAudio,disabled:!g,onClick:()=>void $({previewVideoAudio:!(g?.previewVideoAudio??C().previewVideoAudio)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`autoplay_video_previews`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),T.jsx(U,{$on:g?.previewVideoAutoplay??C().previewVideoAutoplay,disabled:!g,onClick:()=>void $({previewVideoAutoplay:!(g?.previewVideoAutoplay??C().previewVideoAutoplay)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`autoplay_audio_previews`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),T.jsx(U,{$on:g?.previewAudioAutoplay??C().previewAudioAutoplay,disabled:!g,onClick:()=>void $({previewAudioAutoplay:!(g?.previewAudioAutoplay??C().previewAudioAutoplay)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`preview_panel_under_the_list`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),T.jsx(U,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:T.jsx(W,{})})]}),T.jsx(F,{children:T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`columns`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),T.jsx(F,{children:T.jsxs(th,{children:[er.map(e=>T.jsxs(nh,{children:[T.jsx(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void ey(e.id),type:`checkbox`}),T.jsx(`span`,{children:d(e.label)})]},e.id)),T.jsxs(nh,{children:[T.jsx(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void ey(`linkTarget`),type:`checkbox`}),T.jsx(`span`,{children:d(`link_target_after_the_name`)})]})]})}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`extract_nested_archives`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),T.jsx(U,{$on:g?.extractNestedArchives??C().extractNestedArchives,disabled:!g,onClick:()=>void $({extractNestedArchives:!(g?.extractNestedArchives??C().extractNestedArchives)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`delete_nested_archives`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),T.jsx(U,{$on:g?.deleteNestedArchives??C().deleteNestedArchives,disabled:!g||!(g?.extractNestedArchives??C().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(g?.deleteNestedArchives??C().deleteNestedArchives)}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`free_the_archive_s_space_while_extracting`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),T.jsx(U,{$on:g?.extractInPlace??C().extractInPlace,disabled:!g,onClick:()=>void $({extractInPlace:!(g?.extractInPlace??C().extractInPlace)}),type:`button`,children:T.jsx(W,{})})]})]}),T.jsxs(dh,{children:[d(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,T.jsx(b,{}),` `,d(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),T.jsxs(M,{ref:Q(`archive-passwords`),children:[T.jsx(j,{note:`archive_password_manager_note`,title:`archive_password_manager`,onReset:()=>J({id:`archive-passwords`,label:`archive_password_manager`})}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsxs(z,{children:[T.jsx(R,{children:d(`auto_decrypt_saved_archives`)}),T.jsx(b,{})]}),T.jsx(B,{children:d(`auto_decrypt_saved_archives_note`)})]}),T.jsx(U,{$on:g?.archivePasswordAutoDecrypt??C().archivePasswordAutoDecrypt,disabled:!g,onClick:()=>void $({archivePasswordAutoDecrypt:!(g?.archivePasswordAutoDecrypt??C().archivePasswordAutoDecrypt)}),title:d(`auto_decrypt_saved_archives`),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(df,{children:[T.jsxs(ff,{children:[T.jsx(pf,{children:d(`saved_archive_passwords`)}),T.jsx(mf,{children:d(`saved_archive_passwords_note`)})]}),(s_?.passwords??[]).length===0?T.jsx(hf,{children:d(`saved_archive_passwords_empty`)}):(s_?.passwords??[]).map(e=>{let n=(s_?.archives??[]).filter(t=>t.password===e.password).length;return T.jsxs(gf,{children:[T.jsxs(_f,{children:[T.jsx(ep,{title:e.password,children:e.password}),T.jsx(tp,{children:a(d,n,`used_by_1_archive`,`used_by_count_archives`)})]}),T.jsx(np,{"aria-label":d(`remove_saved_password`),disabled:r_,onClick:()=>void sy(()=>ua(e.password)),title:d(`remove_saved_password`),type:`button`,children:T.jsx(t,{size:12})})]},e.password)})]}),T.jsxs(df,{children:[T.jsxs(ff,{children:[T.jsx(pf,{children:d(`saved_archive_auto_decrypt`)}),T.jsx(mf,{children:d(`saved_archive_auto_decrypt_note`)})]}),(s_?.archives??[]).length===0?T.jsx(hf,{children:d(`saved_archive_auto_decrypt_empty`)}):(s_?.archives??[]).map(e=>T.jsxs(gf,{children:[T.jsxs(_f,{children:[T.jsx(ep,{title:e.path,children:e.path}),T.jsx(tp,{children:e.autoDecrypt?d(`auto_decrypt`):d(`manual_password`)})]}),T.jsxs(L,{children:[T.jsx(U,{$on:e.autoDecrypt,disabled:r_,onClick:()=>void sy(()=>ho(e.path,!e.autoDecrypt)),title:d(`auto_decrypt`),type:`button`,children:T.jsx(W,{})}),T.jsx(np,{"aria-label":d(`forget_saved_archive`),disabled:r_,onClick:()=>void sy(()=>ui(e.path)),title:d(`forget_saved_archive`),type:`button`,children:T.jsx(t,{size:12})})]})]},e.path))]}),a_&&T.jsx(rp,{children:T.jsx(V,{children:a_})})]})]}),T.jsxs(M,{ref:Q(`context-menu`),children:[T.jsx(j,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>J({id:`context-menu`,label:`context_menu`})}),T.jsxs(N,{children:[si.map(e=>{let t=l1.filter(t=>t.scope===e.id);return t.length===0?null:T.jsx(F,{children:T.jsxs(fh,{children:[T.jsx(ph,{children:d(e.label)}),T.jsx(th,{children:t.map(e=>T.jsxs(nh,{children:[T.jsx(`input`,{checked:!c1.has(e.id),disabled:!g,onChange:()=>void ty(e.id),type:`checkbox`}),T.jsx(`span`,{children:d(fr(e,Z))})]},e.id))})]})},e.id)}),T.jsx(F,{children:T.jsxs(fh,{children:[T.jsx(ph,{children:d(`preview`)}),T.jsx(mh,{children:u1.map(e=>T.jsxs(hh,{children:[T.jsx(gh,{children:e.icon}),T.jsx(_h,{children:d(fr(e,Z))}),e.submenu&&T.jsx(de,{size:12})]},e.id))})]})})]})]}),T.jsxs(M,{ref:Q(`shortcuts`),children:[T.jsx(j,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>J({id:`shortcuts`,label:`shortcuts`})}),T.jsxs(N,{children:[pc.map(({id:e,label:t,note:n})=>{let r=uy(e),i=D?.action===e,a=fy(e);return T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(t)}),T.jsx(B,{children:d(n)}),a.length>0&&T.jsx(lh,{children:d(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:a.join(`, `)})})]}),T.jsx(L,{children:T.jsxs(rh,{children:[r.map((t,n)=>T.jsxs(ih,{$conflict:(dy.get(t)?.length??0)>1,$listening:i&&D.index===n,children:[T.jsx(ah,{onClick:()=>fs({action:e,index:n}),title:d(`click_to_record_this_shortcut_again`),type:`button`,children:i&&D.index===n?ps.length>0?`${ei(ps)} + …`:d(`press_a_key`):ei(t)}),T.jsx(oh,{onClick:()=>my(e,n),title:d(`remove`),type:`button`,children:T.jsx(v,{size:9})})]},t+`-`+n)),r.length===0&&T.jsx(sh,{children:d(`none`)}),T.jsx(ch,{$listening:i&&D.index<0,onClick:()=>fs({action:e,index:-1}),title:d(`add`),type:`button`,children:i&&D.index<0?ps.length>0?`${ei(ps)} + …`:d(`press_a_key`):T.jsx(ur,{size:11})})]})})]},e)}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`reset`)}),T.jsx(B,{children:d(`back_to_the_default_combination_for_every_action`)})]}),T.jsx(L,{children:T.jsxs(K,{onClick:()=>void $({shortcuts:ta(gi()),globalHotkey:null}),type:`button`,children:[T.jsx(h,{size:13}),d(`reset`)]})})]})]})]}),T.jsxs(M,{ref:Q(`memory`),children:[T.jsx(j,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),T.jsxs(N,{children:[T.jsxs(gd,{children:[T.jsxs(_d,{children:[T.jsx(R,{children:d(`process_memory`)}),T.jsx(H,{children:y?`${ir(y.private)} · ${rd(y.private,y.available)}`:`—`})]}),T.jsx(ht,{duration:220,floor:2,height:6,radius:3,ratio:y?y.private/Math.max(y.available,1):0,tone:ue(y?y.private/Math.max(y.available,1):0)}),T.jsx(B,{children:y?d(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:ir(y.available),resident:ir(y.workingSet)}):d(`reading_the_current_usage`)})]}),T.jsxs(gd,{children:[T.jsxs(_d,{children:[T.jsx(R,{children:d(`managed_heap`)}),T.jsx(H,{children:y?`${ir(y.managed)} · ${rd(y.managed,y.private)}`:`—`})]}),T.jsx(ht,{duration:220,floor:2,height:6,radius:3,ratio:y?y.managed/Math.max(y.private,1):0,tone:`var(--accent-secondary)`}),T.jsx(B,{children:d(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),T.jsxs(gd,{children:[T.jsxs(_d,{children:[T.jsx(R,{children:d(`native_and_runtime`)}),T.jsx(H,{children:y?`${ir(Math.max(0,y.private-y.managed))} · ${rd(Math.max(0,y.private-y.managed),y.private)}`:`—`})]}),T.jsx(ht,{duration:220,floor:2,height:6,radius:3,ratio:y?Math.max(0,y.private-y.managed)/Math.max(y.private,1):0,tone:`var(--accent-primary)`}),T.jsx(B,{children:d(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`free_memory`)}),T.jsx(B,{children:d(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),T.jsx(L,{children:T.jsxs(K,{onClick:()=>void da().then(lt),type:`button`,children:[T.jsx(i,{size:13}),d(`trim_now`)]})})]}),Z&&T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`release_webview_memory`)}),T.jsx(B,{children:d(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),T.jsx(L,{children:T.jsxs(K,{disabled:ut,onClick:()=>{dt(!0),no().finally(()=>dt(!1))},type:`button`,children:[T.jsx(i,{size:13}),d(`release_now`)]})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`reduce_usage_in_background`)}),T.jsx(B,{children:d(`pauses_rendering_media_and_background_work_while_unfocused_covered_minimized_or_hidden`)})]}),T.jsx(L,{children:T.jsx(U,{$on:g?.reduceUsageInBackground??C().reduceUsageInBackground,disabled:!g,onClick:()=>void $({reduceUsageInBackground:!(g?.reduceUsageInBackground??C().reduceUsageInBackground)}),type:`button`,children:T.jsx(W,{})})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`automatic_trim`)}),T.jsx(B,{children:d(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),T.jsx(L,{children:T.jsx(U,{$on:g?.memoryAutoTrim??C().memoryAutoTrim,disabled:!g,onClick:()=>void $({memoryAutoTrim:!(g?.memoryAutoTrim??C().memoryAutoTrim)}),type:`button`,children:T.jsx(W,{})})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`heap_threshold_mb`)}),T.jsx(B,{children:d(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),T.jsx(L,{children:T.jsx(lf,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:g?.memoryTrimThresholdMb??C().memoryTrimThresholdMb})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`check_every_seconds`)}),T.jsx(B,{children:d(`seconds_between_background_memory_checks`)})]}),T.jsx(L,{children:T.jsx(lf,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:g?.memoryTrimIntervalSeconds??C().memoryTrimIntervalSeconds})})]}),h_&&T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`trim_when_hidden_to_the_tray`)}),T.jsx(B,{children:d(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),T.jsx(L,{children:T.jsx(U,{$on:g?.memoryTrimOnTray??C().memoryTrimOnTray,disabled:!g,onClick:()=>void $({memoryTrimOnTray:!(g?.memoryTrimOnTray??C().memoryTrimOnTray)}),type:`button`,children:T.jsx(W,{})})})]})]})]}),T.jsxs(M,{ref:Q(`overview`),children:[T.jsx(j,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>J({id:`overview`,label:`overview`})}),T.jsx(N,{children:T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`recent_items`)}),T.jsx(B,{children:d(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),T.jsx(L,{children:T.jsx(lp,{max:50,min:0,onChange:e=>void hy(Number(e.target.value)),type:`number`,value:g?.recentLimit??C().recentLimit})})]})})]}),T.jsxs(M,{ref:Q(`gallery`),children:[T.jsx(j,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>J({id:`gallery`,label:`gallery`})}),T.jsxs(N,{children:[(g?.galleryRoots??[]).map(e=>T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:tr(e)}),T.jsx(B,{children:e})]}),T.jsx(L,{children:T.jsx(uh,{onClick:()=>void s2((g?.galleryRoots??[]).filter(t=>t!==e)),title:d(`stop_scanning_this_folder`),type:`button`,children:T.jsx(v,{size:12})})})]},e)),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`scan_folders`)}),T.jsx(B,{children:(g?.galleryRoots??[]).length===0?d(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):d(`only_these_folders_are_scanned_three_levels_deep`)})]}),T.jsx(L,{children:T.jsxs(K,{onClick:()=>void c2(),type:`button`,children:[T.jsx(gn,{size:13}),d(`choose_folder`)]})})]})]})]}),T.jsxs(M,{ref:Q(`icons`),children:[T.jsx(j,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>J({id:`icons`,label:`icons`})}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`use_system_file_icons`)}),T.jsx(B,{children:d(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),T.jsx(U,{$on:g?.systemIcons??C().systemIcons,disabled:!g,onClick:()=>void $({systemIcons:!g?.systemIcons}),type:`button`,children:T.jsx(W,{})})]}),Z&&T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`use_custom_folder_icons`)}),T.jsx(B,{children:d(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),T.jsx(U,{$on:g?.customFolderIcons??C().customFolderIcons,disabled:!g,onClick:()=>void $({customFolderIcons:!g?.customFolderIcons}),type:`button`,children:T.jsx(W,{})})]})]})]}),T.jsxs(M,{ref:Q(`extension-icons`),children:[T.jsx(j,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>J({id:`extension-icons`,label:`icons_by_extension`})}),T.jsxs(N,{children:[Object.entries(g?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:e}),T.jsx(B,{children:function(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}(d,t)})]}),T.jsxs(L,{children:[T.jsx(cl,{source:t}),T.jsx(uh,{onClick:()=>void cy(e,null),title:d(`remove_this_rule`),type:`button`,children:T.jsx(v,{size:12})})]})]},e)),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`add_a_rule`)}),T.jsx(B,{children:d(`extension_and_the_icon_to_draw_for_it`)})]}),T.jsxs(L,{children:[T.jsx(lp,{onChange:e=>_e(e.target.value),placeholder:`.psd`,spellCheck:!1,value:me}),T.jsxs(pp,{children:[T.jsx(uh,{onClick:()=>st(e=>!e),title:d(`choose_the_icon`),type:`button`,children:T.jsx(cl,{source:et})}),it&&T.jsx(pr,{allowDefault:!1,onClose:()=>st(!1),onPick:e=>{rt(e??`file`),st(!1)},value:et})]}),T.jsx(uh,{onClick:()=>void l2(),title:d(`add_the_rule`),type:`button`,children:T.jsx(ur,{size:13})})]})]})]})]}),T.jsxs(M,{ref:Q(`folder-index`),children:[T.jsx(j,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>J({id:`folder-index`,label:`folder_index`})}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),T.jsx(B,{children:d(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),T.jsx(U,{$on:g?.writeDirectoryIndex??C().writeDirectoryIndex,disabled:!g,onClick:()=>void $({writeDirectoryIndex:!g?.writeDirectoryIndex}),type:`button`,children:T.jsx(W,{})})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`folder_size_lifetime`)}),T.jsx(B,{children:d(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),T.jsx(L,{children:T.jsx(lp,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:g?.directoryIndexSizeDays??C().directoryIndexSizeDays})})]}),T.jsxs(_l,{children:[T.jsxs(eu,{children:[T.jsx(R,{children:d(`directory_index_blacklist`)}),T.jsx(B,{children:d(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),T.jsx(lm,{children:(g?.directoryIndexBlacklist??[]).map(e=>T.jsxs(um,{children:[T.jsx(dm,{"aria-label":d(`directory_index_blacklist_rule`),onBlur:g0,onChange:t=>ml({from:e,value:t.target.value}),onFocus:()=>ml({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),g0()):e.key===`Escape`&&ml(null)},spellCheck:!1,value:(dl?.from===e?dl.value:e)??``}),T.jsx(tn,{onClick:()=>tv(e),title:d(`remove`),type:`button`,children:T.jsx(v,{size:10})})]},e))}),T.jsxs(pm,{children:[T.jsx(mm,{"aria-label":d(`directory_index_blacklist_rule`),onChange:e=>nf(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),_0())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:tf}),T.jsxs(x,{onClick:_0,type:`button`,children:[T.jsx(ur,{size:13}),d(`add_the_rule`)]})]}),T.jsxs(fm,{children:[T.jsxs(x,{onClick:nv,type:`button`,children:[T.jsx(h,{size:13}),d(`restore_defaults`)]}),T.jsxs(x,{onClick:()=>void ev(),type:`button`,children:[T.jsx(gn,{size:13}),d(`add_folder_2`)]})]})]})]}),!(g?.writeDirectoryIndex??C().writeDirectoryIndex)&&T.jsx(_n,{lineHeight:1.6,padding:`9px 11px`,size:11,children:function(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}(d,e?.platform)})]}),T.jsxs(M,{ref:Q(`files`),children:[T.jsx(j,{note:`what_the_listings_include`,title:`files`}),T.jsxs(N,{children:[T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`show_hidden_files`)}),T.jsxs(B,{children:[d(Z?`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`:`toggles_ordinary_hidden_files_for_this_session`),m?.overridden&&T.jsx(ip,{disabled:se,onClick:()=>void ry(null),type:`button`,children:d(`follow_system`)})]})]}),T.jsxs(L,{children:[T.jsx(cp,{$on:m?.showHidden??!1,children:m?.overridden?sl(d,m.showHidden):d(`follow_system`)}),T.jsx(U,{$on:m?.showHidden??!1,disabled:!m||se,onClick:()=>void ry(!(m?.showHidden??!1)),title:d(`show_hidden_files`),type:`button`,children:T.jsx(W,{})})]})]}),T.jsxs(F,{children:[T.jsxs(I,{children:[T.jsx(R,{children:d(`treat_dotfiles_as_hidden`)}),T.jsx(B,{children:d(`hide_files_and_folders_whose_names_start_with_a_dot`)})]}),T.jsx(L,{children:T.jsx(U,{$on:g?.hideDotfiles??C().hideDotfiles,disabled:!g,onClick:()=>void $({hideDotfiles:!(g?.hideDotfiles??C().hideDotfiles)}),title:d(`treat_dotfiles_as_hidden`),type:`button`,children:T.jsx(W,{})})})]}),Z&&T.jsxs(F,{children:[T.jsx(R,{children:d(`protected_operating_system_files`)}),T.jsx(H,{children:sl(d,m?.showSystem)})]})]}),Z&&T.jsx(dh,{children:d(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),T.jsxs(hu,{onClick:()=>_s(!0),type:`button`,children:[T.jsx(o,{size:13}),d(`open_source_attribution`)]})]}),T.jsxs(gu,{"aria-label":d(`settings_sections`),onWheel:e0,ref:r1,children:[T.jsx(_u,{children:d(`sections`)}),T.jsx(ed,{children:A.map(({id:e,label:t})=>T.jsxs(td,{$active:rg===e,"data-section":e,onClick:()=>g1(e),type:`button`,children:[T.jsx(gl,{children:rl[t]}),T.jsx(`span`,{children:d(t)})]},e))}),T.jsx(nd,{children:d(`changes_are_saved_as_you_make_them`)})]}),gs&&T.jsx(w.Suspense,{fallback:null,children:T.jsx(lc,{onClose:()=>_s(!1)})}),tg&&T.jsx(hr,{confirmLabel:d(`restore_defaults`),message:d(`restore_section_to_its_defaults`,{section:d(tg.label)}),onCancel:()=>J(null),onConfirm:()=>{let e=tg;J(null),t0(e.id)},open:!0,title:d(`restore_defaults`)}),q&&rs.createPortal(T.jsx(ad,{children:T.jsxs(od,{"aria-modal":`true`,role:`dialog`,children:[T.jsxs(sd,{children:[T.jsx(`h2`,{children:d(`software_update`)}),T.jsx(`p`,{children:G?.latest?d(`version_version`,{version:G.latest}):d(`preparing_the_update`)})]}),T.jsx(cd,{children:d(`changelog`)}),q.changelog?T.jsx(ld,{onClick:dd,children:T.jsx(n,{source:q.changelog})}):T.jsx(ud,{children:q.phase===`changelog`?d(`loading_the_changelog`):d(`the_changelog_could_not_be_loaded`)}),T.jsxs(fd,{children:[T.jsx(`span`,{children:id(q,d)}),T.jsx(`span`,{children:(u=q).total>0?`${ir(u.downloaded)} / ${ir(u.total)}`:u.downloaded>0?ir(u.downloaded):``})]}),T.jsx(pd,{children:T.jsx(md,{$percent:Math.max(0,Math.min(100,q.percent))})}),q.error&&T.jsx(V,{children:q.error}),T.jsxs(hd,{children:[(q.phase===`changelog`||q.phase===`downloading`)&&T.jsxs(K,{onClick:()=>void uv(),type:`button`,children:[T.jsx(v,{size:13}),d(`cancel`)]}),q.phase===`ready`&&T.jsxs(K,{onClick:()=>void dv(),type:`button`,children:[T.jsx(ae,{size:13}),d(`install_update`)]}),q.phase===`installing`&&T.jsxs(K,{disabled:!0,type:`button`,children:[T.jsx(h,{size:13}),d(`installing`)]}),(q.phase===`ready`||q.phase===`error`||q.phase===`cancelled`||q.phase===`installing`)&&T.jsxs(K,{onClick:()=>eg(null),type:`button`,children:[T.jsx(v,{size:13}),d(`close`)]})]})]})}),document.body)]}):null}function ol({approvalMinutes:e,denialSeconds:n}){let r=ge(),[i,a]=w.useState([]),[o,s]=w.useState(!1),[c,l]=w.useState(()=>Date.now());w.useEffect(()=>{let e=window.setInterval(()=>{document.hidden||l(Date.now())},1e3);return()=>window.clearInterval(e)},[]),w.useEffect(()=>{let e=()=>void sa().then(a,()=>a([]));if(e(),S.available)return S.on(t=>{t.type===`share.devices.changed`&&e()})},[]),w.useEffect(()=>{i.some(e=>e.expiresAt>0&&e.expiresAt<=c)&&sa().then(a,()=>void 0)},[c,i]);let ee=e=>{let t=Math.max(0,Math.ceil((e-c)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},te=async(e,t,n)=>{s(!0);try{a(await la(e,t,n))}finally{s(!1)}},ne=async()=>{if(window.confirm(r(`share_access_clear_devices_confirm`))){s(!0);try{a(await _a())}finally{s(!1)}}},u=async e=>{s(!0);try{a(await ro(e))}finally{s(!1)}},d=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_allowed`)} · ${r(`share_access_expired`)}`:r(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${r(`share_access_denied`)} · ${r(`share_access_expired`)}`:r(`share_access_denied`),f=i.filter(e=>e.state===`allowed`||e.state===`denied`),p=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return T.jsxs(ef,{children:[f.length>0&&T.jsxs(nf,{children:[T.jsxs(cf,{children:[r(`devices`),` · `,f.length]}),T.jsx(of,{disabled:o,onClick:()=>void ne(),title:r(`share_access_clear_devices`),type:`button`,children:T.jsx(t,{size:13})})]}),f.length===0&&T.jsx(tf,{children:r(`share_access_no_devices`)}),f.map(i=>T.jsxs(rf,{children:[T.jsxs(sf,{children:[T.jsx(P,{children:i.name||i.address||i.id}),T.jsxs(cf,{children:[i.address,i.address?` · `:``,r(`share_access_last_seen`),`: `,new Date(i.lastSeen).toLocaleString()]}),T.jsxs(cf,{title:p(i),children:[d(i),` · `,i.expiresAt===0?r(`share_access_forever`):r(`share_access_expires_in`,{time:ee(i.expiresAt)})]})]}),T.jsxs(af,{children:[T.jsx(fe,{disabled:o,onChange:e=>{let[t,n]=e.split(`:`);te(i.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:r(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:r(`share_access_allow_forever`)},{value:`denied:timed`,label:r(`share_access_denied_for_seconds`,{seconds:n})},{value:`denied:forever`,label:r(`share_access_block_forever`)}],value:i.state===`allowed`?i.expiresAt===0?`allowed:forever`:`allowed:timed`:i.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),T.jsx(of,{disabled:o,onClick:()=>void u(i.id),title:r(`remove`),type:`button`,children:T.jsx(t,{size:13})})]})]},i.id))]})}function sl(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function cl({source:e}){let t=ea(e.startsWith(`file:`)?e.slice(5):null);return T.jsx(q,{children:t?T.jsx(`img`,{alt:``,height:16,src:t,width:16}):T.jsx(fi,{name:e,size:16})})}function ll({path:e,active:t,onSelect:n,onRemove:r}){let i=ge(),a=f(e),o=_i(a?null:e),s=a?e:o,c=m(e.split(/[?#]/)[0]);return T.jsxs(im,{children:[T.jsxs(rm,{$active:t,onClick:n,title:e,type:`button`,children:[s&&(c?T.jsx(`video`,{muted:!0,preload:`metadata`,src:`${s}#t=0.5`}):T.jsx(`img`,{alt:``,src:s})),c&&T.jsx(om,{children:T.jsx(fn,{size:11})})]}),T.jsx(am,{onClick:r,title:i(`remove`),type:`button`,children:T.jsx(v,{size:9})})]})}function ul({value:e,options:t,onChange:n,disabled:r}){let i=ge(),[a,o]=w.useState(null),s=w.useRef(null);return w.useEffect(()=>{if(!a)return;let e=()=>o(null),t=t=>{let n=t.target;n instanceof Node&&s.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[a]),T.jsxs(T.Fragment,{children:[T.jsxs(G,{"aria-expanded":a!==null,"aria-haspopup":`listbox`,disabled:r,onClick:()=>{if(a){o(null);return}let e=s.current?.getBoundingClientRect();e&&o({left:e.left,top:e.bottom+4,width:e.width})},ref:s,type:`button`,children:[T.jsx(`span`,{children:dl(i,e)}),T.jsx(up,{children:T.jsx(de,{size:11})})]}),a&&rs.createPortal(T.jsx(dp,{"data-language-menu":`true`,role:`listbox`,style:{left:a.left,minWidth:a.width,top:a.top},children:t.map(t=>T.jsxs(fp,{$active:t===e,"aria-selected":t===e,onClick:()=>{n(t),o(null)},role:`option`,type:`button`,children:[T.jsx(`span`,{children:dl(i,t)}),t===e&&T.jsx(ce,{size:11})]},t))}),document.body)]})}function dl(e,t){return t===el?e(`system_default`):tl[t]??t}function j({title:e,note:t,global:n=!1,onReset:r}){let i=ge();return T.jsxs(ml,{children:[T.jsxs(`h2`,{children:[T.jsx(gl,{children:rl[e]}),i(e),n&&T.jsx(b,{})]}),t&&T.jsx(`p`,{children:i(t)}),r&&T.jsx(hl,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:T.jsx(h,{size:12})})]})}var fl=p.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,pl=p.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,M=p.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,ml=p.header`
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
`,hl=p.button`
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
`,gl=p.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,N=p.div`
    display: flex;
    flex-direction: column;
    ${nr}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,_l=p.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,eu=p.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,tu=p.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,nu=p.button`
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
`,ru=p.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,iu=p.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,au=p.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,ou=p.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,su=p.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,cu=p.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,lu=p.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,uu=p.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,du=p(tn)`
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
`,fu=p.button`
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
`,pu=p.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,mu=p(e)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,hu=p.button`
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
`,gu=p.nav`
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
`,_u=p.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${st}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,ed=p.div`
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
`,td=p.button`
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

    ${({$active:e})=>e&&ut`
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
`,nd=p.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function rd(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function id(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}var ad=p.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,od=p.div`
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
`,sd=p.div`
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
`,cd=p.span`
    margin-top: 4px;
    ${st}
`,ld=p.div`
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
`,ud=p.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function dd(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),mt(t.href))}var fd=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,pd=p.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,md=p.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,hd=p.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,gd=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,_d=p.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,ef=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,tf=p.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,nf=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,rf=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,af=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,of=p(tn)`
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
`,sf=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,P=p.span`
    color: var(--text-primary);
    font-size: 12px;
`,cf=p.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,lf=p(e)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,uf=p(e)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,df=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,ff=p.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`,pf=p.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,mf=p.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,hf=p.span`
    padding: 4px 0;
    color: var(--text-muted);
    font-size: 10.5px;
`,gf=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,_f=p.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 2px;
    min-width: 0;
`,ep=p.span`
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 11px;
    overflow-wrap: anywhere;
`,tp=p.span`
    color: var(--text-muted);
    font-size: 10px;
`,np=p(tn)`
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
`,rp=p.div`
    padding: 8px 16px;
    border-top: 1px solid var(--border-color);
`,F=p.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,I=p.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,L=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,R=p.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,z=p.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,B=p.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,V=p.span`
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
`,H=p.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ip=p.button`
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
`,ap=p(e)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,op=p(x)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,sp=p.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,cp=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,U=p.button`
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
`,W=p.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,lp=p(e)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,G=p.button`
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
`,up=p.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,dp=p.div`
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
`,fp=p.button`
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
`,pp=p.span`
    position: relative;
    display: inline-flex;
`,mp=p.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,hp=p.button`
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
`,gp=p(it)`
    width: 150px;
`,_p=p.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,em=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,tm=p.span`
    ${st}
    letter-spacing: 0.1em;
`,nm=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,rm=p.button`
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
`,im=p.div`
    position: relative;
    width: 102px;
    height: 58px;
`,am=p.button`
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
`,om=p.span`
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
`,sm=p.button`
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
`,cm=p.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,lm=p.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,um=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,dm=p.input`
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
`,fm=p.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,pm=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,mm=p(pe)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,hm=p.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,gm=p.button`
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
`,_m=p(e)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,eh=p.div`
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
`,th=p.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,nh=p.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,rh=p.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,ih=p.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,ah=p.button`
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
`,oh=p.button`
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
`,sh=p.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,ch=p.button`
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
`,lh=p.span`
    font-size: 10px;
    color: #fbbf24;
`,K=p(x)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,uh=p.button`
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
`,q=p.span`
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
`,dh=p.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,fh=p.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,ph=p.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,mh=p.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${et}
`,hh=p.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,gh=p.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,_h=p.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{al as SettingsView};