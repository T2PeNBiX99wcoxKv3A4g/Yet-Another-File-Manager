const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AttributionDialog-D7urfxsj.js","assets/panel-BdA7hLwv.js","assets/scrollbars-D4kNL76V.js","assets/scrollbars-BTXygTQ6.css","assets/dialog-BBMOFDvk.js"])))=>i.map(i=>d[i]);
import{Bt as e,D as t,Dt as n,F as r,G as i,Gt as a,Ht as o,It as s,J as c,Jt as l,Kt as ee,L as u,Nt as te,O as ne,Qt as re,Rt as ie,St as d,T as ae,Tt as f,Ut as oe,V as se,Vt as ce,Wt as le,Xt as ue,Y as de,Yt as fe,Z as pe,_n as me,bn as p,cn as he,ct as ge,fn as m,ft as _e,gn as h,hn as g,it as ve,k as ye,ln as be,lt as xe,mt as Se,ot as Ce,pt as we,q as Te,qt as Ee,r as _,s as De,sn as Oe,st as ke,t as Ae,ut as je,v as Me,vt as Ne,wt as v,xt as Pe,yt as Fe}from"./panel-BdA7hLwv.js";import{Ct as Ie,Et as Le,Ft as Re,It as ze,J as y,K as Be,Ot as b,Vt as Ve,W as He,Wt as Ue,X as We,Xt as Ge,Y as Ke,_t as qe,at as Je,d as Ye,ft as x,gt as Xe,i as S,jt as Ze,lt as Qe,mt as $e,nt as C,o as et,pt as tt,s as nt,tt as rt,ut as it,vt as at,y as ot}from"./scrollbars-D4kNL76V.js";import{B as st,G as ct,H as lt,J as ut,P as dt,R as w,U as ft,V as pt,Z as mt,ct as ht,d as gt,i as _t,lt as vt,nt as yt,q as bt,z as xt}from"./files-D0g_vQf7.js";import{A as St,C as Ct,F as wt,I as Tt,L as Et,M as Dt,N as Ot,P as kt,a as At,b as jt,d as Mt,i as Nt,j as Pt,k as Ft,t as It,x as Lt,y as Rt}from"./main-BRw7PA5U.js";import{A as zt,B as Bt,F as Vt,I as Ht,J as Ut,K as Wt,M as Gt,P as Kt,V as qt,W as Jt,X as Yt,Y as Xt,a as Zt,b as Qt,c as $t,g as en,h as tn,i as nn,j as rn,l as an,n as on,v as sn,x as cn}from"./share-BF-RMWd3.js";import{t as ln}from"./textSearch-DRrkhTD1.js";var T=p(me(),1),un=Ge();async function dn(){return m.available?(await m.request(`app.tags`)).tags:[]}async function fn(e){return!m.available||!e?!1:(await m.request(`app.tags.delete`,{name:e})).ok}async function pn(e,t){return!m.available||!e?[]:(await m.request(`app.tags.create`,{name:e,color:t})).tags}async function mn(e,t){return!m.available||!e?!1:(await m.request(`app.tags.color`,{name:e,color:t})).ok}async function hn(e,t){return!m.available||!e||!t?!1:(await m.request(`app.tags.rename`,{oldName:e,newName:t})).ok}var E=be(),D=[{id:`minutes`,label:`minutes`,minutes:1},{id:`hours`,label:`hours`,minutes:60},{id:`days`,label:`days`,minutes:1440},{id:`weeks`,label:`weeks`,minutes:10080},{id:`years`,label:`years`,minutes:525600}],gn=5256e3,O=1;function _n({minutes:e,disabled:t,onChange:n}){let r=he(),[i,a]=(0,T.useState)(()=>vn(e)),[o,s]=(0,T.useState)(()=>yn(e,vn(e))),[c,l]=(0,T.useState)(!1);(0,T.useEffect)(()=>{if(c)return;let t=vn(e);a(t),s(yn(e,t))},[e,c]);let ee=(e,t)=>{let r=Number.parseInt(t,10);!Number.isFinite(r)||r<1||n(Math.min(gn,Math.max(O,r*e.minutes)))};return(0,E.jsxs)(bn,{children:[(0,E.jsx)(xn,{"aria-label":r(`switch_to_the_full_time_after`),disabled:t,max:Math.floor(gn/i.minutes),min:1,onBlur:()=>l(!1),onChange:e=>{s(e.target.value),ee(i,e.target.value)},onFocus:()=>l(!0),type:`number`,value:o}),(0,E.jsx)(He,{disabled:t,onChange:e=>{let t=D.find(t=>t.id===e)??D[0],n=Math.max(1,(Number.parseInt(o,10)||1)*i.minutes),r=String(Math.max(1,Math.round(n/t.minutes)));a(t),s(r),ee(t,r)},options:D.map(e=>({value:e.id,label:r(e.label)})),value:i.id,width:92})]})}function vn(e){for(let t=D.length-1;t>=0;t--)if(e%D[t].minutes===0)return D[t];return D[0]}function yn(e,t){return String(Math.max(1,Math.round(e/t.minutes)))}var bn=h.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,xn=h(y)`
    width: 72px;
    font-size: 12px;
`;function Sn({value:e,fonts:n,defaultLabel:r,sample:i,disabled:a,onChange:o}){let s=he(),[c,l]=(0,T.useState)(null),[ee,u]=(0,T.useState)(``),te=(0,T.useRef)(null),ne=(0,T.useRef)(null),re=(0,T.useMemo)(()=>{let e=ee.trim().toLowerCase();return e.length===0?n:n.filter(t=>t.toLowerCase().includes(e))},[n,ee]);x(te,()=>l(null),{enabled:c!==null,escape:!0,keep:[`[data-font-menu]`],resize:!0,capture:!0}),(0,T.useEffect)(()=>{c&&ne.current?.focus()},[c]);let ie=()=>{if(c){l(null);return}let e=te.current?.getBoundingClientRect();if(!e)return;u(``);let t=window.innerHeight-e.bottom-16,n=t<280&&e.top>t;l({left:e.left,width:Math.max(e.width,280),top:n?Math.max(8,e.top-340):e.bottom+4,maxHeight:n?Math.min(340,e.top-12):Math.min(420,t)})},d=e=>{o(e),l(null)};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(Cn,{"aria-expanded":c!==null,"aria-haspopup":`listbox`,disabled:a,onClick:ie,ref:te,type:`button`,children:[(0,E.jsx)(wn,{style:e?{fontFamily:`"${e}"`}:void 0,children:e??r}),(0,E.jsx)(Tn,{children:`▾`})]}),c&&(0,un.createPortal)((0,E.jsxs)(En,{"data-font-menu":`true`,role:`listbox`,style:{left:c.left,maxHeight:c.maxHeight,top:c.top,width:c.width},children:[(0,E.jsxs)(Dn,{children:[(0,E.jsx)(f,{size:12}),(0,E.jsx)(k,{onChange:e=>u(e.target.value),placeholder:s(`filter_fonts`),ref:ne,value:ee})]}),(0,E.jsxs)(On,{children:[(0,E.jsxs)(kn,{$active:!e,"aria-selected":!e,onClick:()=>d(null),role:`option`,type:`button`,children:[(0,E.jsxs)(An,{children:[r,` `,(0,E.jsx)(Mn,{children:s(`default_2`)})]}),!e&&(0,E.jsx)(t,{size:11})]}),re.map(n=>(0,E.jsxs)(kn,{$active:e===n,"aria-selected":e===n,onClick:()=>d(n),role:`option`,type:`button`,children:[(0,E.jsxs)(A,{children:[(0,E.jsx)(An,{children:n}),(0,E.jsx)(jn,{style:{fontFamily:`"${n}"`},children:i})]}),e===n&&(0,E.jsx)(t,{size:11})]},n)),re.length===0&&(0,E.jsx)(Nn,{children:s(`no_matching_font`)})]})]}),document.body)]})}var Cn=h.button`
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
`,wn=h.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Tn=h.span`
    flex-shrink: 0;
    color: var(--text-muted);
    font-size: 10px;
`,En=h.div`
    position: fixed;
    z-index: 4200;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-secondary);
    box-shadow: var(--shadow-menu);
    ${De}
`,Dn=h.div`
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
    padding: 7px 9px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-muted);
`,k=h.input`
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
`,On=h.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
    overflow-y: auto;
    padding: 4px;
`,kn=h.button`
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
`,A=h.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,An=h.span`
    overflow: hidden;
    font-size: 11.5px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,jn=h.span`
    overflow: hidden;
    color: var(--text-muted);
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
`,Mn=h.span`
    color: var(--text-muted);
    font-size: 10px;
`,Nn=h.span`
    padding: 10px;
    color: var(--text-muted);
    font-size: 11px;
    text-align: center;
`,Pn=(0,T.lazy)(()=>It(()=>import(`./AttributionDialog-D7urfxsj.js`).then(e=>({default:e.AttributionDialog})),__vite__mapDeps([0,1,2,3,4]))),Fn=new Set([`systemIcons`,`customFolderIcons`,`extensionIcons`]),In=[{id:`goBack`,label:`back`,note:`goes_to_the_previous_folder_in_this_tab`},{id:`goForward`,label:`forward`,note:`goes_to_the_next_folder_in_this_tab`},{id:`goUp`,label:`up_one_level`,note:`opens_the_folder_that_contains_the_current_one`},{id:`home`,label:`home_folder`,note:`jumps_to_the_user_s_home_folder`},{id:`find`,label:`search`,note:`opens_the_floating_search_box_typing_a_letter_in_a_folder_opens_it_too`},{id:`location`,label:`edit_location`,note:`turns_the_breadcrumbs_into_an_editable_path`},{id:`closeTab`,label:`close_tab`,note:`closes_the_tab_that_is_open`},{id:`newTab`,label:`new_tab`,note:`opens_the_overview_in_a_new_tab`},{id:`reopenTab`,label:`reopen_closed_tab`,note:`brings_back_the_tab_you_closed_last_folder_and_all`},{id:`nextTab`,label:`next_tab`,note:`cycles_to_the_next_tab`},{id:`previousTab`,label:`previous_tab`,note:`cycles_to_the_previous_tab`},{id:`copy`,label:`copy`,note:`copies_the_selection_so_it_can_be_pasted_elsewhere`},{id:`duplicate`,label:`duplicate`,note:`makes_a_copy_of_the_selection_in_this_folder_with_a_new_name`},{id:`cut`,label:`cut`,note:`moves_the_selection_on_the_next_paste`},{id:`paste`,label:`paste`,note:`copies_or_moves_the_clipboard_s_files_into_the_current_folder`},{id:`undo`,label:`undo`,note:`undoes_the_last_file_operation_in_this_session`},{id:`redo`,label:`redo`,note:`repeats_the_operation_that_was_just_undone`},{id:`delete`,label:`move_to_the_recycle_bin`,note:`moves_the_selection_to_the_recycle_bin`},{id:`deletePermanently`,label:`delete_permanently`,note:`deletes_the_selection_without_the_recycle_bin`},{id:`rename`,label:`rename`,note:`renames_the_single_selected_entry`},{id:`selectAll`,label:`select_all`,note:`selects_every_entry_in_the_current_folder`},{id:`invertSelection`,label:`invert_selection`,note:`selects_everything_that_is_not_selected`},{id:`open`,label:`open`,note:`opens_the_selected_folder_or_file`},{id:`newFolder`,label:`new_folder`,note:`creates_a_folder_in_the_current_directory`},{id:`properties`,label:`properties`,note:`opens_the_shell_properties_sheet`},{id:`iconsView`,label:`icons_view`,note:`switches_the_folder_to_the_grid_view`},{id:`detailsView`,label:`details_view`,note:`switches_the_folder_to_the_list_view`},{id:`terminal`,label:`open_terminal`,note:`opens_a_terminal_in_the_current_folder`},{id:`hidden`,label:`show_hidden_files`,note:`toggles_ordinary_hidden_files_for_this_session`},{id:`splitView`,label:`split_view`,note:`shows_the_next_file_tab_beside_the_current_one`},{id:`overview`,label:`overview`,note:`opens_the_overview_page`},{id:`recycleBin`,label:`recycle_bin`,note:`opens_the_recycle_bin_page`},{id:`gallery`,label:`gallery`,note:`opens_the_gallery_page`},{id:`settings`,label:`settings`,note:`opens_the_settings_page`},{id:`sidebar`,label:`focus_sidebar`,note:`hands_the_keyboard_to_the_sidebar_the_arrow_keys_then_walk_its_entries`},{id:`statusCenter`,label:`status_center`,note:`opens_the_panel_of_running_and_finished_operations`},{id:`historyPanel`,label:`history`,note:`opens_the_undo_history_of_this_session`},{id:`sharePanel`,label:`share`,note:`opens_the_folders_this_device_shares`},{id:`closedTabsPanel`,label:`recently_closed_tabs`,note:`opens_the_list_of_recently_closed_tabs`},{id:`viewMenu`,label:`view`,note:`opens_the_view_menu_of_the_current_folder`},{id:`fileTray`,label:`file_tray`,note:`shows_or_hides_the_file_tray`},{id:`detailsPanel`,label:`details_panel`,note:`shows_or_hides_the_details_panel`},{id:`openInNewTab`,label:`open_in_a_new_tab`,note:`hold_this_while_clicking_a_folder`}],Ln=`globalHotkey`,Rn=[...In,{id:Ln,label:`global_hotkey`,note:`brings_the_window_forward_from_anywhere_while_the_app_is_running_empty_means_no_global_shortcut`}],zn=`en`,Bn=[{id:`system`,label:`follow_system`},{id:`light`,label:`light`},{id:`dark`,label:`dark`}],Vn=[{id:`system`,label:`system`},{id:`24`,label:`k_24_hour`},{id:`12`,label:`k_12_hour`},{id:`custom`,label:`custom`}],Hn=new Date(2026,10,5,16,8).getTime(),Un=`system`,Wn={en:`English`,"zh-CN":`简体中文`,"zh-TW":`繁體中文`,ja:`日本語`},j=[{id:`application`,label:`application`},{id:`share-access`,label:`share_access`},{id:`startup`,label:`startup`},{id:`fonts`,label:`fonts`},{id:`time`,label:`time_format`},{id:`updates`,label:`updates`},{id:`colors`,label:`colors`},{id:`background`,label:`background`},{id:`safety`,label:`safety`},{id:`tags`,label:`tags`},{id:`files-view`,label:`files_view`},{id:`context-menu`,label:`context_menu`},{id:`shortcuts`,label:`shortcuts`},{id:`memory`,label:`memory`},{id:`overview`,label:`overview`},{id:`gallery`,label:`gallery`},{id:`icons`,label:`icons`},{id:`extension-icons`,label:`icons_by_extension`},{id:`folder-index`,label:`folder_index`},{id:`files`,label:`files`}],Gn={application:(0,E.jsx)(pe,{size:13}),share_access:(0,E.jsx)(n,{size:13}),startup:(0,E.jsx)(Pe,{size:13}),fonts:(0,E.jsx)(de,{size:13}),time_format:(0,E.jsx)(ye,{size:13}),updates:(0,E.jsx)(v,{size:13}),colors:(0,E.jsx)(Se,{size:13}),background:(0,E.jsx)(Fe,{size:13}),safety:(0,E.jsx)(xe,{size:13}),tags:(0,E.jsx)(te,{size:13}),files_view:(0,E.jsx)(ge,{size:13}),context_menu:(0,E.jsx)(je,{size:13}),shortcuts:(0,E.jsx)(Ce,{size:13}),memory:(0,E.jsx)(u,{size:13}),overview:(0,E.jsx)(_e,{size:13}),gallery:(0,E.jsx)(ae,{size:13}),icons:(0,E.jsx)(ve,{size:13}),icons_by_extension:(0,E.jsx)(Te,{size:13}),folder_index:(0,E.jsx)(we,{size:13}),files:(0,E.jsx)(i,{size:13})},Kn={application:[`language`,`pickerWindowWidth`,`pickerWindowHeight`,`sharePortMode`,`sharePort`,`linkPathMode`,`restoreTabs`,`systemPropertiesSheet`],"share-access":[`shareAccessEnabled`,`shareApprovalMinutes`,`shareDenialSeconds`,`shareHttps`],startup:[`startHidden`],fonts:[`fonts`],time:[`timeFormat`,`timeFormatPattern`,`relativeTime`,`relativeTimeWindowMinutes`],colors:[`accentColor`,`secondaryColor`,`themeMode`,`themePresets`],background:[`backgroundSource`,`backgroundCustom`,`backgroundBlur`,`backgroundSaturation`,`backgroundBrightness`,`backgroundLooks`],safety:[`protectedPaths`,`deleteDelaySeconds`],"files-view":[`defaultView`,`showCheckboxes`,`openOnSingleClick`,`confirmDelete`,`previewVideoAudio`,`previewVideoAutoplay`,`previewAudioAutoplay`,`trayAutoShow`,`conflictNameStyle`,`conflictDefaultAction`,`conflictRememberChoice`,`extractNestedArchives`,`deleteNestedArchives`,`extractInPlace`],"context-menu":[`contextMenuHidden`],shortcuts:[`shortcuts`,`globalHotkey`],overview:[`recentLimit`],memory:[`memoryAutoTrim`,`memoryTrimThresholdMb`,`memoryTrimIntervalSeconds`,`memoryTrimOnTray`],gallery:[`galleryRoots`],icons:[`systemIcons`,`customFolderIcons`],"extension-icons":[`extensionIcons`],"folder-index":[`writeDirectoryIndex`,`directoryIndexSizeDays`,`directoryIndexBlacklist`]};function qn({appInfo:n,focusSection:i,onSettingsChanged:u,find:te,onSearchMatches:ae}){let f=he(),[de,me]=(0,T.useState)([]),[p,ge]=(0,T.useState)(null),[m,_e]=(0,T.useState)(!1),[h,g]=(0,T.useState)(null),ve=re(qe(h?.themeMode)),[ye,be]=(0,T.useState)(``),[xe,Se]=(0,T.useState)(`file`),[Ce,Te]=(0,T.useState)(!1),[_,De]=(0,T.useState)(null),[Ae,je]=(0,T.useState)(!1),[Fe,ze]=(0,T.useState)(Ft),[y,Be]=(0,T.useState)(!1),[Ge,Ke]=(0,T.useState)(null),[x,it]=(0,T.useState)(null),[ht,vt]=(0,T.useState)(null),[It,Ht]=(0,T.useState)(!1),[tn,an]=(0,T.useState)(null),[on,sn]=(0,T.useState)(!1),[D,gn]=(0,T.useState)(null),[O,vn]=(0,T.useState)(null),[yn,bn]=(0,T.useState)(``),[xn,Cn]=(0,T.useState)(!1),[wn,Tn]=(0,T.useState)([]),[En,Dn]=(0,T.useState)(null),[k,On]=(0,T.useState)(!1),[kn,A]=(0,T.useState)(null),[An,jn]=(0,T.useState)(``),[Mn,Nn]=(0,T.useState)(Rt),[In,Wn]=(0,T.useState)(null),[qn,tr]=(0,T.useState)(null),[ir,ar]=(0,T.useState)(``),[Gr,Kr]=(0,T.useState)(``),[qr,Jr]=(0,T.useState)(null),[Yr,Xr]=(0,T.useState)({}),[F,Zr]=(0,T.useState)(null),[I,oi]=(0,T.useState)(null),[si,ci]=(0,T.useState)(!1),[li,yi]=(0,T.useState)(null),[q,Ui]=(0,T.useState)(null),[Zi,Y]=(0,T.useState)(null),Qi=(0,T.useRef)(!1),[$i,ea]=(0,T.useState)(j[0].id),[ta,na]=(0,T.useState)([]),[ra,ia]=(0,T.useState)(null),[aa,oa]=(0,T.useState)(``),[sa,ca]=(0,T.useState)(!1),[la,ua]=(0,T.useState)(null),[da,fa]=(0,T.useState)(null),[pa,ma]=(0,T.useState)(``),[ha,ga]=(0,T.useState)(null),[_a,va]=(0,T.useState)(null),[ya,ba]=(0,T.useState)(null),[xa,Sa]=(0,T.useState)(!1),[Ca,wa]=(0,T.useState)(``),Ta=(0,T.useRef)(null),Ea=(0,T.useRef)({}),X=h?.defaultView??_t(),Da=h?.themePresets??[],Z=n?.platform===`windows`,Oa=new Set(h?.contextMenuHidden??[]),ka=rn(Z),Aa=ka.filter(e=>e.scope!==`folder`&&!Oa.has(e.id)),ja=Z?x?x.registered&&x.pathMatches:!1:h?.archiveHandler??w().archiveHandler,Ma=x?.registered??h?.archiveHandler??w().archiveHandler,Na=Z?ht?ht.registered&&ht.pathMatches:!1:h?.defaultFileManager??w().defaultFileManager,Pa=Z?Fe.registered&&Fe.pathMatches:h?.linksEnabled??w().linksEnabled;ln(Ta,te??null,`section`,ae??(()=>void 0),[h]),(0,T.useEffect)(()=>{let e=Ta.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect().top;if(e.scrollTop+e.clientHeight>=e.scrollHeight-8){ea(j[j.length-1].id);return}let n=t+110,r=j[0].id;for(let{id:e}of j){let t=Ea.current[e];t&&t.getBoundingClientRect().top<=n&&(r=e)}ea(r)};return t(),e.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t)}},[]);let Q=e=>t=>{Ea.current[e]=t},Fa=(0,T.useRef)(null),Ia=(0,T.useRef)(null),La=(0,T.useRef)(0),Ra=()=>{if(La.current!==0)return;let e=()=>{let t=Ta.current;if(!t||!Ia.current){La.current=0;return}let n=Math.min(Ia.current.top,t.scrollHeight-t.clientHeight),r=n-t.scrollTop;if(Math.abs(r)<.5){t.scrollTo({top:n,behavior:`instant`}),Ia.current=null,La.current=0;return}let i=Math.min(Math.abs(r)*.2,140);t.scrollTo({top:t.scrollTop+Math.sign(r)*i,behavior:`instant`}),La.current=requestAnimationFrame(e)};La.current=requestAnimationFrame(e)},za=e=>{let t=Ta.current,n=Ea.current[e];t&&n&&(Ia.current={index:j.findIndex(t=>t.id===e),top:t.scrollTop+n.getBoundingClientRect().top-t.getBoundingClientRect().top},ea(e),Ra())};(0,T.useEffect)(()=>{let e=Fa.current,t=e?.querySelector(`[data-section="${$i}"]`);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.top<n.top?e.scrollTop+=r.top-n.top-6:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom+6)},[$i]),(0,T.useEffect)(()=>{let e=Ta.current;if(!e)return;let t=()=>{Ia.current=null};return e.addEventListener(`wheel`,t,{passive:!0}),e.addEventListener(`pointerdown`,t,{passive:!0}),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,t),cancelAnimationFrame(La.current)}},[]);let Ba=(0,T.useRef)(0),Va=e=>{let t=Math.sign(e.deltaY);if(t===0)return;let n=e.deltaMode!==0||Math.abs(e.deltaY)>=50,r=performance.now();if(!n&&r<Ba.current)return;Ba.current=r+220;let i=Ia.current?.index??j.findIndex(e=>e.id===$i),a=Math.min(Math.max((i<0?0:i)+t,0),j.length-1);a!==(i<0?0:i)&&za(j[a].id)};(0,T.useEffect)(()=>{i&&za(i)},[i]),(0,T.useEffect)(()=>{Oe().then(e=>me(e.available),()=>me([]))},[]),(0,T.useEffect)(()=>{At().then(na,()=>na([]))},[]),(0,T.useEffect)(()=>{Dt().then(va,()=>va(null))},[]),(0,T.useEffect)(()=>{o().then(oi,()=>void 0)},[]),(0,T.useEffect)(()=>{gt().then(ge,()=>ge(null)),ft().then(g,()=>g(null)),Pt().then(ze,()=>ze(Ft)),xt().then(it,()=>it(null)),st().then(vt,()=>vt(null)),dn().then(Tn,()=>Tn([]))},[]),(0,T.useEffect)(()=>{let e=()=>{document.hidden||St().then(De,()=>De(null))};e();let t=setInterval(e,4e3);return()=>clearInterval(t)},[]);let $=async e=>{if(!h)return;let t={...h,...e},n=Object.keys(e);n.every(e=>t[e]===h[e])||(g(t),n.some(e=>Fn.has(e)&&t[e]!==h[e])&&yt(),g(await bt(t)),u())},Ha=async e=>{if(!h)return;if(e===`startup`){await qo(`none`),await $({startHidden:!1});return}let t=Kn[e];if(!t?.length)return;let n=await lt(),r=Object.fromEntries(t.map(e=>[e,n[e]]));await $(r)},Ua=e=>e?h?.backgroundLooks[e]??null:null,Wa=e=>{let t=Ua(e);return{backgroundBlur:t?.blur??0,backgroundSaturation:t?.saturation??100,backgroundBrightness:t?.brightness??100}},Ga=e=>{let t={...e.backgroundLooks},n=e.backgroundSource;return n?e.backgroundBlur===0&&e.backgroundSaturation===100&&e.backgroundBrightness===100?(delete t[n],t):(t[n]={blur:e.backgroundBlur,saturation:e.backgroundSaturation,brightness:e.backgroundBrightness},t):t},Ka=e=>{h&&$({backgroundSource:e,backgroundLooks:Ga(h),...Wa(e)})},qa=e=>{h&&$({...e,backgroundLooks:Ga({...h,...e})})},Ja=()=>{if(!h)return;let e={...h.backgroundLooks};h.backgroundSource&&delete e[h.backgroundSource],$({backgroundBlur:0,backgroundSaturation:100,backgroundBrightness:100,backgroundLooks:e})},Ya=async e=>{let t=await Kt(e);if(!t||!h)return;let n=h.backgroundCustom,r=`file:${t}`;await $({backgroundCustom:n.includes(t)?n:[...n,t],backgroundSource:r,backgroundLooks:Ga(h),...Wa(r)})},Xa=async()=>{let e=Ca.trim();if(!h||!Re(e))return;let t=h.backgroundCustom,n=`url:${e}`;wa(``),await $({backgroundCustom:t.includes(e)?t:[...t,e],backgroundSource:n,backgroundLooks:Ga(h),...Wa(n)})},Za=e=>{if(!h)return;let t=h.backgroundSource,n=t===`file:${e}`||t===`url:${e}`||t===e;$({backgroundCustom:h.backgroundCustom.filter(t=>t!==e),...n?{backgroundSource:null,backgroundLooks:Ga(h),...Wa(null)}:{}})},Qa=async()=>{if(!h)return;let e=await Vt();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;h.protectedPaths.includes(r)||await $({protectedPaths:[...h.protectedPaths,r]})},$a=()=>{let e=ir.trim();h&&e&&!h.protectedPaths.includes(e)&&(ar(``),$({protectedPaths:[...h.protectedPaths,e]}))},eo=()=>{if(!h||!In)return;let e=In.value.trim(),t=In.from;Wn(null),e.length!==0&&e!==t&&$({protectedPaths:h.protectedPaths.map(n=>n===t?e:n)})},to=e=>{h&&$({protectedPaths:h.protectedPaths.filter(t=>t!==e)})},no=async()=>{let e=await pt();e.length>0&&await $({protectedPaths:e})},ro=()=>{if(!h||!qn)return;let e=qn.value.trim(),t=qn.from;tr(null),e&&e!==t&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.map(n=>n===t?e:n)})},io=()=>{let e=Gr.trim();h&&e&&!h.directoryIndexBlacklist.includes(e)&&(Kr(``),$({directoryIndexBlacklist:[...h.directoryIndexBlacklist,e]}))},ao=async()=>{if(!h)return;let e=await Vt();if(!e)return;let t=n?.platform===`windows`?`\\`:`/`,r=`${e.replace(/[\\/]+$/,``)}${t}**`;h.directoryIndexBlacklist.includes(r)||await $({directoryIndexBlacklist:[...h.directoryIndexBlacklist,r]})},oo=e=>{h&&$({directoryIndexBlacklist:h.directoryIndexBlacklist.filter(t=>t!==e)})},so=async()=>{let e=await lt();$({directoryIndexBlacklist:e.directoryIndexBlacklist})},co=()=>{if(!h||qr===null)return;let e=qr.trim()||w().timeFormatPattern;Jr(null),e!==h.timeFormatPattern&&$({timeFormatPattern:e})},lo=Xe(h?.accentColor,tt),uo=Xe(h?.secondaryColor,$e),fo=(e,t)=>{h&&(Lt(e),Lt(t),$({accentColor:e,secondaryColor:t}))},po=async()=>{ci(!0),yi(null);try{oi(await ce())}catch{yi(f(`could_not_check_for_updates`))}finally{ci(!1)}},mo=async()=>{Qi.current=!1,yi(null),Ui({phase:`changelog`,changelog:``,downloaded:0,total:0,percent:0});try{let e=await fe();e.ok||ho(e.error??``)}catch(e){ho(Le(e))}},ho=e=>Ui(t=>t&&{...t,phase:`error`,error:e}),go=()=>{Ui(null),e().catch(e=>yi(Le(e)))},_o=async()=>{Ui(e=>e&&{...e,phase:`installing`});try{let e=await oe();e.ok||ho(e.error??f(`the_update_failed`))}catch(e){ho(Le(e))}};(0,T.useEffect)(()=>a(e=>Ui(t=>t&&{...t,phase:e.phase,downloaded:e.downloaded,total:e.total,percent:e.percent,error:e.error??t.error})),[]),(0,T.useEffect)(()=>le(e=>Ui(t=>t&&{...t,changelog:e.text})),[]),(0,T.useEffect)(()=>{q?.phase!==`ready`||Qi.current||(Qi.current=!0,_o())},[q?.phase]);let vo=async()=>{if(!h||!F)return;let e=F.name.trim()||`${F.accent.toUpperCase()} / ${F.secondary.toUpperCase()}`,t=[...h.themePresets,{name:e,accent:F.accent,secondary:F.secondary}];Zr(null),await $({themePresets:t})},yo=async e=>{h&&await $({themePresets:h.themePresets.filter((t,n)=>n!==e)})},bo=async()=>{let e=An.trim();if(e&&!k){On(!0),A(null);try{Tn(await pn(e,Mn)),jn(``)}catch{A(f(`could_not_add_the_tag`))}finally{On(!1)}}},xo=async(e,t)=>{Tn(n=>n.map(n=>n.name===e?{...n,color:t}:n)),await mn(e,t)||A(f(`could_not_change_the_tag_s_color`))},So=async e=>{if(k)return;On(!0),A(null);let t=await fn(e);Tn(await dn()),t||A(`"${e}" is still used by a folder whose index could not be updated.`),On(!1)},Co=async()=>{let e=En;if(!e||k)return;let t=e.value.trim();t.length===0||t===e.name?Dn(null):(On(!0),A(null),await hn(e.name,t)?(Tn(await dn()),Dn(null)):A(`Could not rename "${e.name}".`),On(!1))},wo=async e=>{let t=new Set(X.columns??_t().columns??[]);t.has(e)?t.delete(e):t.add(e);let n=ot.map(e=>e.id).filter(e=>t.has(e));t.has(`linkTarget`)&&n.push(`linkTarget`),await $({defaultView:{...X,columns:n}})},To=async e=>{if(!h)return;let t=h.contextMenuHidden.includes(e)?h.contextMenuHidden.filter(t=>t!==e):[...h.contextMenuHidden,e];await $({contextMenuHidden:t})},Eo=async()=>{if(y)return;let e=!Pa;Be(!0),Ke(null);try{let t=await wt(e),n=t.registered&&t.pathMatches;ze(t),g(e=>e&&{...e,linksEnabled:n}),u(),n!==e&&Ke(e?`Windows did not accept the registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{Ke(`The request to Windows failed. Try again.`)}finally{Be(!1)}},Do=async e=>{if(!m){_e(!0);try{ge(await dt(e)),u()}finally{_e(!1)}}},Oo=async()=>{if(on||!h)return;let e=!Na;sn(!0),gn(null);try{let t=await ut(e);vt(t);let n=Z?t.registered&&t.pathMatches:e;g(e=>e&&{...e,defaultFileManager:n}),u(),Z&&n!==e&&gn(e?`Windows did not accept the folder registration. Try again.`:`The registration is still there. Try turning it off again.`)}catch{gn(`The request to Windows failed. Try again.`)}finally{sn(!1)}},ko=async()=>{if(!It){Ht(!0),an(null);try{let e=await ct();it(e);let t=e.registered&&e.pathMatches;g(e=>e&&{...e,archiveHandler:t}),u(),t||an(`Windows did not accept the archive registration. Try again.`)}catch{an(`The request to Windows failed. Try again.`)}finally{Ht(!1)}}},Ao=async()=>{if(!It){Ht(!0),an(null);try{let e=await mt();it(e),g(e=>e&&{...e,archiveHandler:!1}),u(),e.registered&&an(`The registration is still there. Try turning it off again.`)}catch{an(`The request to Windows failed. Try again.`)}finally{Ht(!1)}}},jo=async(e,t)=>{if(!h)return;let n={...h.extensionIcons};t===null?delete n[e]:n[e]=t,await $({extensionIcons:n})};(0,T.useEffect)(()=>{nn().then(ua,()=>void 0)},[]);let Mo=Wt(h?.shortcuts),No=e=>e===Ln?Ut(h?.globalHotkey):Mo[e],Po=(0,T.useMemo)(()=>{let e=new Map;for(let{id:t}of Rn)for(let n of t===Ln?Ut(h?.globalHotkey):Mo[t]){let r=e.get(n)??[];r.push(t),e.set(n,r)}return e},[Mo,h?.globalHotkey]),Fo=e=>{let t=new Set;for(let n of No(e))for(let r of Po.get(n)??[]){if(r===e)continue;let n=Rn.find(e=>e.id===r);n&&t.add(f(n.label))}return[...t]},Io=(e,t)=>{$(e===Ln?{globalHotkey:t.length>0?Xt(t):null}:{shortcuts:{...h?.shortcuts,[e]:Xt(t)}})},Lo=(e,t)=>{let n=[...No(e)];n.splice(t,1),Io(e,n)};(0,T.useEffect)(()=>{if(!O)return;let e=e=>[`control`,`alt`,`shift`,`meta`].includes(e.toLowerCase()),t=e=>{let t=[...No(O.action)];O.index>=0?t[O.index]=e:t.includes(e)||t.push(e),vn(null),bn(``),Io(O.action,t)},n=n=>{if(n.preventDefault(),n.stopPropagation(),n.key===`Escape`){vn(null),bn(``);return}if(e(n.key)){O.action===`openInNewTab`?t(Bt(n)):bn(Bt(n));return}let r=Bt(n);r&&t(r)},r=t=>{e(t.key)&&bn(``)};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,r,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,r,!0)}},[O,h]);let Ro=async e=>{await $({recentLimit:Math.min(Math.max(e,0),50)})},zo=(e,t)=>{let n=t??Yr[e];if(n===void 0)return;let r=Number(n),i=e===`width`?{pickerWindowWidth:Math.min(4e3,Math.max(640,Number.isFinite(r)&&r>0?r:1200))}:{pickerWindowHeight:Math.min(3e3,Math.max(400,Number.isFinite(r)&&r>0?r:800))};Xr(t=>({...t,[e]:void 0})),$(i)},Bo=async e=>{let t=Number(e.trim()),n=Number.isFinite(t)&&t>=1&&t<=65535?Math.round(t):null;ia(null),await $({sharePortMode:`custom`,sharePort:n}),await cn(n,`custom`)},Vo=async e=>{let t=e===`custom`,n=t?h?.sharePort??w().sharePort:null;await $({sharePortMode:t?`custom`:`random`,sharePort:n}),await cn(n,t?`custom`:`random`)};(0,T.useEffect)(()=>{Zt().then(ca,()=>void 0)},[]);let Ho=async()=>{aa.length!==0&&(ca(await Qt(aa)),oa(``))},Uo=async()=>{ca(await Qt(null))},Wo=async()=>{let e=await Kt([`.pfx`,`.p12`]);e&&(fa(e),ma(``),ga(null))},Go=async()=>{if(da)try{ua(await $t(da,pa.length>0?pa:null)),fa(null),ma(``),ga(null)}catch(e){ga(Le(e))}},Ko=async()=>{try{ua(await en()),ga(null)}catch(e){ga(Le(e))}},qo=async e=>{let t=e===`shortcut`||e===`task`?e:`none`;Sa(!0),ba(null);try{let e=await Tt(t);va(e),ba(e.error),e.error||await $({startupMode:t})}finally{Sa(!1)}},Jo=async e=>{await $({galleryRoots:e.length>0?e:null})},Yo=async()=>{let e=await Vt(),t=h?.galleryRoots??[];e&&!t.some(t=>t.toLowerCase()===e.toLowerCase())&&await Jo([...t,e])},Xo=async()=>{let e=ye.trim().toLowerCase();!e||!e.startsWith(`.`)||e.length<2||(await jo(e,xe),be(``))},Zo=async(e,t)=>{let n={...h?.fonts};t?n[e]=t:delete n[e],await $({fonts:n})};return h?(0,E.jsxs)(nr,{children:[(0,E.jsxs)(rr,{ref:Ta,children:[(0,E.jsxs)(N,{ref:Q(`application`),children:[(0,E.jsx)(M,{note:`the_build_its_yafm_links_and_what_reopens_at_launch`,title:`application`,onReset:()=>Y({id:`application`,label:`application`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:f(`version`)}),(0,E.jsx)(W,{children:n?`v${n.version}`:`—`})]}),(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:f(`platform`)}),(0,E.jsx)(W,{children:n?.platform??`—`})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`language`)}),(0,E.jsx)(H,{children:f(`the_language_the_interface_uses_english_is_the_default_the_system_option_follows_the_operating_system`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(er,{disabled:!h,onChange:e=>void $({language:e}),options:[Un,...de.length>0?de:[zn]],value:h?.language??zn})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`picker_window_size`)}),(0,E.jsx)(H,{children:f(`the_size_the_folder_and_file_picker_opens_at_width_and_height_are_in_pixels`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>zo(`width`,e.currentTarget.value),onChange:e=>Xr(t=>({...t,width:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Yr.width??String(h?.pickerWindowWidth??w().pickerWindowWidth)}),(0,E.jsx)(W,{children:`×`}),(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>zo(`height`,e.currentTarget.value),onChange:e=>Xr(t=>({...t,height:e.target.value.replace(/\D/g,``)})),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},value:Yr.height??String(h?.pickerWindowHeight??w().pickerWindowHeight)})]})]}),Z&&(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`windows_properties`)}),(0,E.jsx)(H,{children:f(`properties_opens_the_windows_page_with_its_security_and_details_tabs_instead_of_the_page_built_into_the_app`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(G,{$on:h?.systemPropertiesSheet??w().systemPropertiesSheet,disabled:!h,onClick:()=>void $({systemPropertiesSheet:!h?.systemPropertiesSheet}),type:`button`,children:(0,E.jsx)(K,{})})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`web_server_port`)}),(0,E.jsx)(H,{children:f(`random_asks_the_operating_system_for_one_free_port_when_the_first_web_share_starts_and_every_web_share_keeps_using_it_custom_always_tries_the_port_below`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(He,{disabled:!h,onChange:e=>void Vo(e),options:[{value:`random`,label:f(`random`)},{value:`custom`,label:f(`custom_port`)}],value:h?.sharePortMode??w().sharePortMode,width:160})})]}),h?.sharePortMode===`custom`&&(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`custom_port`)}),(0,E.jsx)(H,{children:f(`a_number_from_1_to_65535_if_it_is_already_in_use_the_app_asks_for_a_free_port_instead`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(ai,{inputMode:`numeric`,onBlur:e=>void Bo(e.currentTarget.value),onChange:e=>ia(e.target.value.replace(/\D/g,``)),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur()},placeholder:`8080`,value:ra??(h?.sharePort?String(h.sharePort):``)})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`link_paths`)}),(0,E.jsx)(H,{children:f(`relative_links_keep_working_when_the_link_and_its_target_move_together_absolute_links_always_store_the_full_target_path`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(He,{disabled:!h,onChange:e=>void $({linkPathMode:e}),options:[{value:`relative`,label:f(`relative`)},{value:`absolute`,label:f(`absolute`)}],value:h?.linkPathMode??w().linkPathMode,width:160})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`open_yafm_links`)}),(0,E.jsx)(H,{children:f(`registers_this_app_for_yafm_links_for_the_current_user_only_turning_it_on_writes_this_copy_s_path_starting_the_app_never_touches_the_registry`)}),Fe.registered&&!Fe.pathMatches&&(0,E.jsx)(U,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:Fe.registeredPath??`?`})}),Ge&&(0,E.jsx)(U,{children:Ge})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ii,{$on:Pa,children:f(Pa?`active`:`off`)}),(0,E.jsx)(G,{$on:Pa,disabled:y,onClick:()=>void Eo(),title:f(Pa?`stop_opening_yafm_links`:`open_yafm_links_with_this_app`),type:`button`,children:(0,E.jsx)(K,{})})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`use_as_the_default_file_manager`)}),(0,E.jsx)(H,{children:f(`registers_this_app_for_folder_opens_on_this_account_explorer_stays_available_from_the_context_menu_on_linux_this_sets_the_inode_directory_default`)}),ht?.registered&&!ht.pathMatches&&(0,E.jsx)(U,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:ht.registeredPath??`?`})}),D&&(0,E.jsx)(U,{children:D})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ii,{$on:Na,children:f(Na?`active`:`off`)}),(0,E.jsx)(G,{$on:Na,disabled:!h||on,onClick:()=>void Oo(),title:f(Na?`stop_using_this_app_for_folders`:`use_this_app_for_folders`),type:`button`,children:(0,E.jsx)(K,{})})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`open_archives_with_this_app`)}),(0,E.jsx)(H,{children:f(`registers_this_app_for_zip_7z_rar_tar_and_the_other_archive_types_on_this_account_so_double_clicking_one_shows_it_as_a_folder_here_windows_may_still_ask_once_which_app_to_use`)}),(0,E.jsx)(H,{children:f(`when_this_is_off_opening_an_archive_uses_the_system_s_default_application_instead`)}),x?.registered&&!x.pathMatches&&(0,E.jsx)(U,{children:f(`the_registered_path_points_to_path_register_again_to_use_this_build`,{path:x.registeredPath??`?`})}),tn&&(0,E.jsx)(U,{children:tn})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ii,{$on:ja,children:f(ja?`active`:`off`)}),(0,E.jsxs)(J,{disabled:!h||It||ja,onClick:()=>void ko(),type:`button`,children:[(0,E.jsx)(Me,{size:13}),f(`register`)]}),n?.platform===`windows`&&(0,E.jsxs)(J,{onClick:()=>void l(`ms-settings:defaultapps`),type:`button`,children:[(0,E.jsx)(pe,{size:13}),f(`default_apps`)]}),(0,E.jsxs)(ni,{disabled:!h||It||!Ma,onClick:()=>void Ao(),type:`button`,children:[(0,E.jsx)(r,{size:13}),f(`unregister`)]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`reopen_the_tabs_that_were_open`)}),(0,E.jsx)(H,{children:f(`keeps_the_tabs_and_the_folder_each_one_shows_so_they_come_back_after_a_restart_a_folder_passed_on_the_command_line_takes_over_instead`)})]}),(0,E.jsx)(G,{$on:h?.restoreTabs??w().restoreTabs,disabled:!h,onClick:()=>void $({restoreTabs:!h?.restoreTabs}),type:`button`,children:(0,E.jsx)(K,{})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`share-access`),children:[(0,E.jsx)(M,{note:`share_access_note`,title:`share_access`,onReset:()=>Y({id:`share-access`,label:`share_access`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`share_access_require_approval`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`share_access_note`)})]}),(0,E.jsx)(G,{$on:h?.shareAccessEnabled??w().shareAccessEnabled,disabled:!h,onClick:()=>void $({shareAccessEnabled:!(h?.shareAccessEnabled??w().shareAccessEnabled)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsx)(R,{children:(0,E.jsx)(B,{children:f(`share_access_approval_minutes`)})}),(0,E.jsx)(z,{children:(0,E.jsx)(Qr,{max:1440,min:1,onChange:e=>void $({shareApprovalMinutes:Math.min(1440,Math.max(1,Number(e.target.value)||60))}),type:`number`,value:h?.shareApprovalMinutes??w().shareApprovalMinutes})})]}),(0,E.jsxs)(L,{children:[(0,E.jsx)(R,{children:(0,E.jsx)(B,{children:f(`share_access_denial_seconds`)})}),(0,E.jsx)(z,{children:(0,E.jsx)(Qr,{max:3600,min:1,onChange:e=>void $({shareDenialSeconds:Math.min(3600,Math.max(1,Number(e.target.value)||10))}),type:`number`,value:h?.shareDenialSeconds??w().shareDenialSeconds})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(V,{children:(0,E.jsx)(B,{children:f(`password`)})}),(0,E.jsx)(H,{children:f(`share_access_password_note`)}),sa&&(0,E.jsx)(H,{children:f(`share_access_password_is_set`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)($r,{autoComplete:`new-password`,onChange:e=>oa(e.target.value),placeholder:f(`password`),type:`password`,value:aa}),(0,E.jsxs)(J,{disabled:aa.length===0,onClick:()=>void Ho(),type:`button`,children:[(0,E.jsx)(t,{size:13}),f(`save`)]}),sa&&(0,E.jsxs)(ni,{onClick:()=>void Uo(),type:`button`,children:[(0,E.jsx)(r,{size:13}),f(`clear`)]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`share_access_https`)}),(0,E.jsx)(H,{children:f(`share_access_https_note`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ii,{$on:h?.shareHttps??w().shareHttps,children:h?.shareHttps?f(`active`):f(`off`)}),(0,E.jsx)(G,{$on:h?.shareHttps??w().shareHttps,disabled:!h,onClick:()=>void $({shareHttps:!(h?.shareHttps??w().shareHttps)}),title:h?.shareHttps?f(`share_access_https_off`):f(`share_access_https_on`),type:`button`,children:(0,E.jsx)(K,{})})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`share_access_certificate`)}),(0,E.jsx)(H,{children:la?`${la.subject} · ${f(`share_access_expires`)}: ${new Date(la.expiresAt).toLocaleString()}`:f(`share_access_certificate_self_signed`)}),la&&(0,E.jsx)(H,{children:la.selfSigned?f(`share_access_certificate_self_signed`):f(`share_access_certificate_imported`)}),ha&&(0,E.jsx)(U,{children:ha})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(C,{onClick:()=>void Wo(),type:`button`,children:f(`share_access_import_certificate`)}),(0,E.jsx)(C,{onClick:()=>void Ko(),type:`button`,children:f(`share_access_reset_certificate`)})]})]}),da&&(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`password`)}),(0,E.jsx)(H,{children:da})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)($r,{autoComplete:`off`,onChange:e=>ma(e.target.value),placeholder:f(`password`),type:`password`,value:pa}),(0,E.jsx)(C,{onClick:()=>void Go(),type:`button`,children:f(`ok`)}),(0,E.jsx)(C,{onClick:()=>fa(null),type:`button`,children:f(`cancel`)})]})]}),(0,E.jsx)(L,{children:(0,E.jsxs)(R,{children:[(0,E.jsx)(V,{children:(0,E.jsx)(B,{children:f(`devices`)})}),(0,E.jsx)(H,{children:f(`share_access_devices_note`)})]})}),(0,E.jsx)(Jn,{approvalMinutes:h?.shareApprovalMinutes??w().shareApprovalMinutes,denialSeconds:h?.shareDenialSeconds??w().shareDenialSeconds})]})]}),(0,E.jsxs)(N,{ref:Q(`startup`),children:[(0,E.jsx)(M,{note:`how_the_app_joins_your_login_session_and_whether_it_opens_quietly_in_the_tray`,title:`startup`,onReset:()=>Y({id:`startup`,label:`startup`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`start_with_the_computer`)}),(0,E.jsx)(H,{children:f(`a_shortcut_uses_the_startup_folder_or_xdg_autostart_a_task_uses_task_scheduler_or_a_systemd_user_service_which_starts_earlier_and_is_usually_faster`)}),ya&&(0,E.jsx)(U,{children:ya}),_a&&!_a.supported&&(0,E.jsx)(U,{children:f(`this_platform_cannot_create_a_per_user_startup_entry`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(He,{disabled:!h||xa||_a!==null&&!_a.supported,onChange:e=>void qo(e),options:[{value:`none`,label:f(`none`)},{value:`shortcut`,label:f(`shortcut`)},{value:`task`,label:f(`scheduled_task`)}],value:_a?.mode??h?.startupMode??w().startupMode,width:170})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`start_hidden_in_the_tray`)}),(0,E.jsx)(H,{children:f(`launch_straight_to_the_tray_icon_instead_of_showing_the_window_the_tray_menu_opens_it_again`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(G,{$on:h?.startHidden??w().startHidden,disabled:!h,onClick:()=>void $({startHidden:!h?.startHidden}),type:`button`,children:(0,E.jsx)(K,{})})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`fonts`),children:[(0,E.jsx)(M,{note:`choose_the_font_each_part_of_the_interface_uses_every_font_installed_on_this_system_is_listed_each_one_drawn_in_its_own_face`,title:`fonts`,onReset:()=>Y({id:`fonts`,label:`fonts`})}),(0,E.jsxs)(P,{children:[Nt.map(e=>(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(e.label)}),(0,E.jsx)(H,{children:f(`falls_back_to_font_until_another_family_is_chosen`,{font:f(e.fallback)})})]}),(0,E.jsx)(z,{children:(0,E.jsx)(Sn,{defaultLabel:f(e.fallback),disabled:!h,fonts:ta,onChange:t=>void Zo(e.id,t),sample:e.sample,value:h?.fonts?.[e.id]??null})})]},e.id)),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`reset`)}),(0,E.jsx)(H,{children:f(`back_to_the_app_s_built_in_font_for_every_role`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(J,{onClick:()=>void $({fonts:{}}),type:`button`,children:[(0,E.jsx)(v,{size:13}),f(`reset`)]})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`time`),children:[(0,E.jsx)(M,{note:`every_timestamp_in_the_interface_uses_this_format_follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`,title:`time_format`,onReset:()=>Y({id:`time`,label:`time_format`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(B,{children:f(`format`)}),(0,E.jsx)(H,{children:f(`follow_the_system_force_24_hour_or_12_hour_time_or_define_your_own_pattern`)})]}),(0,E.jsx)(ki,{children:Vn.map(e=>(0,E.jsx)(Ai,{$active:(h?.timeFormat??w().timeFormat)===e.id,onClick:()=>void $({timeFormat:e.id}),type:`button`,children:f(e.label)},e.id))}),(h?.timeFormat??w().timeFormat)===`custom`&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(ji,{"aria-label":f(`pattern`),onBlur:co,onChange:e=>Jr(e.target.value),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),co()):e.key===`Escape`&&Jr(null)},spellCheck:!1,value:qr??h?.timeFormatPattern??w().timeFormatPattern}),(0,E.jsx)(H,{children:f(`tokens_yyyy_year_mm_month_dd_day_hh_24_hour_mm_minute_ss_second_hh_12_hour_and_a_am_pm_other_characters_are_copied`)})]}),(0,E.jsxs)(Mi,{children:[(0,E.jsx)(`span`,{children:f(`preview`)}),(0,E.jsx)(`code`,{children:Ze(Hn,h?.timeFormat,qr??h?.timeFormatPattern)})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`relative_times`)}),(0,E.jsx)(H,{children:f(`shows_recent_timestamps_as_seconds_and_minutes_ago_and_keeps_them_counting`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ii,{$on:h?.relativeTime??w().relativeTime,children:h?.relativeTime??w().relativeTime?f(`active`):f(`off`)}),(0,E.jsx)(G,{$on:h?.relativeTime??w().relativeTime,disabled:!h,onClick:()=>void $({relativeTime:!(h?.relativeTime??w().relativeTime)}),title:f(`show_recent_timestamps_as_seconds_and_minutes_ago`),type:`button`,children:(0,E.jsx)(K,{})})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`switch_to_the_full_time_after`)}),(0,E.jsx)(H,{children:f(`older_timestamps_use_the_format_above_instead_of_a_relative_one`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(_n,{disabled:!(h?.relativeTime??w().relativeTime),minutes:h?.relativeTimeWindowMinutes??w().relativeTimeWindowMinutes,onChange:e=>void $({relativeTimeWindowMinutes:e})})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`updates`),children:[(0,E.jsx)(M,{note:`the_running_build_and_the_newest_one_published`,title:`updates`}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:f(`current_version`)}),(0,E.jsx)(W,{children:n?`v${n.version}`:`—`})]}),(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:f(`latest_version`)}),(0,E.jsx)(W,{children:I?`v${I.latest}`:`—`})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:I?I.available?f(`version_version_is_available`,{version:I.latest}):f(`you_are_on_the_latest_version`):f(`not_checked_yet`)}),(0,E.jsx)(H,{children:I?.available?f(`the_installer_downloads_installs_itself_and_closes_the_app`):f(`reads_the_version_file_the_release_workflow_publishes`)})]}),(0,E.jsxs)(z,{children:[I?.available&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(J,{onClick:()=>void Ee(),type:`button`,children:[(0,E.jsx)(ke,{size:13}),f(`open_release_page`)]}),Z&&(0,E.jsxs)(J,{disabled:q!==null,onClick:()=>void mo(),type:`button`,children:[(0,E.jsx)(se,{size:13}),f(`download_and_install`)]})]}),(0,E.jsxs)(J,{disabled:si||q!==null,onClick:()=>void po(),type:`button`,children:[(0,E.jsx)(v,{size:13}),f(si?`checking`:`check_for_updates`)]}),(0,E.jsxs)(J,{onClick:()=>void ee(),type:`button`,children:[(0,E.jsx)(c,{size:13}),f(`open_log_folder`)]}),(0,E.jsxs)(J,{onClick:()=>void Ot(),type:`button`,children:[(0,E.jsx)(c,{size:13}),f(`open_crash_dumps`)]})]})]}),li&&(0,E.jsx)(L,{children:(0,E.jsx)(U,{children:li})})]})]}),(0,E.jsxs)(N,{ref:Q(`colors`),children:[(0,E.jsx)(M,{note:`the_accent_and_highlight_colours_the_whole_window_uses`,title:`colors`,onReset:()=>Y({id:`colors`,label:`colors`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(B,{children:f(`theme`)}),(0,E.jsx)(H,{children:f(`follow_the_operating_system_or_always_use_the_light_or_dark_palette`)})]}),(0,E.jsx)(ki,{children:Bn.map(e=>(0,E.jsx)(Ai,{$active:(h?.themeMode??w().themeMode)===e.id,onClick:()=>void $({themeMode:e.id}),type:`button`,children:f(e.label)},e.id))})]}),(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(B,{children:f(`presets`)}),(0,E.jsx)(H,{children:f(`one_click_changes_the_accent_and_the_highlight_together`)})]}),(0,E.jsxs)(lr,{children:[Ye.map(e=>(0,E.jsxs)(ur,{$on:lo.toLowerCase()===e.accent&&uo.toLowerCase()===e.secondary,onClick:()=>fo(e.accent,e.secondary),title:`${f(e.name)} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,E.jsxs)(dr,{$accent:e.accent,$secondary:e.secondary,children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:e.accent}}),(0,E.jsx)(hr,{style:{background:e.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(_r,{children:f(e.name)})]},e.name)),Da.map((e,t)=>(0,E.jsxs)(vr,{children:[(0,E.jsxs)(ur,{$on:lo.toLowerCase()===e.accent.toLowerCase()&&uo.toLowerCase()===e.secondary.toLowerCase(),onClick:()=>fo(e.accent,e.secondary),title:`${e.name} · ${e.accent} / ${e.secondary}`,type:`button`,children:[(0,E.jsxs)(dr,{$accent:e.accent,$secondary:e.secondary,children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:e.accent}}),(0,E.jsx)(hr,{style:{background:e.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(_r,{children:e.name})]}),(0,E.jsx)(yr,{onClick:()=>void yo(t),title:f(`remove_preset`),type:`button`,children:(0,E.jsx)(r,{size:9})})]},`${e.name}-${t}`)),F?(0,E.jsxs)(xr,{children:[(0,E.jsxs)(dr,{$accent:F.accent,$secondary:F.secondary,style:{width:68,height:42,flexShrink:0},children:[(0,E.jsx)(fr,{}),(0,E.jsx)(pr,{}),(0,E.jsx)(mr,{style:{background:F.accent}}),(0,E.jsx)(hr,{style:{background:F.secondary}}),(0,E.jsx)(gr,{})]}),(0,E.jsx)(Sr,{autoFocus:!0,maxLength:24,onChange:e=>Zr({...F,name:e.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),vo()):e.key===`Escape`&&(e.preventDefault(),Zr(null))},placeholder:f(`preset_name`),spellCheck:!1,value:F.name}),(0,E.jsxs)(C,{onClick:()=>void vo(),type:`button`,children:[(0,E.jsx)(t,{size:13}),f(`save`)]}),(0,E.jsxs)(C,{onClick:()=>Zr(null),type:`button`,children:[(0,E.jsx)(r,{size:13}),f(`cancel`)]})]}):(0,E.jsxs)(br,{disabled:!h,onClick:()=>Zr({name:``,accent:lo,secondary:uo}),title:f(`save_the_current_colours_as_a_preset`),type:`button`,children:[(0,E.jsx)(d,{size:12}),f(`add_preset`)]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`accent_color`)}),(0,E.jsx)(H,{children:f(`buttons_selections_focus_rings_and_active_navigation`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(jt,{ariaLabel:f(`accent_color`),disabled:!h,variant:`well`,value:lo,onChange:e=>void $({accentColor:e})}),(0,E.jsx)(ri,{children:lo.toUpperCase()})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`secondary_color`)}),(0,E.jsx)(H,{children:f(`gradients_highlights_and_the_second_end_of_the_accent_ramp`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(jt,{ariaLabel:f(`secondary_color`),disabled:!h,variant:`well`,value:uo,onChange:e=>void $({secondaryColor:e})}),(0,E.jsx)(ri,{children:uo.toUpperCase()})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`reset_colors`)}),(0,E.jsx)(H,{children:f(`returns_the_interface_to_the_default_blue_and_indigo_theme`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(C,{disabled:!h,onClick:()=>{Lt(lo),Lt(uo),$({accentColor:null,secondaryColor:null})},type:`button`,children:[(0,E.jsx)(v,{size:13}),f(`reset`)]})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`background`),children:[(0,E.jsx)(M,{note:`a_picture_or_video_behind_the_whole_window_from_the_title_bar_to_the_bottom`,title:`background`,onReset:()=>Y({id:`background`,label:`background`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(B,{children:f(`wallpaper`)}),(0,E.jsx)(H,{children:f(`none_keeps_the_normal_dark_surface_every_built_in_concept_comes_in_the_app_s_colour_presets_your_own_pictures_sv_gs_and_videos_are_kept_in_the_gallery`)})]}),(0,E.jsx)(_i,{children:(0,E.jsx)(vi,{$active:!h?.backgroundSource,onClick:()=>Ka(null),title:f(`none`),type:`button`,children:(0,E.jsx)(Si,{children:f(`none`)})})}),(0,E.jsxs)(mi,{children:[et.map(e=>(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:f(e.name)}),(0,E.jsx)(_i,{children:e.variants.map(t=>(0,E.jsx)(vi,{$active:h?.backgroundSource===t.id,onClick:()=>Ka(t.id),title:`${f(e.name)} · ${f(t.preset)}`,type:`button`,children:(0,E.jsx)(`img`,{alt:``,src:ve===`light`?t.lightUrl:t.url})},t.id))})]},e.id)),(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:f(`motion`)}),(0,E.jsx)(_i,{children:nt.map(e=>(0,E.jsxs)(vi,{$active:h?.backgroundSource===e.id,onClick:()=>Ka(e.id),title:f(e.name),type:`button`,children:[(0,E.jsx)(`img`,{alt:``,src:e.poster}),(0,E.jsx)(bi,{children:(0,E.jsx)(ie,{size:11})})]},e.id))})]}),(0,E.jsxs)(hi,{children:[(0,E.jsx)(gi,{children:f(`custom`)}),(0,E.jsxs)(_i,{children:[(h?.backgroundCustom??[]).map(e=>(0,E.jsx)($n,{active:h?.backgroundSource===`file:${e}`||h?.backgroundSource===`url:${e}`||h?.backgroundSource===e,onRemove:()=>Za(e),onSelect:()=>Ka(Re(e)?`url:${e}`:`file:${e}`),path:e},e)),(0,E.jsxs)(xi,{onClick:()=>void Ya(at),type:`button`,children:[(0,E.jsx)(d,{size:12}),f(`image_2`)]}),(0,E.jsxs)(xi,{onClick:()=>void Ya([`.mp4`,`.webm`,`.mkv`,`.mov`,`.m4v`,`.avi`,`.wmv`,`.ogv`]),type:`button`,children:[(0,E.jsx)(d,{size:12}),f(`video`)]})]})]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`image_or_video_url`)}),(0,E.jsx)(H,{children:f(`paste_a_direct_http_s_link_the_picture_or_video_is_loaded_from_the_network_each_time_the_window_starts`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ai,{onChange:e=>wa(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Xa()},placeholder:`https://…`,value:Ca}),(0,E.jsxs)(C,{disabled:!Re(Ca),onClick:()=>void Xa(),type:`button`,children:[(0,E.jsx)(d,{size:13}),f(`add`)]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:f(`blur`)}),(0,E.jsxs)(z,{children:[(0,E.jsx)(pi,{$fill:We(h?.backgroundBlur??w().backgroundBlur,0,40),max:40,min:0,onChange:e=>qa({backgroundBlur:Number(e.target.value)}),type:`range`,value:h?.backgroundBlur??w().backgroundBlur}),(0,E.jsxs)(W,{children:[h?.backgroundBlur??w().backgroundBlur,`px`]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:f(`saturation`)}),(0,E.jsxs)(z,{children:[(0,E.jsx)(pi,{$fill:We(h?.backgroundSaturation??w().backgroundSaturation,0,200),max:200,min:0,onChange:e=>qa({backgroundSaturation:Number(e.target.value)}),type:`range`,value:h?.backgroundSaturation??w().backgroundSaturation}),(0,E.jsxs)(W,{children:[h?.backgroundSaturation??w().backgroundSaturation,`%`]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:f(`brightness`)}),(0,E.jsxs)(z,{children:[(0,E.jsx)(pi,{$fill:We(h?.backgroundBrightness??w().backgroundBrightness,40,150),max:150,min:40,onChange:e=>qa({backgroundBrightness:Number(e.target.value)}),type:`range`,value:h?.backgroundBrightness??w().backgroundBrightness}),(0,E.jsxs)(W,{children:[h?.backgroundBrightness??w().backgroundBrightness,`%`]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`reset_the_look`)}),(0,E.jsx)(H,{children:f(`returns_this_background_to_the_default_blur_saturation_and_brightness`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(C,{disabled:!h||h.backgroundBlur===0&&h.backgroundSaturation===100&&h.backgroundBrightness===100&&!Ua(h.backgroundSource),onClick:Ja,type:`button`,children:[(0,E.jsx)(v,{size:13}),f(`reset`)]})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`safety`),children:[(0,E.jsx)(M,{note:`deleting_moving_renaming_or_writing_to_a_protected_folder_anything_inside_a_recursive_entry_or_a_folder_that_contains_one_always_waits_for_an_explicit_confirmation`,title:`safety`,onReset:()=>Y({id:`safety`,label:`safety`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(B,{children:f(`protected_folders`)}),(0,E.jsx)(H,{children:f(`rules_are_full_path_globs_stays_inside_one_name_crosses_folders_and_matches_one_character_a_rule_without_a_folder_part_such_as_log_applies_to_that_name_at_any_depth_vars_vars_and_are_expanded_first`)})]}),(0,E.jsx)(Ci,{children:(h?.protectedPaths??[]).map(e=>(0,E.jsxs)(wi,{children:[(0,E.jsx)(Ti,{"aria-label":f(`protected_path`),onBlur:eo,onChange:t=>Wn({from:e,value:t.target.value}),onFocus:()=>Wn({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),eo()):e.key===`Escape`&&Wn(null)},spellCheck:!1,value:(In?.from===e?In.value:e)??``}),(0,E.jsx)(rt,{onClick:()=>to(e),title:f(`remove`),type:`button`,children:(0,E.jsx)(r,{size:10})})]},e))}),(0,E.jsxs)(Di,{children:[(0,E.jsx)(Oi,{"aria-label":f(`new_protected_rule`),onChange:e=>ar(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),$a())},placeholder:`*.log`,spellCheck:!1,value:ir}),(0,E.jsxs)(C,{onClick:$a,type:`button`,children:[(0,E.jsx)(d,{size:13}),f(`add_the_rule`)]})]}),(0,E.jsxs)(Ei,{children:[(0,E.jsxs)(C,{onClick:()=>void no(),type:`button`,children:[(0,E.jsx)(v,{size:13}),f(`restore_defaults`)]}),(0,E.jsxs)(C,{onClick:()=>void Qa(),type:`button`,children:[(0,E.jsx)(c,{size:13}),f(`add_folder_2`)]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`confirmation_delay`)}),(0,E.jsx)(H,{children:f(`the_delete_button_in_the_protected_folder_dialog_stays_disabled_for_this_many_seconds_at_least_2`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(pi,{$fill:We(h?.deleteDelaySeconds??w().deleteDelaySeconds,2,30),max:30,min:2,onChange:e=>void $({deleteDelaySeconds:Number(e.target.value)}),type:`range`,value:h?.deleteDelaySeconds??w().deleteDelaySeconds}),(0,E.jsxs)(W,{children:[h?.deleteDelaySeconds??w().deleteDelaySeconds,`s`]})]})]})]})]}),(0,E.jsxs)(N,{ref:Q(`tags`),children:[(0,E.jsx)(M,{note:`every_tag_in_the_catalogue_add_rename_recolour_or_remove_them_here`,title:`tags`}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(jt,{ariaLabel:f(`color_of_the_new_tag`),value:Mn,onChange:Nn}),(0,E.jsx)(ai,{onChange:e=>jn(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),bo())},placeholder:f(`new_tag`),spellCheck:!1,value:An})]}),(0,E.jsx)(H,{children:f(`add_a_tag_here_it_is_available_in_every_folder`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(C,{disabled:k||An.trim().length===0,onClick:()=>void bo(),type:`button`,children:[(0,E.jsx)(d,{size:13}),f(`add`)]})})]}),kn&&(0,E.jsx)(L,{children:(0,E.jsx)(U,{children:kn})}),wn.length===0&&(0,E.jsx)(L,{children:(0,E.jsx)(H,{children:f(`no_tags_yet_add_one_below_it_is_available_in_every_folder`)})}),wn.map(e=>(0,E.jsx)(L,{children:En?.name===e.name?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(jt,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:k,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void xo(e.name,t)}),(0,E.jsx)(ti,{autoFocus:!0,disabled:k,onChange:t=>Dn({name:e.name,value:t.target.value}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),Co()):e.key===`Escape`&&(e.preventDefault(),Dn(null))},value:En.value})]}),(0,E.jsx)(H,{children:f(`press_enter_to_save_escape_to_cancel`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsxs)(C,{disabled:k,onClick:()=>void Co(),type:`button`,children:[(0,E.jsx)(t,{size:13}),f(`save`)]}),(0,E.jsxs)(C,{disabled:k,onClick:()=>Dn(null),type:`button`,children:[(0,E.jsx)(r,{size:13}),f(`cancel`)]})]})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(jt,{ariaLabel:f(`color_of_tag`,{tag:e.name}),disabled:k,title:f(`change_this_tag_s_color`),value:e.color??`#64748b`,onChange:t=>void xo(e.name,t)}),(0,E.jsx)(B,{children:e.name})]}),(0,E.jsx)(H,{children:Ve(f,e.folders,`used_in_1_folder_renaming_or_removing_it_updates_that_folder_s_index`,`used_in_count_folders_renaming_or_removing_it_updates_those_folders_indexes`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsxs)(C,{disabled:k,onClick:()=>Dn({name:e.name,value:e.name}),type:`button`,children:[(0,E.jsx)(Ne,{size:13}),f(`edit`)]}),(0,E.jsxs)(ni,{disabled:k,onClick:()=>void So(e.name),type:`button`,children:[(0,E.jsx)(s,{size:13}),f(`remove`)]})]})]})},e.name))]})]}),(0,E.jsxs)(N,{ref:Q(`files-view`),children:[(0,E.jsx)(M,{note:`the_defaults_every_folder_starts_with_a_folder_can_still_override_them`,title:`files_view`,global:!0,onReset:()=>Y({id:`files-view`,label:`files_view`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`default_view`)}),(0,E.jsx)(H,{children:f(`the_mode_every_folder_starts_with_a_folder_can_still_remember_its_own_list_or_grid_mode_from_the_title_bar`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(di,{children:[(0,E.jsx)(fi,{$on:X.mode===`list`,onClick:()=>void $({defaultView:{...X,mode:`list`}}),type:`button`,children:f(`list`)}),(0,E.jsx)(fi,{$on:X.mode===`grid`,onClick:()=>void $({defaultView:{...X,mode:`grid`}}),type:`button`,children:f(`grid`)})]})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`list_icon_size`)}),(0,E.jsx)(H,{children:f(`the_icon_in_the_list_rows`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(pi,{$fill:We(X.iconSize,16,48),max:48,min:16,onChange:e=>void $({defaultView:{...X,iconSize:Number(e.target.value)}}),step:2,type:`range`,value:X.iconSize}),(0,E.jsxs)(W,{children:[X.iconSize,`px`]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`grid_size`)}),(0,E.jsx)(H,{children:f(`the_height_of_a_grid_tile_the_icon_inside_follows_it`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(pi,{$fill:We(X.gridSize,100,260),max:260,min:100,onChange:e=>void $({defaultView:{...X,gridSize:Number(e.target.value)}}),step:4,type:`range`,value:X.gridSize}),(0,E.jsxs)(W,{children:[X.gridSize,`px`]})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`selection_checkboxes`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`show_a_checkbox_before_every_name_the_way_explorer_does_checked_entries_can_be_copied_cut_or_deleted_together`)})]}),(0,E.jsx)(G,{$on:h?.showCheckboxes??w().showCheckboxes,disabled:!h,onClick:()=>void $({showCheckboxes:!(h?.showCheckboxes??w().showCheckboxes)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`open_with_a_single_click`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`off_means_double_click_like_explorer_s_default_the_checkbox_still_only_selects_so_a_click_on_it_never_opens_the_entry`)})]}),(0,E.jsx)(G,{$on:h?.openOnSingleClick??w().openOnSingleClick,disabled:!h,onClick:()=>void $({openOnSingleClick:!(h?.openOnSingleClick??w().openOnSingleClick)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`open_the_file_tray_while_dragging`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`the_tray_appears_when_a_drag_starts_and_closes_again_if_it_is_still_empty_off_leaves_it_to_the_title_bar_button`)})]}),(0,E.jsx)(G,{$on:h?.trayAutoShow??w().trayAutoShow,disabled:!h,onClick:()=>void $({trayAutoShow:!(h?.trayAutoShow??w().trayAutoShow)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`confirm_before_deleting`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`asks_before_moving_items_to_the_recycle_bin_shift_del_always_asks_because_that_deletes_permanently`)})]}),(0,E.jsx)(G,{$on:h?.confirmDelete??w().confirmDelete,disabled:!h,onClick:()=>void $({confirmDelete:!(h?.confirmDelete??w().confirmDelete)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`automatic_rename_suffix`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`the_suffix_added_when_a_copy_or_a_new_item_would_have_the_same_name`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(He,{disabled:!h,onChange:e=>void $({conflictNameStyle:e}),options:[{value:`space_parentheses`,label:`Test (1).txt`},{value:`underscore`,label:`Test_1.txt`},{value:`dot`,label:`Test.1.txt`}],value:h?.conflictNameStyle??w().conflictNameStyle,width:160})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`default_conflict_handling`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`what_the_conflict_dialog_starts_with_choose_nothing_to_force_a_decision`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(He,{disabled:!h,onChange:e=>void $({conflictDefaultAction:e}),options:[{value:`none`,label:f(`no_action_selected`)},{value:`overwrite`,label:f(`overwrite`)},{value:`rename`,label:f(`rename`)},{value:`skip`,label:f(`skip`)}],value:h?.conflictDefaultAction??w().conflictDefaultAction,width:160})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`remember_the_last_conflict_choice`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`the_next_conflict_dialog_starts_with_the_answer_you_used_last_time`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(G,{$on:h?.conflictRememberChoice??w().conflictRememberChoice,disabled:!h,onClick:()=>void $({conflictRememberChoice:!(h?.conflictRememberChoice??w().conflictRememberChoice)}),type:`button`,children:(0,E.jsx)(K,{})})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`play_audio_in_video_previews`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`video_previews_play_muted_by_default_turn_this_on_to_hear_their_audio_while_the_details_panel_is_open`)})]}),(0,E.jsx)(G,{$on:h?.previewVideoAudio??w().previewVideoAudio,disabled:!h,onClick:()=>void $({previewVideoAudio:!(h?.previewVideoAudio??w().previewVideoAudio)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`autoplay_video_previews`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`off_by_default_turn_this_on_to_start_a_video_as_soon_as_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,E.jsx)(G,{$on:h?.previewVideoAutoplay??w().previewVideoAutoplay,disabled:!h,onClick:()=>void $({previewVideoAutoplay:!(h?.previewVideoAutoplay??w().previewVideoAutoplay)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`autoplay_audio_previews`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`audio_previews_stay_paused_by_default_turn_this_on_to_start_one_when_its_details_panel_opens_the_play_button_still_works_when_it_is_off`)})]}),(0,E.jsx)(G,{$on:h?.previewAudioAutoplay??w().previewAudioAutoplay,disabled:!h,onClick:()=>void $({previewAudioAutoplay:!(h?.previewAudioAutoplay??w().previewAudioAutoplay)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`preview_panel_under_the_list`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`shows_the_pictures_videos_and_documents_the_shell_can_preview_as_grid_tiles_below_the_list_the_tiles_follow_the_grid_size_and_the_panel_only_appears_in_list_mode`)})]}),(0,E.jsx)(G,{$on:X.showImages??!0,onClick:()=>void $({defaultView:{...X,showImages:!(X.showImages??!0)}}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsx)(L,{children:(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`columns`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`shown_in_every_folder_changing_them_changes_all_folders_at_once`)})]})}),(0,E.jsx)(L,{children:(0,E.jsxs)(Ni,{children:[ot.map(e=>(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:(X.columns??[]).includes(e.id),onChange:()=>void wo(e.id),type:`checkbox`}),(0,E.jsx)(`span`,{children:f(e.label)})]},e.id)),(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:(X.columns??[]).includes(`linkTarget`),onChange:()=>void wo(`linkTarget`),type:`checkbox`}),(0,E.jsx)(`span`,{children:f(`link_target_after_the_name`)})]})]})}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`extract_nested_archives`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`extracts_the_archives_that_came_out_of_the_one_you_just_extracted_each_into_a_folder_beside_itself_one_level_only_and_off_by_default`)})]}),(0,E.jsx)(G,{$on:h?.extractNestedArchives??w().extractNestedArchives,disabled:!h,onClick:()=>void $({extractNestedArchives:!(h?.extractNestedArchives??w().extractNestedArchives)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`delete_nested_archives`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`removes_an_inner_archive_once_it_has_been_extracted_the_archive_you_extracted_is_not_affected`)})]}),(0,E.jsx)(G,{$on:h?.deleteNestedArchives??w().deleteNestedArchives,disabled:!h||!(h?.extractNestedArchives??w().extractNestedArchives),onClick:()=>void $({deleteNestedArchives:!(h?.deleteNestedArchives??w().deleteNestedArchives)}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsxs)(V,{children:[(0,E.jsx)(B,{children:f(`free_the_archive_s_space_while_extracting`)}),(0,E.jsx)(S,{})]}),(0,E.jsx)(H,{children:f(`empties_the_archive_as_it_unpacks_it_so_an_extraction_that_would_not_fit_beside_it_still_comes_out_only_for_zip_and_plain_tar_on_the_same_drive_and_off_by_default`)})]}),(0,E.jsx)(G,{$on:h?.extractInPlace??w().extractInPlace,disabled:!h,onClick:()=>void $({extractInPlace:!(h?.extractInPlace??w().extractInPlace)}),type:`button`,children:(0,E.jsx)(K,{})})]})]}),(0,E.jsxs)(Wi,{children:[f(`the_default_view_list_icon_size_and_grid_size_are_only_defaults_a_folder_can_still_remember_its_own_from_the_title_bar`),` `,(0,E.jsx)(S,{}),` `,f(`anything_marked_as_global_always_applies_to_every_folder`)]})]}),(0,E.jsxs)(N,{ref:Q(`context-menu`),children:[(0,E.jsx)(M,{note:`the_entries_you_hide_here_leave_the_right_click_menu_of_the_file_list_copy_cut_paste_delete_rename_and_properties_always_stay_and_everything_else_keeps_its_place`,title:`context_menu`,onReset:()=>Y({id:`context-menu`,label:`context_menu`})}),(0,E.jsxs)(P,{children:[zt.map(e=>{let t=ka.filter(t=>t.scope===e.id);return t.length===0?null:(0,E.jsx)(L,{children:(0,E.jsxs)(Gi,{children:[(0,E.jsx)(Ki,{children:f(e.label)}),(0,E.jsx)(Ni,{children:t.map(e=>(0,E.jsxs)(Pi,{children:[(0,E.jsx)(`input`,{checked:!Oa.has(e.id),disabled:!h,onChange:()=>void To(e.id),type:`checkbox`}),(0,E.jsx)(`span`,{children:f(Gt(e,Z))})]},e.id))})]})},e.id)}),(0,E.jsx)(L,{children:(0,E.jsxs)(Gi,{children:[(0,E.jsx)(Ki,{children:f(`preview`)}),(0,E.jsx)(qi,{children:Aa.map(e=>(0,E.jsxs)(Ji,{children:[(0,E.jsx)(Yi,{children:e.icon}),(0,E.jsx)(Xi,{children:f(Gt(e,Z))}),e.submenu&&(0,E.jsx)(ne,{size:12})]},e.id))})]})})]})]}),(0,E.jsxs)(N,{ref:Q(`shortcuts`),children:[(0,E.jsx)(M,{note:`every_action_can_hold_several_combinations_click_one_to_record_it_again_add_one_with_the_plus_and_drop_one_with_the_cross`,title:`shortcuts`,onReset:()=>Y({id:`shortcuts`,label:`shortcuts`})}),(0,E.jsxs)(P,{children:[Rn.map(({id:e,label:t,note:n})=>{let i=No(e),a=O?.action===e,o=Fo(e);return(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(t)}),(0,E.jsx)(H,{children:f(n)}),o.length>0&&(0,E.jsx)(Vi,{children:f(`also_in_use_by_actions_pressing_it_runs_each_of_them`,{actions:o.join(`, `)})})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(Fi,{children:[i.map((t,n)=>(0,E.jsxs)(Ii,{$conflict:(Po.get(t)?.length??0)>1,$listening:a&&O.index===n,children:[(0,E.jsx)(Li,{onClick:()=>vn({action:e,index:n}),title:f(`click_to_record_this_shortcut_again`),type:`button`,children:a&&O.index===n?yn.length>0?`${Jt(yn)} + …`:f(`press_a_key`):Jt(t)}),(0,E.jsx)(Ri,{onClick:()=>Lo(e,n),title:f(`remove`),type:`button`,children:(0,E.jsx)(r,{size:9})})]},t+`-`+n)),i.length===0&&(0,E.jsx)(zi,{children:f(`none`)}),(0,E.jsx)(Bi,{$listening:a&&O.index<0,onClick:()=>vn({action:e,index:-1}),title:f(`add`),type:`button`,children:a&&O.index<0?yn.length>0?`${Jt(yn)} + …`:f(`press_a_key`):(0,E.jsx)(d,{size:11})})]})})]},e)}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`reset`)}),(0,E.jsx)(H,{children:f(`back_to_the_default_combination_for_every_action`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(J,{onClick:()=>void $({shortcuts:Yt(qt()),globalHotkey:null}),type:`button`,children:[(0,E.jsx)(v,{size:13}),f(`reset`)]})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`memory`),children:[(0,E.jsx)(M,{note:`what_the_process_holds_and_how_to_give_it_back`,title:`memory`}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(B,{children:f(`process_memory`)}),(0,E.jsx)(W,{children:_?`${b(_.private)} · ${kr(_.private,_.available)}`:`—`})]}),(0,E.jsx)(Qe,{duration:220,floor:2,height:6,radius:3,ratio:_?_.private/Math.max(_.available,1):0,tone:Ue(_?_.private/Math.max(_.available,1):0)}),(0,E.jsx)(H,{children:_?f(`committed_of_available_the_runtime_can_use_resident_is_resident_the_webview_runs_in_its_own_process`,{available:b(_.available),resident:b(_.workingSet)}):f(`reading_the_current_usage`)})]}),(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(B,{children:f(`managed_heap`)}),(0,E.jsx)(W,{children:_?`${b(_.managed)} · ${kr(_.managed,_.private)}`:`—`})]}),(0,E.jsx)(Qe,{duration:220,floor:2,height:6,radius:3,ratio:_?_.managed/Math.max(_.private,1):0,tone:`var(--accent-secondary)`}),(0,E.jsx)(H,{children:f(`share_of_this_process_that_the_net_heap_holds_thumbnails_and_folder_size_walks_live_here_the_runtime_grows_it_on_demand_and_gives_it_back_after_a_collection`)})]}),(0,E.jsxs)(Ur,{children:[(0,E.jsxs)(Wr,{children:[(0,E.jsx)(B,{children:f(`native_and_runtime`)}),(0,E.jsx)(W,{children:_?`${b(Math.max(0,_.private-_.managed))} · ${kr(Math.max(0,_.private-_.managed),_.private)}`:`—`})]}),(0,E.jsx)(Qe,{duration:220,floor:2,height:6,radius:3,ratio:_?Math.max(0,_.private-_.managed)/Math.max(_.private,1):0,tone:`var(--accent-primary)`}),(0,E.jsx)(H,{children:f(`the_runtime_loaded_libraries_and_the_rust_helper_share_this_part_rust_runs_inside_the_process_so_it_has_no_separate_figure`)})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`free_memory`)}),(0,E.jsx)(H,{children:f(`compacts_the_heap_and_returns_unused_pages_to_the_system_always_safe`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(J,{onClick:()=>void Et().then(De),type:`button`,children:[(0,E.jsx)(we,{size:13}),f(`trim_now`)]})})]}),Z&&(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`release_webview_memory`)}),(0,E.jsx)(H,{children:f(`the_page_freezes_for_a_moment_while_the_browser_gives_back_its_cached_memory`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(J,{disabled:Ae,onClick:()=>{je(!0),kt().finally(()=>je(!1))},type:`button`,children:[(0,E.jsx)(we,{size:13}),f(`release_now`)]})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`automatic_trim`)}),(0,E.jsx)(H,{children:f(`gives_the_heap_back_in_the_background_when_it_stays_above_the_threshold`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(G,{$on:h?.memoryAutoTrim??w().memoryAutoTrim,disabled:!h,onClick:()=>void $({memoryAutoTrim:!(h?.memoryAutoTrim??w().memoryAutoTrim)}),type:`button`,children:(0,E.jsx)(K,{})})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`heap_threshold_mb`)}),(0,E.jsx)(H,{children:f(`megabytes_the_managed_heap_must_hold_before_a_background_collection_runs`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(Qr,{max:8192,min:16,onChange:e=>void $({memoryTrimThresholdMb:Math.min(8192,Math.max(16,Number(e.target.value)||256))}),type:`number`,value:h?.memoryTrimThresholdMb??w().memoryTrimThresholdMb})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`check_every_seconds`)}),(0,E.jsx)(H,{children:f(`seconds_between_background_memory_checks`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(Qr,{max:3600,min:5,onChange:e=>void $({memoryTrimIntervalSeconds:Math.min(3600,Math.max(5,Number(e.target.value)||15))}),type:`number`,value:h?.memoryTrimIntervalSeconds??w().memoryTrimIntervalSeconds})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`trim_when_hidden_to_the_tray`)}),(0,E.jsx)(H,{children:f(`collects_the_heap_once_the_window_is_hidden_to_the_tray`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(G,{$on:h?.memoryTrimOnTray??w().memoryTrimOnTray,disabled:!h,onClick:()=>void $({memoryTrimOnTray:!(h?.memoryTrimOnTray??w().memoryTrimOnTray)}),type:`button`,children:(0,E.jsx)(K,{})})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`overview`),children:[(0,E.jsx)(M,{note:`the_home_tab_s_history_and_how_much_of_it_it_shows`,title:`overview`,onReset:()=>Y({id:`overview`,label:`overview`})}),(0,E.jsx)(P,{children:(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`recent_items`)}),(0,E.jsx)(H,{children:f(`how_many_recently_opened_folders_the_overview_lists_0_hides_the_section`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(ai,{max:50,min:0,onChange:e=>void Ro(Number(e.target.value)),type:`number`,value:h?.recentLimit??w().recentLimit})})]})})]}),(0,E.jsxs)(N,{ref:Q(`gallery`),children:[(0,E.jsx)(M,{note:`the_folders_the_gallery_scans_for_pictures_and_videos`,title:`gallery`,onReset:()=>Y({id:`gallery`,label:`gallery`})}),(0,E.jsxs)(P,{children:[(h?.galleryRoots??[]).map(e=>(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:Ie(e)}),(0,E.jsx)(H,{children:e})]}),(0,E.jsx)(z,{children:(0,E.jsx)(Hi,{onClick:()=>void Jo((h?.galleryRoots??[]).filter(t=>t!==e)),title:f(`stop_scanning_this_folder`),type:`button`,children:(0,E.jsx)(r,{size:12})})})]},e)),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`scan_folders`)}),(0,E.jsx)(H,{children:(h?.galleryRoots??[]).length===0?f(`nothing_added_yet_so_the_gallery_reads_the_pictures_folder`):f(`only_these_folders_are_scanned_three_levels_deep`)})]}),(0,E.jsx)(z,{children:(0,E.jsxs)(J,{onClick:()=>void Yo(),type:`button`,children:[(0,E.jsx)(c,{size:13}),f(`choose_folder`)]})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`icons`),children:[(0,E.jsx)(M,{note:`where_the_shell_s_own_icons_and_the_built_in_glyphs_come_from`,title:`icons`,onReset:()=>Y({id:`icons`,label:`icons`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`use_system_file_icons`)}),(0,E.jsx)(H,{children:f(`ask_the_shell_for_the_icon_of_each_file_type_instead_of_the_built_in_glyphs`)})]}),(0,E.jsx)(G,{$on:h?.systemIcons??w().systemIcons,disabled:!h,onClick:()=>void $({systemIcons:!h?.systemIcons}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`use_custom_folder_icons`)}),(0,E.jsx)(H,{children:f(`folders_that_define_an_icon_desktop_ini_keep_showing_it_even_when_system_icons_are_off`)})]}),(0,E.jsx)(G,{$on:h?.customFolderIcons??w().customFolderIcons,disabled:!h,onClick:()=>void $({customFolderIcons:!h?.customFolderIcons}),type:`button`,children:(0,E.jsx)(K,{})})]})]})]}),(0,E.jsxs)(N,{ref:Q(`extension-icons`),children:[(0,E.jsx)(M,{note:`a_custom_glyph_for_one_file_extension`,title:`icons_by_extension`,onReset:()=>Y({id:`extension-icons`,label:`icons_by_extension`})}),(0,E.jsxs)(P,{children:[Object.entries(h?.extensionIcons??{}).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:e}),(0,E.jsx)(H,{children:Zn(f,t)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(Qn,{source:t}),(0,E.jsx)(Hi,{onClick:()=>void jo(e,null),title:f(`remove_this_rule`),type:`button`,children:(0,E.jsx)(r,{size:12})})]})]},e)),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`add_a_rule`)}),(0,E.jsx)(H,{children:f(`extension_and_the_icon_to_draw_for_it`)})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ai,{onChange:e=>be(e.target.value),placeholder:`.psd`,spellCheck:!1,value:ye}),(0,E.jsxs)(ui,{children:[(0,E.jsx)(Hi,{onClick:()=>Te(e=>!e),title:f(`choose_the_icon`),type:`button`,children:(0,E.jsx)(Qn,{source:xe})}),Ce&&(0,E.jsx)(Mt,{allowDefault:!1,onClose:()=>Te(!1),onPick:e=>{Se(e??`file`),Te(!1)},value:xe})]}),(0,E.jsx)(Hi,{onClick:()=>void Xo(),title:f(`add_the_rule`),type:`button`,children:(0,E.jsx)(d,{size:13})})]})]})]})]}),(0,E.jsxs)(N,{ref:Q(`folder-index`),children:[(0,E.jsx)(M,{note:`the_hidden_cache_that_makes_a_folder_open_instantly_next_time`,title:`folder_index`,onReset:()=>Y({id:`folder-index`,label:`folder_index`})}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`keep_a_index_in_every_folder`,{index:`.yafm-index.db`})}),(0,E.jsx)(H,{children:f(`holds_icons_cached_folder_sizes_and_the_folder_s_last_listing_so_it_opens_instantly_next_time_hidden_and_marked_as_a_system_file_on_windows_skipped_where_the_folder_is_read_only`)})]}),(0,E.jsx)(G,{$on:h?.writeDirectoryIndex??w().writeDirectoryIndex,disabled:!h,onClick:()=>void $({writeDirectoryIndex:!h?.writeDirectoryIndex}),type:`button`,children:(0,E.jsx)(K,{})})]}),(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`folder_size_lifetime`)}),(0,E.jsx)(H,{children:f(`days_before_a_cached_folder_size_is_measured_again_0_trusts_it_forever`)})]}),(0,E.jsx)(z,{children:(0,E.jsx)(ai,{max:365,min:0,onChange:e=>void $({directoryIndexSizeDays:Math.min(Math.max(Number(e.target.value),0),365)}),type:`number`,value:h?.directoryIndexSizeDays??w().directoryIndexSizeDays})})]}),(0,E.jsxs)(sr,{children:[(0,E.jsxs)(cr,{children:[(0,E.jsx)(B,{children:f(`directory_index_blacklist`)}),(0,E.jsx)(H,{children:f(`rules_are_full_path_globs_matches_within_one_path_segment_and_crosses_folders_matching_folders_use_the_central_database_instead_of_creating_yafm_index_db_files`)})]}),(0,E.jsx)(Ci,{children:(h?.directoryIndexBlacklist??[]).map(e=>(0,E.jsxs)(wi,{children:[(0,E.jsx)(Ti,{"aria-label":f(`directory_index_blacklist_rule`),onBlur:ro,onChange:t=>tr({from:e,value:t.target.value}),onFocus:()=>tr({from:e,value:e}),onKeyDown:e=>{e.key===`Enter`?(e.preventDefault(),ro()):e.key===`Escape`&&tr(null)},spellCheck:!1,value:(qn?.from===e?qn.value:e)??``}),(0,E.jsx)(rt,{onClick:()=>oo(e),title:f(`remove`),type:`button`,children:(0,E.jsx)(r,{size:10})})]},e))}),(0,E.jsxs)(Di,{children:[(0,E.jsx)(Oi,{"aria-label":f(`directory_index_blacklist_rule`),onChange:e=>Kr(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),io())},placeholder:`**/uv/cache/**`,spellCheck:!1,value:Gr}),(0,E.jsxs)(C,{onClick:io,type:`button`,children:[(0,E.jsx)(d,{size:13}),f(`add_the_rule`)]})]}),(0,E.jsxs)(Ei,{children:[(0,E.jsxs)(C,{onClick:so,type:`button`,children:[(0,E.jsx)(v,{size:13}),f(`restore_defaults`)]}),(0,E.jsxs)(C,{onClick:()=>void ao(),type:`button`,children:[(0,E.jsx)(c,{size:13}),f(`add_folder_2`)]})]})]})]}),!(h?.writeDirectoryIndex??w().writeDirectoryIndex)&&(0,E.jsx)(Je,{lineHeight:1.6,padding:`9px 11px`,size:11,children:Xn(f,n?.platform)})]}),(0,E.jsxs)(N,{ref:Q(`files`),children:[(0,E.jsx)(M,{note:`what_the_listings_include`,title:`files`}),(0,E.jsxs)(P,{children:[(0,E.jsxs)(L,{children:[(0,E.jsxs)(R,{children:[(0,E.jsx)(B,{children:f(`show_hidden_files`)}),(0,E.jsxs)(H,{children:[f(`toggles_ordinary_hidden_files_for_this_session_alt_also_works_system_files_still_follow_explorer`),p?.overridden&&(0,E.jsx)(ei,{disabled:m,onClick:()=>void Do(null),type:`button`,children:f(`follow_system`)})]})]}),(0,E.jsxs)(z,{children:[(0,E.jsx)(ii,{$on:p?.showHidden??!1,children:p?.overridden?Yn(f,p.showHidden):f(`follow_system`)}),(0,E.jsx)(G,{$on:p?.showHidden??!1,disabled:!p||m,onClick:()=>void Do(!(p?.showHidden??!1)),title:f(`show_hidden_files`),type:`button`,children:(0,E.jsx)(K,{})})]})]}),(0,E.jsxs)(L,{children:[(0,E.jsx)(B,{children:f(`protected_operating_system_files`)}),(0,E.jsx)(W,{children:Yn(f,p?.showSystem)})]})]}),(0,E.jsx)(Wi,{children:f(`hidden_items_follow_this_app_s_switch_protected_operating_system_files_still_follow_windows`)})]}),(0,E.jsxs)(Cr,{onClick:()=>Cn(!0),type:`button`,children:[(0,E.jsx)(ke,{size:13}),f(`open_source_attribution`)]})]}),(0,E.jsxs)(wr,{"aria-label":f(`settings_sections`),onWheel:Va,ref:Fa,children:[(0,E.jsx)(Tr,{children:f(`sections`)}),(0,E.jsx)(Er,{children:j.map(({id:e,label:t})=>(0,E.jsxs)(Dr,{$active:$i===e,"data-section":e,onClick:()=>za(e),type:`button`,children:[(0,E.jsx)(or,{children:Gn[t]}),(0,E.jsx)(`span`,{children:f(t)})]},e))}),(0,E.jsx)(Or,{children:f(`changes_are_saved_as_you_make_them`)})]}),xn&&(0,E.jsx)(T.Suspense,{fallback:null,children:(0,E.jsx)(Pn,{onClose:()=>Cn(!1)})}),Zi&&(0,E.jsx)(Ct,{confirmLabel:f(`restore_defaults`),message:f(`restore_section_to_its_defaults`,{section:f(Zi.label)}),onCancel:()=>Y(null),onConfirm:()=>{let e=Zi;Y(null),Ha(e.id)},open:!0,title:f(`restore_defaults`)}),q&&(0,un.createPortal)((0,E.jsx)(Mr,{children:(0,E.jsxs)(Nr,{"aria-modal":`true`,role:`dialog`,children:[(0,E.jsxs)(Pr,{children:[(0,E.jsx)(`h2`,{children:f(`software_update`)}),(0,E.jsx)(`p`,{children:I?.latest?f(`version_version`,{version:I.latest}):f(`preparing_the_update`)})]}),(0,E.jsx)(Fr,{children:f(`changelog`)}),q.changelog?(0,E.jsx)(Ir,{onClick:Rr,children:(0,E.jsx)(ue,{source:q.changelog})}):(0,E.jsx)(Lr,{children:q.phase===`changelog`?f(`loading_the_changelog`):f(`the_changelog_could_not_be_loaded`)}),(0,E.jsxs)(zr,{children:[(0,E.jsx)(`span`,{children:Ar(q,f)}),(0,E.jsx)(`span`,{children:jr(q)})]}),(0,E.jsx)(Br,{children:(0,E.jsx)(Vr,{$percent:Math.max(0,Math.min(100,q.percent))})}),q.error&&(0,E.jsx)(U,{children:q.error}),(0,E.jsxs)(Hr,{children:[(q.phase===`changelog`||q.phase===`downloading`)&&(0,E.jsxs)(J,{onClick:()=>void go(),type:`button`,children:[(0,E.jsx)(r,{size:13}),f(`cancel`)]}),q.phase===`ready`&&(0,E.jsxs)(J,{onClick:()=>void _o(),type:`button`,children:[(0,E.jsx)(Pe,{size:13}),f(`install_update`)]}),q.phase===`installing`&&(0,E.jsxs)(J,{disabled:!0,type:`button`,children:[(0,E.jsx)(v,{size:13}),f(`installing`)]}),(q.phase===`ready`||q.phase===`error`||q.phase===`cancelled`||q.phase===`installing`)&&(0,E.jsxs)(J,{onClick:()=>Ui(null),type:`button`,children:[(0,E.jsx)(r,{size:13}),f(`close`)]})]})]})}),document.body)]}):null}function Jn({approvalMinutes:e,denialSeconds:t}){let n=he(),[r,i]=(0,T.useState)([]),[a,o]=(0,T.useState)(!1),[c,l]=(0,T.useState)(()=>Date.now());(0,T.useEffect)(()=>{let e=window.setInterval(()=>{document.hidden||l(Date.now())},1e3);return()=>window.clearInterval(e)},[]),(0,T.useEffect)(()=>{let e=()=>void an().then(i,()=>i([]));if(e(),m.available)return m.on(t=>{t.type===`share.devices.changed`&&e()})},[]),(0,T.useEffect)(()=>{r.some(e=>e.expiresAt>0&&e.expiresAt<=c)&&an().then(i,()=>void 0)},[c,r]);let ee=e=>{let t=Math.max(0,Math.ceil((e-c)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${n}:${a(r)}:${a(i)}`:`${r}:${a(i)}`},u=async(e,t,n)=>{o(!0);try{i(await sn(e,t,n))}finally{o(!1)}},te=async()=>{if(window.confirm(n(`share_access_clear_devices_confirm`))){o(!0);try{i(await on())}finally{o(!1)}}},ne=async e=>{o(!0);try{i(await tn(e))}finally{o(!1)}},re=e=>e.state===`allowed`?e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_allowed`)} · ${n(`share_access_expired`)}`:n(`share_access_allowed`):e.expiresAt>0&&e.expiresAt<Date.now()?`${n(`share_access_denied`)} · ${n(`share_access_expired`)}`:n(`share_access_denied`),ie=r.filter(e=>e.state===`allowed`||e.state===`denied`),d=e=>e.expiresAt===0?void 0:new Date(e.expiresAt).toLocaleString();return(0,E.jsxs)(Gr,{children:[ie.length>0&&(0,E.jsxs)(qr,{children:[(0,E.jsxs)(I,{children:[n(`devices`),` · `,ie.length]}),(0,E.jsx)(Xr,{disabled:a,onClick:()=>void te(),title:n(`share_access_clear_devices`),type:`button`,children:(0,E.jsx)(s,{size:13})})]}),ie.length===0&&(0,E.jsx)(Kr,{children:n(`share_access_no_devices`)}),ie.map(r=>(0,E.jsxs)(Jr,{children:[(0,E.jsxs)(F,{children:[(0,E.jsx)(Zr,{children:r.name||r.address||r.id}),(0,E.jsxs)(I,{children:[r.address,r.address?` · `:``,n(`share_access_last_seen`),`: `,new Date(r.lastSeen).toLocaleString()]}),(0,E.jsxs)(I,{title:d(r),children:[re(r),` · `,r.expiresAt===0?n(`share_access_forever`):n(`share_access_expires_in`,{time:ee(r.expiresAt)})]})]}),(0,E.jsxs)(Yr,{children:[(0,E.jsx)(He,{disabled:a,onChange:e=>{let[t,n]=e.split(`:`);u(r.id,t,n===`forever`)},options:[{value:`allowed:timed`,label:n(`share_access_allowed_for_minutes`,{minutes:e})},{value:`allowed:forever`,label:n(`share_access_allow_forever`)},{value:`denied:timed`,label:n(`share_access_denied_for_seconds`,{seconds:t})},{value:`denied:forever`,label:n(`share_access_block_forever`)}],value:r.state===`allowed`?r.expiresAt===0?`allowed:forever`:`allowed:timed`:r.expiresAt===0?`denied:forever`:`denied:timed`,width:190}),(0,E.jsx)(Xr,{disabled:a,onClick:()=>void ne(r.id),title:n(`remove`),type:`button`,children:(0,E.jsx)(s,{size:13})})]})]},r.id))]})}function Yn(e,t){return e(t===void 0?`reading`:t?`shown`:`hidden`)}function Xn(e,t){return e(`indexes_are_off_every_folder_s_icons_sizes_and_cached_listing_now_live_in_one_database_in_place_so_that_drive_grows_with_every_folder_you_open_that_is_the_cost_of_keeping_folders_free_of_extra_files`,{place:e(t===`windows`?`appdata_which_sits_on_the_system_drive_usually_c`:t===`linux`?`your_home_folder_which_often_shares_a_partition_with_the_system`:`the_app_s_settings_folder_which_usually_sits_on_the_system_drive`)})}function Zn(e,t){return t.startsWith(`file:`)?t.slice(5):e(`built_in_source`,{source:t})}function Qn({source:e}){let t=ht(e.startsWith(`file:`)?e.slice(5):null);return(0,E.jsx)(Ui,{children:t?(0,E.jsx)(`img`,{alt:``,height:16,src:t,width:16}):(0,E.jsx)(Ht,{name:e,size:16})})}function $n({path:e,active:t,onSelect:n,onRemove:i}){let a=he(),o=Re(e),s=vt(o?null:e),c=o?e:s,l=ze(e.split(/[?#]/)[0]);return(0,E.jsxs)(yi,{children:[(0,E.jsxs)(vi,{$active:t,onClick:n,title:e,type:`button`,children:[c&&(l?(0,E.jsx)(`video`,{muted:!0,preload:`metadata`,src:`${c}#t=0.5`}):(0,E.jsx)(`img`,{alt:``,src:c})),l&&(0,E.jsx)(bi,{children:(0,E.jsx)(ie,{size:11})})]}),(0,E.jsx)(q,{onClick:i,title:a(`remove`),type:`button`,children:(0,E.jsx)(r,{size:9})})]})}function er({value:e,options:n,onChange:r,disabled:i}){let a=he(),[o,s]=(0,T.useState)(null),c=(0,T.useRef)(null);return(0,T.useEffect)(()=>{if(!o)return;let e=()=>s(null),t=t=>{let n=t.target;n instanceof Node&&c.current?.contains(n)||n instanceof Element&&n.closest(`[data-language-menu]`)||e()},n=t=>{t.key===`Escape`&&e()};return window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`keydown`,n,!0),window.addEventListener(`blur`,e),window.addEventListener(`scroll`,e,!0),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`blur`,e),window.removeEventListener(`scroll`,e,!0),window.removeEventListener(`resize`,e)}},[o]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(oi,{"aria-expanded":o!==null,"aria-haspopup":`listbox`,disabled:i,onClick:()=>{if(o){s(null);return}let e=c.current?.getBoundingClientRect();e&&s({left:e.left,top:e.bottom+4,width:e.width})},ref:c,type:`button`,children:[(0,E.jsx)(`span`,{children:tr(a,e)}),(0,E.jsx)(si,{children:(0,E.jsx)(ne,{size:11})})]}),o&&(0,un.createPortal)((0,E.jsx)(ci,{"data-language-menu":`true`,role:`listbox`,style:{left:o.left,minWidth:o.width,top:o.top},children:n.map(n=>(0,E.jsxs)(li,{$active:n===e,"aria-selected":n===e,onClick:()=>{r(n),s(null)},role:`option`,type:`button`,children:[(0,E.jsx)(`span`,{children:tr(a,n)}),n===e&&(0,E.jsx)(t,{size:11})]},n))}),document.body)]})}function tr(e,t){return t===Un?e(`system_default`):Wn[t]??t}function M({title:e,note:t,global:n=!1,onReset:r}){let i=he();return(0,E.jsxs)(ir,{children:[(0,E.jsxs)(`h2`,{children:[(0,E.jsx)(or,{children:Gn[e]}),i(e),n&&(0,E.jsx)(S,{})]}),(0,E.jsx)(`p`,{children:i(t)}),r&&(0,E.jsx)(ar,{"aria-label":i(`restore_defaults`),onClick:r,title:i(`restore_defaults`),type:`button`,children:(0,E.jsx)(v,{size:12})})]})}var nr=h.div`
    display: flex;
    align-items: stretch;
    flex: 1;
    min-height: 0;
    gap: 22px;
    padding: 22px 26px 0;
`,rr=h.div`
    display: flex;
    flex-direction: column;
    gap: 26px;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 2px 8px 30px 2px;
`,N=h.section`
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-margin-top: 10px;
`,ir=h.header`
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
`,ar=h.button`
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
`,or=h.i`
    display: grid;
    place-items: center;
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    color: var(--accent-primary);
    opacity: 0.85;
`,P=h.div`
    display: flex;
    flex-direction: column;
    ${Ae}
    /* The settings card sits on the page itself, so the wallpaper shows straight through it: it
       keeps the dense background and the shadow that hold its labels readable, where a card
       inside a panel only carries the tint. */
    background: var(--bg-card);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow: hidden;
`,sr=h.div`
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
        border-bottom: 0;
    }
`,cr=h.div`
    display: flex;
    flex-direction: column;
    gap: 1px;
`,lr=h.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
`,ur=h.button`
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
`,dr=h.span`
    position: relative;
    display: block;
    height: 52px;
    overflow: hidden;
    border: 1px solid ${({$accent:e})=>`${e}66`};
    border-radius: 6px;
    background: ${({$accent:e})=>`${e}14`};
    color: ${({$accent:e})=>e};
`,fr=h.i`
    position: absolute;
    inset: 0 0 auto;
    height: 7px;
    background: currentColor;
    opacity: 0.85;
`,pr=h.i`
    position: absolute;
    top: 7px;
    bottom: 0;
    left: 0;
    width: 14px;
    background: currentColor;
    opacity: 0.22;
`,mr=h.i`
    position: absolute;
    top: 17px;
    left: 24px;
    width: 36px;
    height: 8px;
    border-radius: 2px;
`,hr=h.i`
    position: absolute;
    top: 30px;
    left: 24px;
    width: 46px;
    height: 4px;
    border-radius: 2px;
`,gr=h.i`
    position: absolute;
    bottom: 9px;
    left: 24px;
    width: 58px;
    height: 3px;
    border-radius: 2px;
    background: var(--text-muted);
    opacity: 0.3;
`,_r=h.span`
    overflow: hidden;
    text-align: center;
    text-overflow: ellipsis;
    white-space: nowrap;
`,vr=h.div`
    display: flex;
    gap: 3px;
    min-width: 0;

    > button:first-child {
        flex: 1;
        min-width: 0;
    }
`,yr=h(rt)`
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
`,br=h.button`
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
`,xr=h.div`
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px dashed var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,Sr=h(y)`
    flex: 1;
    min-width: 0;
    padding: 4px 7px;
    background: var(--bg-secondary);
    font-size: 11px;
`,Cr=h.button`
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
`,wr=h.nav`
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
`,Tr=h.span`
    display: block;
    margin-bottom: 8px;
    padding-left: 15px;
    ${it}
    font-size: 8.5px;
    letter-spacing: 0.12em;
`,Er=h.div`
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
`,Dr=h.button`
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

    ${({$active:e})=>e&&g`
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
`,Or=h.p`
    margin-top: 12px;
    padding-left: 16px;
    font-size: 9px;
    line-height: 1.5;
    color: var(--text-muted);
`;function kr(e,t){return t>0?`${(e/t*100).toFixed(1)}%`:`—`}function Ar(e,t){switch(e.phase){case`changelog`:return t(`preparing_the_update`);case`downloading`:return t(`downloading_the_update`);case`ready`:return t(`download_complete`);case`cancelled`:return t(`update_cancelled`);case`error`:return t(`the_update_failed`);case`installing`:return t(`installing`);default:return``}}function jr(e){return e.total>0?`${b(e.downloaded)} / ${b(e.total)}`:e.downloaded>0?b(e.downloaded):``}var Mr=h.div`
    position: fixed;
    inset: 0;
    z-index: 9500;
    display: grid;
    place-items: center;
    padding: 32px;
    background: rgba(2, 6, 23, 0.55);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
`,Nr=h.div`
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
`,Pr=h.div`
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
`,Fr=h.span`
    margin-top: 4px;
    ${it}
`,Ir=h.div`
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
`,Lr=h.p`
    margin: 0;
    font-size: 11px;
    color: var(--text-muted);
`;function Rr(e){let t=e.target?.closest(`a`);t&&(e.preventDefault(),l(t.href))}var zr=h.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 11px;
    color: var(--text-muted);
`,Br=h.div`
    height: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: rgba(148, 163, 184, 0.22);
`,Vr=h.div`
    width: ${({$percent:e})=>`${e}%`};
    height: 100%;
    border-radius: 3px;
    background: var(--accent-gradient);
    transition: width 160ms ease;
`,Hr=h.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 4px;
`,Ur=h.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,Wr=h.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
`,Gr=h.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-color);
`,Kr=h.div`
    padding: 8px 2px;
    color: var(--text-muted);
    font-size: 11px;
`,qr=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 2px;
`,Jr=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Yr=h.div`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,Xr=h(rt)`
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
`,F=h.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,Zr=h.span`
    color: var(--text-primary);
    font-size: 12px;
`,I=h.span`
    color: var(--text-muted);
    font-size: 10.5px;
    overflow-wrap: anywhere;
`,Qr=h(y)`
    width: 92px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,$r=h(y)`
    width: 190px;
    height: 32px;
    padding: 0 9px;
    font-size: 11px;
`,L=h.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 16px;

    & + & {
        border-top: 1px solid var(--border-color);
    }
`,R=h.span`
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
`,z=h.span`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`,B=h.span`
    font-size: 12.5px;
    color: var(--text-secondary);
`,V=h.span`
    display: flex;
    align-items: center;
    gap: 6px;
`,H=h.span`
    font-size: 10.5px;
    line-height: 1.5;
    color: var(--text-muted);
`,U=h.span`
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
`,W=h.span`
    flex-shrink: 0;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--text-muted);
`,ei=h.button`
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
`,ti=h(y)`
    min-width: 0;
    flex: 1;
    padding: 3px 8px;
    font-size: 13px;
`,ni=h(C)`
    border-color: rgba(248, 113, 113, 0.35);
    background: transparent;
    color: #fca5a5;

    &:hover:not(:disabled) {
        border-color: rgba(248, 113, 113, 0.55);
        background: rgba(248, 113, 113, 0.14);
        color: #fecaca;
    }
`,ri=h.span`
    min-width: 66px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 10px;
`,ii=h.span`
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({$on:e})=>e?`#34d399`:`var(--text-muted)`};
`,G=h.button`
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
`,K=h.span`
    position: absolute;
    top: 2px;
    left: 2px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f8fafc;
    transition: transform 140ms ease;
`,ai=h(y)`
    width: 92px;
    padding: 6px 8px;
    font-family: var(--font-mono);
    font-size: 11px;
`,oi=h.button`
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
`,si=h.span`
    display: inline-flex;
    color: var(--text-muted);
    transform: rotate(90deg);
`,ci=h.div`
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
`,li=h.button`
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
`,ui=h.span`
    position: relative;
    display: inline-flex;
`,di=h.div`
    display: flex;
    gap: 4px;
    padding: 3px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-input);
`,fi=h.button`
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
`,pi=h(Ke)`
    width: 150px;
`,mi=h.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
`,hi=h.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,gi=h.span`
    ${it}
    letter-spacing: 0.1em;
`,_i=h.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,vi=h.button`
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
`,yi=h.div`
    position: relative;
    width: 102px;
    height: 58px;
`,q=h.button`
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
`,bi=h.span`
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
`,xi=h.button`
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
`,Si=h.span`
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    color: var(--text-secondary);
    font-size: 11px;
    letter-spacing: 0.02em;
`,Ci=h.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`,wi=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
    background: rgba(var(--bg-rgb), 0.35);
`,Ti=h.input`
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
`,Ei=h.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 2px;
`,Di=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 2px;
`,Oi=h(Be)`
    flex: 1;
    min-width: 0;
    font-family: var(--font-mono);
    font-size: 11px;
`,ki=h.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
`,Ai=h.button`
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
`,ji=h(y)`
    width: 100%;
    height: 32px;
    padding: 0 9px;
    font-family: var(--font-mono);
    font-size: 11px;
`,Mi=h.div`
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
`,Ni=h.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px 14px;
    width: 100%;
`,Pi=h.label`
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    color: var(--text-secondary);
    cursor: pointer;

    input {
        accent-color: var(--accent-primary);
    }
`,Fi=h.span`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 5px;
`,Ii=h.span`
    display: inline-flex;
    align-items: center;
    overflow: hidden;
    border: 1px solid ${({$conflict:e,$listening:t})=>t?`var(--border-color-focus)`:e?`rgba(251, 191, 36, 0.55)`:`var(--border-color)`};
    border-radius: var(--radius-sm);
    background: ${({$listening:e})=>e?`rgba(var(--accent-rgb), 0.16)`:`var(--bg-input)`};
`,Li=h.button`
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
`,Ri=h.button`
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
`,zi=h.span`
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
`,Bi=h.button`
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
`,Vi=h.span`
    font-size: 10px;
    color: #fbbf24;
`,J=h(C)`
    gap: 6px;
    padding: 6px 12px;

    &:disabled {
        opacity: 0.5;
    }
`,Hi=h.button`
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
`,Ui=h.span`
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
`,Wi=h.p`
    font-size: 11px;
    line-height: 1.6;
    color: var(--text-muted);
`,Gi=h.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
`,Ki=h.span`
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-muted);
`,qi=h.div`
    align-self: flex-start;
    display: flex;
    flex-direction: column;
    min-width: 220px;
    max-width: 300px;
    padding: 6px;
    ${_}
`,Ji=h.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    color: var(--text-secondary);
`,Yi=h.span`
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--text-muted);
`,Xi=h.span`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;export{qn as SettingsView};