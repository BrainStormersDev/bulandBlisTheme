// App shell — sidebar + topbar + role switching + route + video class overlay
// (useState already declared in screens.jsx — shared global scope)
const { useEffect } = React;

const ROLES = {
  student: {
    label: "Student",
    user: { name:"Amelia Grace", role:"Grade 9 · Section A", initials:"AG" },
    nav: [
      { key:"dashboard", label:"Dashboard", icon:"Home", section:"main" },
      { key:"courses",   label:"My Courses", icon:"Cap", section:"main" },
      { key:"homework",  label:"Homework Diary", icon:"Book", section:"main", badge:3 },
      { key:"schedule",  label:"Schedule", icon:"Cal", section:"main" },
      { key:"results",   label:"Results & Grades", icon:"Chart", section:"main" },
      { key:"chat",      label:"Messages", icon:"Chat", section:"comms", badge:4 },
      { key:"library",   label:"Resource Library", icon:"Library", section:"comms" },
      { key:"fees",      label:"Fee Payment", icon:"Wallet", section:"account" },
      { key:"profile",   label:"My Profile", icon:"User", section:"account" },
    ],
  },
  teacher: {
    label: "Teacher",
    user: { name:"Dr. David Chen", role:"Physics · Senior Faculty", initials:"DC" },
    nav: [
      { key:"t-dashboard", label:"Dashboard", icon:"Home", section:"main" },
      { key:"t-classes",   label:"My Classes", icon:"Cap", section:"main" },
      { key:"t-assignments", label:"Assignments", icon:"Book", section:"main", badge:6 },
      { key:"t-attendance", label:"Attendance", icon:"Check", section:"main" },
      { key:"t-gradebook", label:"Gradebook", icon:"Chart", section:"main" },
      { key:"t-schedule",  label:"Schedule", icon:"Cal", section:"main" },
      { key:"chat",        label:"Messages", icon:"Chat", section:"comms", badge:7 },
      { key:"library",     label:"Resource Library", icon:"Library", section:"comms" },
      { key:"profile",     label:"My Profile", icon:"User", section:"account" },
    ],
  },
  admin: {
    label: "Admin",
    user: { name:"Sarah Mitchell", role:"School Administrator", initials:"SM" },
    nav: [
      { key:"a-dashboard", label:"Overview", icon:"Home", section:"main" },
      { key:"a-students",  label:"Students", icon:"Users", section:"main" },
      { key:"a-staff",     label:"Staff & Teachers", icon:"Cap", section:"main" },
      { key:"a-timetable", label:"Timetable", icon:"Grid", section:"main" },
      { key:"a-fees",      label:"Fees & Billing", icon:"Wallet", section:"main", badge:12 },
      { key:"a-announce",  label:"Announcements", icon:"Megaphone", section:"main" },
      { key:"a-schedule",  label:"School Calendar", icon:"Cal", section:"main" },
      { key:"chat",        label:"Messages", icon:"Chat", section:"comms" },
      { key:"library",     label:"Resource Library", icon:"Library", section:"comms" },
      { key:"profile",     label:"My Profile", icon:"User", section:"account" },
    ],
  },
};

const SECTION_LABELS = { main:"Workspace", comms:"Communication", account:"Account" };

// Map every route key to its component (each is a thunk so React doesn't have to know order)
const SCREEN_MAP = {
  // Student
  dashboard: () => <window.Dashboard/>,
  courses:   () => <window.Courses/>,
  homework:  () => <window.Homework/>,
  schedule:  () => <window.Schedule/>,
  results:   () => <window.Results/>,
  chat:      () => <window.Chat/>,
  library:   () => <window.Library/>,
  fees:      () => <window.Fees/>,
  profile:   () => <window.Profile/>,
  // Teacher
  "t-dashboard":  ({startClass}) => <window.TeacherDashboard onStartClass={startClass}/>,
  "t-classes":    () => <window.Courses/>,            // reuse courses list
  "t-assignments":() => <window.TeacherAssignments/>,
  "t-attendance": () => <window.TeacherAttendance/>,
  "t-gradebook":  () => <window.Gradebook/>,
  "t-schedule":   () => <window.Schedule/>,
  // Admin
  "a-dashboard":  () => <window.AdminDashboard/>,
  "a-students":   () => <window.AdminStudents/>,
  "a-staff":      () => <window.AdminStudents/>,      // reuse
  "a-timetable":  () => <window.AdminTimetable/>,
  "a-fees":       () => <window.AdminFees/>,
  "a-announce":   () => <window.AdminAnnouncements/>,
  "a-schedule":   () => <window.Schedule/>,
};

const ROLE_DEFAULT_ROUTE = { student:"dashboard", teacher:"t-dashboard", admin:"a-dashboard" };

// Detail screen registry — keyed by nav type
const DETAIL_MAP = {
  "course":              (p,b) => <window.CourseDetail params={p} onBack={b}/>,
  "homework-detail":     (p,b) => <window.HomeworkDetail params={p} onBack={b}/>,
  "submission-success":  (p,b) => <window.SubmissionSuccess params={p} onBack={b}/>,
  "transaction-status":  (p,b) => <window.TransactionStatus params={p} onBack={b}/>,
  "edit-profile":        (p,b) => <window.EditProfile onBack={b}/>,
  "change-password":     (p,b) => <window.ChangePassword onBack={b}/>,
  "settings":            (p,b) => <window.Settings onBack={b}/>,
  "notifications-all":   (p,b) => <window.NotificationsAll onBack={b}/>,
  "student":             (p,b) => <window.StudentDetail params={p} onBack={b}/>,
  "grading":             (p,b) => <window.AssignmentGrading params={p} onBack={b}/>,
  "resource":            (p,b) => <window.ResourceView params={p} onBack={b}/>,
  "event":               (p,b) => <window.EventDetail params={p} onBack={b}/>,
  "create-assignment":   (p,b) => <window.CreateAssignment onBack={b}/>,
  "pay-now":             (p,b) => <window.PayNow params={p} onBack={b}/>,
  "full-schedule":       (p,b) => <window.FullSchedule onBack={b}/>,
  "add-event":           (p,b) => <window.AddEvent onBack={b}/>,
  "announcement":        (p,b) => <window.AnnouncementDetail params={p} onBack={b}/>,
  "add-student":         (p,b) => <window.StudentForm onBack={b} mode="add"/>,
  "edit-student":        (p,b) => <window.StudentForm onBack={b} mode="edit" params={p}/>,
  "view-transaction":    (p,b) => <window.TransactionView params={p} onBack={b}/>,
  "submissions":         (p,b) => <window.Submissions params={p} onBack={b}/>,
  "add-task":            (p,b) => <window.AddPersonalTask onBack={b}/>,
  "upload-resource":     (p,b) => <window.UploadResource onBack={b}/>,
  "new-message":         (p,b) => <window.NewMessage onBack={b}/>,
};
function DetailRender({ detail, onBack }){
  const r = DETAIL_MAP[detail.type];
  if(!r) return <div className="card"><div className="card-h">Coming soon</div><div className="muted">This screen is under construction.</div><button className="btn ghost" style={{marginTop:12}} onClick={onBack} data-silent="true">← Back</button></div>;
  return r(detail, onBack);
}

// TWEAK DEFAULTS (persisted)
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "primary": "#043472",
  "density": "comfortable",
  "showTopGreeting": true
}/*EDITMODE-END*/;

const PALETTES = [
  { name:"Navy",    primary:"#043472", primary2:"#1E5BB3", soft:"#E8EFF8", ink:"#032555" },
  { name:"Indigo",  primary:"#4F46E5", primary2:"#6E5CF5", soft:"#EEF0FE", ink:"#3730A3" },
  { name:"Emerald", primary:"#059669", primary2:"#10B981", soft:"#E6F7EE", ink:"#065F46" },
  { name:"Rose",    primary:"#E11D48", primary2:"#F43F5E", soft:"#FFE4E9", ink:"#9F1239" },
];

function applyPalette(p){
  const root = document.documentElement;
  root.style.setProperty("--primary", p.primary);
  root.style.setProperty("--primary-2", p.primary2);
  root.style.setProperty("--primary-soft", p.soft);
  root.style.setProperty("--primary-ink", p.ink);
}

function App(){
  const [authed, setAuthed] = useState(true);
  const [authStep, setAuthStep] = useState("login");
  const [role, setRole] = useState("student");
  const [route, setRoute] = useState("dashboard");
  const [detail, setDetail] = useState(null);
  const [inClass, setInClass] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [tweaksAvailable, setTweaksAvailable] = useState(false);
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);

  // Toast API — exposed globally
  const pushToast = (msg, type="success") => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(()=> setToasts(t => t.filter(x=>x.id!==id)), 2800);
  };
  useEffect(()=>{ window.toast = pushToast; },[]);

  // Navigation API
  useEffect(()=>{
    window.__nav = (type, params={}) => {
      if(type==="video-class"){ setInClass(true); return; }
      if(type==="back"){ setDetail(null); return; }
      if(type==="route"){ setRoute(params.route); setDetail(null); return; }
      setDetail({ type, ...params });
      window.scrollTo({ top:0, behavior:"smooth" });
    };
    window.__back = () => setDetail(null);
  },[]);

  useEffect(()=>{
    const handler = (e) => {
      if(!e.data) return;
      if(e.data.type==="__activate_edit_mode") setTweaksOpen(true);
      if(e.data.type==="__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({type:"__edit_mode_available"}, "*");
    setTweaksAvailable(true);
    return ()=>window.removeEventListener("message", handler);
  },[]);

  // Close drawer/notif/detail on route change
  useEffect(()=>{ setDrawerOpen(false); setNotifOpen(false); setDetail(null); }, [route]);

  // Esc closes drawer + notif
  useEffect(()=>{
    const onKey = (e) => { if(e.key==="Escape"){ setDrawerOpen(false); setNotifOpen(false); } };
    window.addEventListener("keydown", onKey);
    return ()=>window.removeEventListener("keydown", onKey);
  },[]);

  // Click delegation: any button without an explicit toast/handler gets generic feedback
  useEffect(()=>{
    const EXCLUDE = ".role-switch button, .sidebar .nav-item, .topbar .icon-btn, .bottom-nav button, .tabs .tab, .att-btn, .swatch, .hamburger, .vc-side .vc-tabs button, .pay-method, .toast button, .notif-panel .nlist .notif-row, .tweaks-panel button";
    const onClick = (e) => {
      const btn = e.target.closest("button, [data-nav]");
      if(!btn) return;

      // data-nav handling — works on any element (buttons, divs, cards)
      const navType = btn.dataset.nav;
      if(navType){
        try {
          const params = btn.dataset.navParams ? JSON.parse(btn.dataset.navParams) : {};
          window.__nav(navType, params);
        } catch { window.__nav(navType); }
      }

      // Generic toast handling — buttons only
      if(btn.tagName !== "BUTTON") return;
      if(btn.matches(EXCLUDE) || btn.closest(".tweaks-panel .group") || btn.dataset.silent==="true") return;
      const msg = btn.dataset.toast || (btn.innerText||"").trim().replace(/\s+/g," ").slice(0,80);
      if(!msg) return;
      const type = btn.dataset.toastType || (msg.toLowerCase().includes("delete")||msg.toLowerCase().includes("reject")||msg.toLowerCase().includes("cancel")?"info":"success");
      pushToast(btn.dataset.toast || ("✓ "+msg), type);
    };
    document.addEventListener("click", onClick);
    return ()=>document.removeEventListener("click", onClick);
  },[]);

  useEffect(()=>{
    const p = PALETTES.find(pp=>pp.primary===tweaks.primary) || PALETTES[0];
    applyPalette(p);
  },[tweaks.primary]);

  const setTweak = (k,v)=>{
    setTweaks(t=>({...t,[k]:v}));
    window.parent.postMessage({type:"__edit_mode_set_keys", edits:{[k]:v}}, "*");
  };

  const switchRole = (r) => {
    setRole(r);
    setRoute(ROLE_DEFAULT_ROUTE[r]);
    setDetail(null);
  };

  // Expose current role globally so any screen can read it
  useEffect(()=>{ window.__role = role; },[role]);

  if(!authed){
    if(authStep==="signup")  return <window.SignUp onBack={()=>setAuthStep("login")} onDone={()=>setAuthed(true)}/>;
    if(authStep==="forgot")  return <window.ForgotPassword onBack={()=>setAuthStep("login")}/>;
    return <window.Login onLogin={()=>setAuthed(true)} onSignUp={()=>setAuthStep("signup")} onForgot={()=>setAuthStep("forgot")}/>;
  }
  if(inClass) return <window.VideoClass onLeave={()=>setInClass(false)}/>;

  const cur = ROLES[role];
  const grouped = ["main","comms","account"].map(sec => ({
    section: sec,
    items: cur.nav.filter(n=>n.section===sec),
  })).filter(g=>g.items.length);

  const ScreenFn = SCREEN_MAP[route] || (() => <div className="muted">Coming soon</div>);

  return (
    <div className="app" data-screen-label={"00 "+cur.label+" — "+route}>
      <div className={"mobile-overlay"+(drawerOpen?" show":"")} onClick={()=>setDrawerOpen(false)}/>
      <aside className={"sidebar"+(drawerOpen?" open":"")}>
        <div className="brand">
          <img src={(window.__resources&&window.__resources.logo)||"logo.png"} alt="British Lyceum" className="brand-logo"/>
          <div>
            <div className="brand-name">British Lyceum</div>
            <div className="brand-sub">{cur.label} Portal</div>
          </div>
        </div>

        {grouped.map(g=>(
          <React.Fragment key={g.section}>
            <div className="nav-section-label">{SECTION_LABELS[g.section]}</div>
            {g.items.map(n=>{
              const Icon = Ic[n.icon] || Ic.Home;
              return (
                <button key={n.key} className={"nav-item"+(route===n.key?" active":"")} onClick={()=>setRoute(n.key)} aria-current={route===n.key?"page":undefined}>
                  <Icon className="nav-ico"/>
                  <span>{n.label}</span>
                  {n.badge && <span className="nav-badge">{n.badge}</span>}
                </button>
              );
            })}
          </React.Fragment>
        ))}

        <div className="sidebar-foot">
          <div className="user-card">
            <div className="avatar">{cur.user.initials}</div>
            <div className="who">
              <div className="name">{cur.user.name}</div>
              <div className="role">{cur.user.role}</div>
            </div>
            <button style={{color:"var(--ink-3)"}} title="Sign out" onClick={()=>setAuthed(false)} aria-label="Sign out"><Ic.LogOut size={15}/></button>
          </div>
        </div>
      </aside>

      <div className="main">
        <div className="topbar">
          <button className="hamburger" onClick={()=>setDrawerOpen(true)} aria-label="Open menu"><Ic.Menu/></button>
          <div className="role-switch" title="Switch role (demo)" role="tablist">
            {Object.keys(ROLES).map(r=>(
              <button key={r} className={role===r?"active":""} onClick={()=>switchRole(r)} role="tab" aria-selected={role===r}>
                {r==="student" && <Ic.User size={12}/>}
                {r==="teacher" && <Ic.Cap size={12}/>}
                {r==="admin" && <Ic.Shield size={12}/>}
                <span>{ROLES[r].label}</span>
              </button>
            ))}
          </div>
          <div className="search" style={{marginLeft:18}}>
            <Ic.Search/> <input placeholder={role==="admin"?"Search students, invoices, staff…":role==="teacher"?"Search students, classes…":"Search courses, homework, classmates…"} aria-label="Search"/>
            <span style={{fontSize:11,padding:"2px 7px",background:"white",border:"1px solid var(--border)",borderRadius:6,color:"var(--ink-3)"}}>⌘K</span>
          </div>
          <div className="topbar-right">
            {role==="student" && (
              <button className="btn sm" onClick={()=>setInClass(true)} style={{background:"#DC2626"}} aria-label="Join live class">
                <span style={{width:6,height:6,borderRadius:"50%",background:"white",animation:"pulse 1.6s infinite"}}></span>
                <span className="hide-mobile">Join live class</span>
                <span className="show-mobile" style={{display:"none"}}>Live</span>
              </button>
            )}
            <button className="icon-btn" title="Notifications" aria-label="Notifications" onClick={()=>setNotifOpen(o=>!o)} data-silent="true"><Ic.Bell/><span className="dot"></span></button>
            <button className="icon-btn" title="Settings" aria-label="Settings" onClick={()=>window.__nav("settings")} data-silent="true"><Ic.Settings/></button>
            <div className="avatar" style={{width:36,height:36}} aria-hidden="true">{cur.user.initials}</div>
          </div>
        </div>

        <div className="page" key={role+"/"+route+"/"+(detail?detail.type:"")}>
          {detail
            ? <DetailRender detail={detail} onBack={()=>setDetail(null)}/>
            : <ScreenFn nav={window.__nav} startClass={()=>setInClass(true)}/>}
        </div>
      </div>

      {tweaksAvailable && tweaksOpen && (
        <div className="tweaks-panel">
          <h4>Tweaks <button onClick={()=>{setTweaksOpen(false);window.parent.postMessage({type:"__edit_mode_dismissed"},"*");}} style={{color:"var(--ink-3)"}} aria-label="Close tweaks"><Ic.X size={14}/></button></h4>
          <div className="group">
            <div className="grp-l">Accent palette</div>
            <div className="swatches">
              {PALETTES.map(p=>(
                <div key={p.name} className={"swatch"+(tweaks.primary===p.primary?" active":"")}
                  style={{background:`linear-gradient(135deg,${p.primary},${p.primary2})`}}
                  title={p.name}
                  onClick={()=>setTweak("primary", p.primary)}/>
              ))}
            </div>
          </div>
          <div className="group">
            <div className="grp-l">View role</div>
            <div style={{display:"flex",gap:6}}>
              {Object.keys(ROLES).map(r=>(
                <button key={r} onClick={()=>switchRole(r)}
                  style={{flex:1,padding:"7px 0",borderRadius:8,fontSize:12,fontWeight:600,
                          background:role===r?"var(--primary-soft)":"var(--surface-2)",
                          color:role===r?"var(--primary-ink)":"var(--ink-2)"}}>
                  {ROLES[r].label}
                </button>
              ))}
            </div>
          </div>
          <div className="group">
            <div className="grp-l">Demo actions</div>
            <button className="btn sm" style={{width:"100%"}} onClick={()=>setInClass(true)}><Ic.Video size={12}/> Enter video classroom</button>
          </div>
        </div>
      )}
      {notifOpen && <NotifPanel onClose={()=>setNotifOpen(false)} role={role}/>}

      <Toaster toasts={toasts} onDismiss={(id)=>setToasts(t=>t.filter(x=>x.id!==id))}/>

      {/* Mobile bottom nav — 4 primary destinations + central video-class FAB */}
      <BottomNav role={role} route={route} setRoute={setRoute} onJoinClass={()=>setInClass(true)}/>

    </div>
  );
}

// ============ TOASTER ============
function Toaster({ toasts, onDismiss }){
  return (
    <div className="toaster" aria-live="polite" aria-atomic="true">
      {toasts.map(t=>(
        <div key={t.id} className={"toast "+(t.type||"")}>
          <span className="toast-ic">
            {t.type==="error" ? <Ic.X size={11} stroke={2.5}/> : t.type==="info" ? <Ic.Bolt size={11} stroke={2.5}/> : <Ic.Check size={11} stroke={2.5}/>}
          </span>
          <span>{t.msg}</span>
          <button className="dismiss" onClick={()=>onDismiss(t.id)} data-silent="true" aria-label="Dismiss"><Ic.X size={12} stroke={2}/></button>
        </div>
      ))}
    </div>
  );
}

// ============ NOTIFICATION PANEL ============
const NOTIFS = {
  student: [
    { ic:<Ic.Cap/>,    c:"#6366F1", t:"Physics class starting in 12 min", d:"Dr. David Chen · Room A-205", x:"Just now", unread:true },
    { ic:<Ic.File/>,   c:"#F59E0B", t:"Chemistry homework due tomorrow", d:"Submit by 11:59 PM",            x:"1 hr ago",  unread:true },
    { ic:<Ic.Wallet/>, c:"#DC2626", t:"Fee payment reminder",            d:"November tuition · PKR 45,000",  x:"3 hr ago",  unread:true },
    { ic:<Ic.Trophy/>, c:"#10B981", t:"You scored A+ in Mathematics",     d:"Mid-term · 97/100",             x:"Yesterday" },
    { ic:<Ic.Chat/>,   c:"#0EA5A4", t:"New message from Ms. Sara Ahmed", d:"Great work on the mid-term!",   x:"Yesterday" },
  ],
  teacher: [
    { ic:<Ic.File/>,   c:"#F59E0B", t:"23 assignments awaiting your review", d:"Chapter 4 Quiz — Thermodynamics", x:"15 min ago", unread:true },
    { ic:<Ic.Cap/>,    c:"#6366F1", t:"Class starting soon — Grade 9-A",     d:"Advanced Physics · 09:15 AM",     x:"30 min ago", unread:true },
    { ic:<Ic.Megaphone/>, c:"#EC4899", t:"Staff meeting moved to 3:30 PM",   d:"Conference Room B",              x:"2 hr ago" },
  ],
  admin: [
    { ic:<Ic.Wallet/>, c:"#F59E0B", t:"12 fee approvals pending",         d:"Total: $2,825 awaiting review",   x:"5 min ago", unread:true },
    { ic:<Ic.User/>,   c:"#6366F1", t:"New enrolment application",        d:"Bilal Yousaf · Grade 8",          x:"1 hr ago",  unread:true },
    { ic:<Ic.Money/>,  c:"#10B981", t:"Daily collection report ready",    d:"$18,400 collected today",         x:"3 hr ago" },
    { ic:<Ic.Shield/>, c:"#DC2626", t:"Security policy update required",  d:"3 staff have not completed",      x:"Yesterday" },
  ],
};
function NotifPanel({ onClose, role }){
  const list = NOTIFS[role] || [];
  return (
    <>
      <div className="mobile-overlay show" onClick={onClose}/>
      <div className="notif-panel">
        <div className="nh">
          <h4>Notifications</h4>
          <button className="mark" data-toast="All notifications marked as read">Mark all read</button>
        </div>
        <div className="nlist">
          {list.map((n,i)=>(
            <div key={i} className={"notif-row"+(n.unread?" unread":"")}>
              <div className="nic" style={{background:n.c+"22",color:n.c}}>{n.ic}</div>
              <div className="nbody">
                <div className="nt">{n.t}</div>
                <div className="nd">{n.d}</div>
                <div className="nx">{n.x}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="nh" style={{borderTop:"1px solid var(--border-soft)",borderBottom:"none",justifyContent:"center"}}>
          <button className="mark" data-silent="true" onClick={onClose}>Close</button>
        </div>
      </div>
    </>
  );
}

// ============ BOTTOM NAV (mobile only) ============
const BOTTOM_NAV_ITEMS = {
  student: [
    { key:"dashboard", label:"Home", icon:"Home" },
    { key:"homework",  label:"Diary", icon:"Book", badge:3 },
    { key:"__live",    label:"", icon:"Video", fab:true },
    { key:"chat",      label:"Chat", icon:"Chat", badge:4 },
    { key:"profile",   label:"Profile", icon:"User" },
  ],
  teacher: [
    { key:"t-dashboard",  label:"Home", icon:"Home" },
    { key:"t-attendance", label:"Roll", icon:"Check" },
    { key:"__live",       label:"", icon:"Video", fab:true },
    { key:"t-gradebook",  label:"Grades", icon:"Chart" },
    { key:"profile",      label:"Profile", icon:"User" },
  ],
  admin: [
    { key:"a-dashboard", label:"Overview", icon:"Home" },
    { key:"a-students",  label:"Students", icon:"Users" },
    { key:"a-announce",  label:"Notice", icon:"Megaphone" },
    { key:"a-fees",      label:"Fees", icon:"Wallet", badge:12 },
    { key:"profile",     label:"Profile", icon:"User" },
  ],
};

function BottomNav({ role, route, setRoute, onJoinClass }){
  const items = BOTTOM_NAV_ITEMS[role];
  return (
    <nav className="bottom-nav" aria-label="Primary mobile navigation">
      {items.map((it,i)=>{
        const Icon = Ic[it.icon] || Ic.Home;
        if(it.fab){
          return (
            <button key={i} className="bn-fab" onClick={onJoinClass} aria-label="Enter video classroom">
              <Icon/>
            </button>
          );
        }
        const active = route === it.key;
        return (
          <button key={i} className={"bn-item"+(active?" active":"")} onClick={()=>setRoute(it.key)} aria-current={active?"page":undefined}>
            <Icon/>
            <span>{it.label}</span>
            {it.badge && <span className="bn-badge">{it.badge}</span>}
          </button>
        );
      })}
    </nav>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);
