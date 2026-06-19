// Detail / drill-in screens for the Lyceum web app
// (useState already declared in screens.jsx — shared global scope)

function DetailHeader({ eyebrow, title, action, onBack }){
  return (
    <div className="detail-header">
      <button className="back-btn" onClick={onBack} aria-label="Go back" data-silent="true"><Ic.ChevL/></button>
      <div className="titles">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
      </div>
      {action}
    </div>
  );
}

// ============ COURSE DETAIL ============
function CourseDetail({ params, onBack }){
  const c = params.course || { code:"PHY", name:"Advanced Physics", teacher:"Dr. David Chen", room:"Room A-205", color:"#6366F1", progress:65, grade:"A", score:92 };
  const [tab, setTab] = useState("overview");
  return (
    <>
      <DetailHeader eyebrow="My courses" title={c.name} onBack={onBack} action={
        <button className="btn" data-toast="✓ Course added to favourites"><Ic.Star size={14}/> Favourite</button>
      }/>
      <div className="detail-hero" style={{background:`linear-gradient(135deg, ${c.color}, ${c.color}CC)`}}>
        <div className="row" style={{gap:14}}>
          <div style={{width:54,height:54,borderRadius:14,background:"rgba(255,255,255,.18)",display:"grid",placeItems:"center",fontSize:22,fontWeight:700}}>{c.code[0]}</div>
          <div>
            <div className="tiny" style={{color:"rgba(255,255,255,.85)"}}>Grade 9 · Section A</div>
            <h2>{c.name}</h2>
            <div style={{opacity:.85,fontSize:13}}>{c.teacher} · {c.room} · 28 students enrolled</div>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><div className="v">{c.progress}%</div><div className="l">Progress</div></div>
          <div className="hero-stat"><div className="v">{c.grade}</div><div className="l">Current grade</div></div>
          <div className="hero-stat"><div className="v">{c.score}/100</div><div className="l">Avg score</div></div>
          <div className="hero-stat"><div className="v">24</div><div className="l">Lessons</div></div>
        </div>
      </div>

      <div className="tabs" style={{marginBottom:16}}>
        {["overview","assignments","materials","attendance"].map(t=>(
          <button key={t} className={"tab"+(tab===t?" active":"")} onClick={()=>setTab(t)} data-silent="true">
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      {tab==="overview" && (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <div className="card">
            <div className="card-h">Up next</div>
            <div className="divider"/>
            <div className="timeline-row" style={{borderLeftColor:c.color,padding:"12px 16px"}}>
              <div className="time">09:15<div className="dur">90 min</div></div>
              <div>
                <div className="title">Thermodynamics — Live class</div>
                <div className="sub">Chapter 4 · Room A-205</div>
              </div>
              <div><button className="btn sm" data-nav="video-class"><Ic.Video size={12}/> Join</button></div>
            </div>
          </div>
          <div className="card">
            <div className="card-h">Syllabus progress</div>
            <div className="divider"/>
            {[
              { ch:"Ch 1 — Mechanics", done:true },
              { ch:"Ch 2 — Waves", done:true },
              { ch:"Ch 3 — Optics", done:true },
              { ch:"Ch 4 — Thermodynamics", current:true },
              { ch:"Ch 5 — Electricity", done:false },
              { ch:"Ch 6 — Magnetism", done:false },
            ].map((s,i)=>(
              <div key={i} className="row" style={{gap:10,padding:"8px 0",borderBottom:i<5?"1px solid var(--border-soft)":"none"}}>
                <div style={{width:22,height:22,borderRadius:"50%",border:s.done||s.current?"none":"1.5px solid var(--border)",
                  background:s.done?c.color:s.current?"var(--warn)":"transparent",
                  display:"grid",placeItems:"center",color:"white",flexShrink:0}}>
                  {s.done && <Ic.Check size={11} stroke={3}/>}
                  {s.current && <span style={{width:6,height:6,background:"white",borderRadius:"50%"}}/>}
                </div>
                <div style={{flex:1,fontSize:13,fontWeight:s.current?600:500,color:s.done||s.current?"var(--ink)":"var(--ink-3)"}}>{s.ch}</div>
                {s.current && <span className="pill warn">In progress</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab==="assignments" && (
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {[
            { kind:"HOMEWORK",  t:"Chapter 1 Questions", due:"17 Nov, Mon", status:"submitted" },
            { kind:"QUIZ",      t:"Energy & Motion",     due:"15 Nov, Sat", status:"missed" },
            { kind:"FINAL EXAM", t:"Project: Simple Machines", due:"22 Nov, Fri", status:"pending" },
            { kind:"LAB",       t:"Heat Transfer Report", due:"25 Nov, Mon", status:"pending" },
          ].map((a,i)=>(
            <div key={i} className="card" style={{padding:16,cursor:"pointer"}} onClick={()=>window.__nav("homework-detail",{title:a.t})}>
              <div className="spread">
                <div>
                  <span className="pill primary" style={{fontSize:10.5}}>{a.kind}</span>
                  <div style={{fontWeight:600,marginTop:8,fontSize:14}}>{a.t}</div>
                  <div className="muted" style={{fontSize:12,marginTop:3}}><Ic.Cal size={11}/> Due: {a.due}</div>
                </div>
                {a.status==="submitted" && <span className="pill success"><Ic.Check size={11}/> Submitted</span>}
                {a.status==="missed" && <span className="pill danger"><Ic.Clock size={11}/> Missed</span>}
                {a.status==="pending" && <span className="pill"><Ic.Pencil size={11}/> Pending</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab==="materials" && (
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",gap:12}}>
          {[
            { type:"PDF", color:"#EF4444", t:"Chapter 4 — Slides", s:"PDF · 2.3 MB" },
            { type:"VID", color:"#6366F1", t:"Thermodynamics Lecture", s:"Video · 45 min" },
            { type:"DOC", color:"#3B82F6", t:"Reading list", s:"DOCX · 0.5 MB" },
            { type:"PDF", color:"#EF4444", t:"Practice problems", s:"PDF · 1.1 MB" },
            { type:"LNK", color:"#10B981", t:"External reference", s:"Web link" },
          ].map((r,i)=>(
            <div key={i} className="card" style={{padding:16,cursor:"pointer"}} onClick={()=>window.__nav("resource",{title:r.t})}>
              <div className="row" style={{justifyContent:"space-between"}}>
                <div style={{width:38,height:38,borderRadius:9,background:r.color,color:"white",display:"grid",placeItems:"center",fontWeight:800,fontSize:11}}>{r.type}</div>
                <button style={{color:"var(--ink-3)"}} data-silent="true"><Ic.Download size={15}/></button>
              </div>
              <div style={{fontWeight:600,fontSize:13.5,marginTop:10}}>{r.t}</div>
              <div className="muted" style={{fontSize:11.5,marginTop:2}}>{r.s}</div>
            </div>
          ))}
        </div>
      )}

      {tab==="attendance" && (
        <div className="card">
          <div className="card-h">Your attendance</div>
          <div className="card-sub">94% — Excellent · 41 present · 4 absent · 0 late</div>
          <div className="divider"/>
          {[ "Nov 13 — Present","Nov 11 — Present","Nov 8 — Absent (excused)","Nov 6 — Present","Nov 4 — Present","Nov 1 — Present"].map((d,i)=>(
            <div key={i} className="spread" style={{padding:"10px 0",borderBottom:i<5?"1px solid var(--border-soft)":"none"}}>
              <span style={{fontSize:13}}>{d.split(" — ")[0]}</span>
              <span className={"pill "+(d.includes("Present")?"success":d.includes("Absent")?"warn":"")} style={{fontSize:11}}>{d.split(" — ")[1]}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// ============ HOMEWORK DETAIL / SUBMIT ============
function HomeworkDetail({ params, onBack }){
  const title = params.title || "Chapter 5 — Work & Energy";
  const [files, setFiles] = useState([
    { name:"Physics_Assignment.pdf", size:"2.3 MB", progress:67, color:"#EF4444", type:"PDF" },
    { name:"Diagrams.docx",          size:"1.1 MB", progress:100, color:"#3B82F6", type:"DOC" },
  ]);
  const addFile = () => {
    setFiles(f=>[...f, { name:`Notes_${Date.now()%1000}.pdf`, size:"0.8 MB", progress:0, color:"#EF4444", type:"PDF" }]);
    setTimeout(()=> setFiles(f => f.map(x => x.progress<100 ? {...x, progress:Math.min(100, x.progress+30)} : x)), 600);
  };
  return (
    <>
      <DetailHeader eyebrow="Homework diary" title={title} onBack={onBack} action={
        <button className="btn ghost" data-toast="Reminder set for 1 hour before due"><Ic.Bell size={14}/> Remind me</button>
      }/>

      <div className="card" style={{marginBottom:16,padding:18}}>
        <div className="row" style={{gap:8}}>
          <span className="pill primary">HOMEWORK</span>
          <span className="pill warn"><Ic.Clock size={11}/> Due in 4 days</span>
        </div>
        <h3 style={{margin:"10px 0 4px",fontSize:18,fontWeight:700}}>{title}</h3>
        <div className="muted" style={{fontSize:13}}>Physics · Dr. David Chen · Due 17 Nov, Monday · 11:59 PM</div>
        <div className="divider"/>
        <div style={{fontSize:13.5,color:"var(--ink-2)",lineHeight:1.6}}>
          <strong>Instructions:</strong>
          <ul style={{marginTop:6,paddingLeft:20}}>
            <li>Solve Question No. 1 through 6 (short questions) from the textbook</li>
            <li>Practice numerical problems 2 and 3 in Chapter 5</li>
            <li>Include all working steps and diagrams where relevant</li>
            <li>Submit as a single PDF or DOCX file (max 10 MB)</li>
          </ul>
        </div>
      </div>

      <div className="card" style={{marginBottom:16,background:"linear-gradient(135deg, var(--primary), var(--primary-2))",color:"white"}}>
        <div className="card-h" style={{color:"white"}}>Submit your work</div>
        <div style={{color:"rgba(255,255,255,.85)",fontSize:12.5,marginTop:2}}>Accepted: PDF, DOCX, JPG, PNG · Max size 10 MB per file</div>
        <div style={{marginTop:14,display:"flex",flexDirection:"column",gap:10}}>
          {files.map((f,i)=>(
            <div key={i} className="file-row" style={{background:"rgba(255,255,255,.12)",borderColor:"rgba(255,255,255,.16)",color:"white"}}>
              <div className="fic" style={{background:f.color}}>{f.type}</div>
              <div className="body">
                <div className="nm">{f.name}</div>
                <div className="sub" style={{color:"rgba(255,255,255,.7)"}}>{f.size} · {f.progress<100?"Uploading…":"Done"}</div>
                <div className="prog" style={{background:"rgba(255,255,255,.18)"}}><span style={{width:f.progress+"%",background:"white"}}/></div>
              </div>
              <span style={{fontSize:12,fontWeight:600,minWidth:38,textAlign:"right"}}>{f.progress}%</span>
              {f.progress===100 && <Ic.Check size={16} stroke={2.5}/>}
            </div>
          ))}
          <button className="upload-big" onClick={addFile} data-silent="true"
            style={{background:"rgba(255,255,255,.08)",borderColor:"rgba(255,255,255,.3)",color:"white"}}>
            <div className="ic"><Ic.Upload/></div>
            <div style={{fontWeight:600,fontSize:13}}>Add more files</div>
            <div style={{fontSize:12,opacity:.8,marginTop:4}}>Click to browse or drag & drop</div>
          </button>
        </div>
      </div>

      <button className="btn lg" style={{width:"100%"}} onClick={()=>window.__nav("submission-success",{title})} data-silent="true">
        Submit assignment →
      </button>
    </>
  );
}

// ============ SUBMISSION SUCCESS ============
function SubmissionSuccess({ params, onBack }){
  return (
    <div style={{maxWidth:480,margin:"60px auto",textAlign:"center"}}>
      <div style={{width:88,height:88,borderRadius:"50%",background:"#DCFCE7",color:"#15803D",display:"grid",placeItems:"center",margin:"0 auto"}}>
        <Ic.Check size={42} stroke={2.5}/>
      </div>
      <h1 style={{fontFamily:"var(--font-serif)",fontWeight:500,fontSize:"clamp(28px,4vw,38px)",letterSpacing:"-.01em",margin:"22px 0 8px"}}>Submitted!</h1>
      <div className="muted" style={{maxWidth:380,margin:"0 auto",fontSize:14}}>Your assignment has been submitted successfully. Dr. David Chen will review it soon.</div>
      <div className="card" style={{marginTop:26,textAlign:"left"}}>
        <div className="spread" style={{padding:"8px 0",borderBottom:"1px solid var(--border-soft)"}}>
          <span className="muted" style={{fontSize:12.5}}>Assignment</span><span style={{fontWeight:600,fontSize:13}}>{params.title || "Chapter 5 — Work & Energy"}</span>
        </div>
        <div className="spread" style={{padding:"8px 0",borderBottom:"1px solid var(--border-soft)"}}>
          <span className="muted" style={{fontSize:12.5}}>Submitted at</span><span style={{fontWeight:600,fontSize:13}}>Nov 13 · 10:47 AM</span>
        </div>
        <div className="spread" style={{padding:"8px 0"}}>
          <span className="muted" style={{fontSize:12.5}}>Status</span><span className="pill success"><Ic.Check size={11}/> Submitted on time</span>
        </div>
      </div>
      <div style={{display:"flex",gap:10,marginTop:22,flexDirection:"column"}}>
        <button className="btn lg" onClick={onBack} data-silent="true">Back to homework</button>
        <button className="btn outline" data-toast="Opening submission preview…">View submission</button>
      </div>
    </div>
  );
}

// ============ TRANSACTION STATUS ============
function TransactionStatus({ params, onBack }){
  return (
    <>
      <DetailHeader eyebrow="Fee payment" title="Transaction status" onBack={onBack}/>
      <div className="card" style={{padding:28,textAlign:"center"}}>
        <div style={{width:74,height:74,borderRadius:"50%",background:"var(--warn-soft)",color:"var(--warn)",display:"grid",placeItems:"center",margin:"0 auto"}}>
          <Ic.Clock size={32}/>
        </div>
        <h2 style={{fontFamily:"var(--font-serif)",fontWeight:500,fontSize:24,margin:"18px 0 6px"}}>Verifying payment</h2>
        <div className="muted" style={{fontSize:13.5,maxWidth:380,margin:"0 auto"}}>We've received your receipt. Our finance team is currently reviewing the details — this usually takes a few minutes.</div>
      </div>

      <div style={{marginTop:24}}>
        <div className="tiny" style={{marginBottom:10}}>Status timeline</div>
        {[
          { dot:"var(--primary)", t:"Proof submitted",  d:"Receipt uploaded successfully", x:"10:42 AM · Today",  done:true },
          { dot:"var(--warn)",    t:"In review",         d:"Finance team verifying bank records", x:"In progress", current:true },
          { dot:"var(--ink-4)",   t:"Approved",          d:"Fee status will be updated",          x:"Pending" },
          { dot:"var(--ink-4)",   t:"Receipt issued",    d:"Final receipt sent to your email",    x:"Pending" },
        ].map((s,i,arr)=>(
          <div key={i} className="row" style={{gap:14,alignItems:"flex-start",position:"relative",paddingBottom:i<arr.length-1?14:0}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <div style={{width:14,height:14,borderRadius:"50%",background:s.dot,boxShadow: s.current?`0 0 0 4px ${s.dot}33`:""}}/>
              {i<arr.length-1 && <div style={{width:2,height:36,background:"var(--border)"}}/>}
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:11.5,color:"var(--ink-3)",fontWeight:600}}>{s.x}</div>
              <div style={{fontWeight:600,fontSize:13.5,marginTop:2}}>{s.t}</div>
              <div className="muted" style={{fontSize:12.5}}>{s.d}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{marginTop:24}}>
        <div className="card-h">Attachment</div>
        <div className="divider"/>
        <div className="file-row">
          <div className="fic" style={{background:"#EF4444"}}>PDF</div>
          <div className="body">
            <div className="nm">receipt_nov_2025.pdf</div>
            <div className="sub">2.4 MB · Uploaded 10 mins ago</div>
          </div>
          <button className="btn ghost sm" data-toast="Opening receipt…">View</button>
        </div>
      </div>

      <button className="btn lg" style={{width:"100%",marginTop:18}} onClick={onBack} data-silent="true">Back to fees</button>
    </>
  );
}

// ============ EDIT PROFILE ============
function EditProfile({ onBack }){
  return (
    <>
      <DetailHeader eyebrow="My profile" title="Edit profile" onBack={onBack} action={
        <button className="btn" data-toast="✓ Profile updated successfully" data-nav="back">Save changes</button>
      }/>
      <div className="card" style={{display:"flex",alignItems:"center",gap:18,marginBottom:18}}>
        <div className="avatar" style={{width:74,height:74,fontSize:24}}>AG</div>
        <div style={{flex:1}}>
          <div style={{fontWeight:700,fontSize:15}}>Profile photo</div>
          <div className="muted" style={{fontSize:12,marginTop:2}}>JPG or PNG · Max 2 MB · Square recommended</div>
        </div>
        <button className="btn ghost sm" data-toast="Photo updated"><Ic.Upload size={13}/> Change</button>
      </div>
      <div className="card">
        <div className="card-h">Personal information</div>
        <div className="divider"/>
        <div className="info-grid">
          <FieldInput label="Full name" defaultValue="Amelia Grace"/>
          <FieldInput label="Date of birth" defaultValue="2010-07-20" type="date"/>
          <FieldInput label="Email" defaultValue="amelia.grace@lyceum.edu" type="email"/>
          <FieldInput label="Phone" defaultValue="+1 555 0192"/>
          <FieldInput label="Parent / Guardian" defaultValue="Mr. James Grace"/>
          <FieldInput label="Emergency contact" defaultValue="+92 321 9876543"/>
        </div>
        <div className="card" style={{marginTop:16,background:"var(--primary-soft)",border:"none"}}>
          <div className="row" style={{gap:10}}>
            <Ic.Shield size={18} stroke={2}/>
            <div>
              <div style={{fontSize:12.5,fontWeight:600,color:"var(--primary-ink)"}}>Student ID: 123345678 · Grade 9, Section A</div>
              <div style={{fontSize:11.5,color:"var(--primary-ink)",opacity:.8,marginTop:2}}>Contact admin to update grade or section</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function FieldInput(p){
  const { label } = p;
  const rest = Object.assign({}, p);
  delete rest.label;
  return (
    <div>
      <div className="tiny" style={{marginBottom:6,fontSize:10.5}}>{label}</div>
      <input className="input" {...rest}/>
    </div>
  );
}

// ============ CHANGE PASSWORD ============
function ChangePassword({ onBack }){
  const [pw, setPw] = useState({ cur:"", n1:"", n2:"" });
  const rules = [
    { l:"At least 8 characters",     ok: pw.n1.length>=8 },
    { l:"Contains an uppercase letter", ok: /[A-Z]/.test(pw.n1) },
    { l:"Contains a lowercase letter",  ok: /[a-z]/.test(pw.n1) },
    { l:"Contains a number",            ok: /\d/.test(pw.n1) },
    { l:"Passwords match",              ok: pw.n1 && pw.n1===pw.n2 },
  ];
  const allOk = rules.every(r=>r.ok);
  return (
    <>
      <DetailHeader eyebrow="Account settings" title="Change password" onBack={onBack}/>
      <div style={{maxWidth:520}}>
        <div className="card">
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <FieldInput label="Current password" type="password" value={pw.cur} onChange={e=>setPw({...pw,cur:e.target.value})}/>
            <FieldInput label="New password" type="password" value={pw.n1} onChange={e=>setPw({...pw,n1:e.target.value})}/>
            <FieldInput label="Confirm new password" type="password" value={pw.n2} onChange={e=>setPw({...pw,n2:e.target.value})}/>
          </div>
          <div className="divider"/>
          <div className="tiny" style={{marginBottom:8}}>Password requirements</div>
          {rules.map((r,i)=>(
            <div key={i} className="row" style={{gap:8,padding:"4px 0",fontSize:13,color:r.ok?"var(--success)":"var(--ink-3)"}}>
              <span style={{width:18,height:18,borderRadius:"50%",background:r.ok?"var(--success-soft)":"var(--surface-2)",color:r.ok?"var(--success)":"var(--ink-4)",display:"grid",placeItems:"center"}}>{r.ok? <Ic.Check size={10} stroke={3}/> : <Ic.X size={10} stroke={2}/>}</span>
              {r.l}
            </div>
          ))}
          <button className="btn lg" style={{width:"100%",marginTop:16,opacity:allOk?1:.5,pointerEvents:allOk?"auto":"none"}}
            data-toast={allOk ? "✓ Password updated — please sign in again" : ""} data-nav="back">
            Update password
          </button>
        </div>
      </div>
    </>
  );
}

// ============ SETTINGS ============
function Settings({ onBack }){
  const [notif,setNotif] = useState({ email:true, push:true, sms:false, weeklyDigest:true });
  const [pref,setPref] = useState({ darkMode:false, sound:true, compact:false });
  const Tog = ({k,group}) => {
    const obj = group==="notif"?notif:pref;
    const setObj = group==="notif"?setNotif:setPref;
    return (
      <div className={"toggle"+(obj[k]?" on":"")} onClick={()=>setObj({...obj,[k]:!obj[k]})}></div>
    );
  };
  return (
    <>
      <DetailHeader eyebrow="Account" title="Settings" onBack={onBack}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div className="card">
          <div className="card-h">Notifications</div>
          <div className="card-sub">Choose how you receive updates</div>
          <div className="divider"/>
          {[
            { k:"email", t:"Email notifications", d:"Class updates, grades, announcements" },
            { k:"push", t:"Push notifications",  d:"Real-time alerts on this device" },
            { k:"sms",  t:"SMS alerts",          d:"Urgent items only — fee due, exam day" },
            { k:"weeklyDigest", t:"Weekly digest", d:"Sunday summary of next week" },
          ].map((r,i)=>(
            <div key={i} className="spread" style={{padding:"10px 0",borderBottom:i<3?"1px solid var(--border-soft)":"none"}}>
              <div><div style={{fontSize:13.5,fontWeight:600}}>{r.t}</div><div className="muted" style={{fontSize:12}}>{r.d}</div></div>
              <Tog k={r.k} group="notif"/>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-h">Preferences</div>
          <div className="card-sub">Appearance and behaviour</div>
          <div className="divider"/>
          {[
            { k:"darkMode", t:"Dark mode",      d:"Easier on the eyes after sunset" },
            { k:"sound",    t:"Sound effects",  d:"Subtle UI sounds for actions" },
            { k:"compact",  t:"Compact mode",   d:"Denser layout, less padding" },
          ].map((r,i)=>(
            <div key={i} className="spread" style={{padding:"10px 0",borderBottom:i<2?"1px solid var(--border-soft)":"none"}}>
              <div><div style={{fontSize:13.5,fontWeight:600}}>{r.t}</div><div className="muted" style={{fontSize:12}}>{r.d}</div></div>
              <Tog k={r.k} group="pref"/>
            </div>
          ))}
        </div>
        <div className="card" style={{gridColumn:"span 2"}}>
          <div className="card-h">Account & security</div>
          <div className="divider"/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))",gap:10}}>
            <div className="list-row" data-nav="change-password" style={{cursor:"pointer"}}>
              <div className="ic" style={{background:"#FEE9E2",color:"var(--orange)"}}><Ic.Lock/></div>
              <div className="body"><div className="title">Change password</div><div className="desc">Last changed 3 months ago</div></div>
              <Ic.ChevR className="chev" size={16}/>
            </div>
            <div className="list-row" data-toast="2-factor authentication setup opening…" style={{cursor:"pointer"}}>
              <div className="ic" style={{background:"#DCFCE7",color:"#15803D"}}><Ic.Shield/></div>
              <div className="body"><div className="title">Two-factor auth</div><div className="desc">Add an extra layer of security</div></div>
              <Ic.ChevR className="chev" size={16}/>
            </div>
            <div className="list-row" data-toast="Active sessions opening…" style={{cursor:"pointer"}}>
              <div className="ic" style={{background:"var(--primary-soft)",color:"var(--primary)"}}><Ic.Globe/></div>
              <div className="body"><div className="title">Active sessions</div><div className="desc">Devices signed in to your account</div></div>
              <Ic.ChevR className="chev" size={16}/>
            </div>
            <div className="list-row" data-toast="Help center opening…" style={{cursor:"pointer"}}>
              <div className="ic" style={{background:"#FCE7F3",color:"var(--pink)"}}><Ic.Chat/></div>
              <div className="body"><div className="title">Help center</div><div className="desc">FAQs, contact support</div></div>
              <Ic.ChevR className="chev" size={16}/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ============ ALL NOTIFICATIONS ============
function NotificationsAll({ onBack }){
  const [tab,setTab] = useState("All");
  const items = window.NOTIFS_DATA || [
    { c:"#6366F1", t:"Physics class starting in 12 min", d:"Dr. David Chen · Room A-205", x:"Just now", unread:true, type:"Class" },
    { c:"#F59E0B", t:"Chemistry homework due tomorrow", d:"Submit by 11:59 PM", x:"1 hr ago", unread:true, type:"Homework" },
    { c:"#DC2626", t:"Fee payment reminder", d:"November tuition · PKR 45,000", x:"3 hr ago", unread:true, type:"Fees" },
    { c:"#10B981", t:"You scored A+ in Mathematics", d:"Mid-term · 97/100", x:"Yesterday", type:"Grades" },
    { c:"#0EA5A4", t:"New message from Ms. Sara Ahmed", d:"Great work on the mid-term!", x:"Yesterday", type:"Messages" },
    { c:"#EC4899", t:"Library book due in 3 days", d:"To Kill a Mockingbird", x:"2 days ago", type:"Library" },
    { c:"#6366F1", t:"Schedule updated — Tuesday", d:"Math moved to Room B-204", x:"3 days ago", type:"Class" },
  ];
  const visible = tab==="All" ? items : items.filter(i=>i.type===tab);
  return (
    <>
      <DetailHeader eyebrow="Account" title="All notifications" onBack={onBack} action={
        <button className="btn ghost" data-toast="✓ All marked as read">Mark all read</button>
      }/>
      <div className="tabs" style={{marginBottom:16,flexWrap:"wrap"}}>
        {["All","Class","Homework","Grades","Fees","Messages","Library"].map(t=>(
          <button key={t} className={"tab"+(tab===t?" active":"")} onClick={()=>setTab(t)} data-silent="true">{t}</button>
        ))}
      </div>
      <div className="card flush">
        {visible.map((n,i)=>(
          <div key={i} className={"notif-row"+(n.unread?" unread":"")} style={{borderBottom:i<visible.length-1?"1px solid var(--border-soft)":"none"}}>
            <div className="nic" style={{background:n.c+"22",color:n.c}}>
              {n.type==="Class" && <Ic.Cap/>}
              {n.type==="Homework" && <Ic.File/>}
              {n.type==="Fees" && <Ic.Wallet/>}
              {n.type==="Grades" && <Ic.Trophy/>}
              {n.type==="Messages" && <Ic.Chat/>}
              {n.type==="Library" && <Ic.Library/>}
            </div>
            <div className="nbody">
              <div className="nt">{n.t}</div>
              <div className="nd">{n.d}</div>
              <div className="nx">{n.x} · {n.type}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ============ STUDENT DETAIL (admin) ============
function StudentDetail({ params, onBack }){
  const s = params.student || { name:"Amelia Grace", grade:"9-A", id:"123345678", parent:"James Grace", fee:"Paid", attend:"94%", color:"#8B5CF6" };
  return (
    <>
      <DetailHeader eyebrow="Students · Admin" title={s.name} onBack={onBack} action={
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" onClick={()=>window.__nav("edit-student",{student:s})} data-silent="true"><Ic.Edit size={13}/> Edit</button>
          <button className="btn ghost" data-toast="Message sent to parent"><Ic.Mail size={13}/> Contact parent</button>
        </div>
      }/>
      <div className="detail-hero">
        <div className="row" style={{gap:18}}>
          <div className="avatar" style={{width:74,height:74,fontSize:24,background:s.color,border:"3px solid rgba(255,255,255,.25)"}}>{s.name.split(" ").map(p=>p[0]).slice(0,2).join("")}</div>
          <div style={{flex:1}}>
            <div className="tiny" style={{color:"rgba(255,255,255,.85)"}}>Student ID #{s.id}</div>
            <h2>{s.name}</h2>
            <div style={{opacity:.85,fontSize:13}}>Grade {s.grade} · Enrolled August 2024 · Parent: {s.parent}</div>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><div className="v">{s.attend}</div><div className="l">Attendance</div></div>
          <div className="hero-stat"><div className="v">3.8</div><div className="l">CGPA</div></div>
          <div className="hero-stat"><div className="v">12</div><div className="l">Subjects</div></div>
          <div className="hero-stat"><div className="v">{s.fee}</div><div className="l">Fee status</div></div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div className="card">
          <div className="card-h">Contact</div>
          <div className="divider"/>
          <div className="info-grid">
            <div className="info-cell"><div className="l">Email</div><div className="v">amelia.grace@lyceum.edu</div></div>
            <div className="info-cell"><div className="l">Phone</div><div className="v">+1 555 0192</div></div>
            <div className="info-cell"><div className="l">Parent</div><div className="v">{s.parent}</div></div>
            <div className="info-cell"><div className="l">Address</div><div className="v">123 Oak Lane, Karachi</div></div>
          </div>
        </div>
        <div className="card">
          <div className="card-h">Academic snapshot</div>
          <div className="divider"/>
          {[
            { s:"Physics",     g:"A",  pct:92, color:"#6366F1" },
            { s:"Mathematics", g:"A+", pct:97, color:"#10B981" },
            { s:"Chemistry",   g:"B+", pct:78, color:"#F97316" },
            { s:"English",     g:"A",  pct:88, color:"#3B82F6" },
          ].map((r,i)=>(
            <div key={i} style={{padding:"8px 0",borderBottom:i<3?"1px solid var(--border-soft)":"none"}}>
              <div className="spread" style={{fontSize:13}}><span style={{fontWeight:600}}>{r.s}</span><span><b>{r.pct}/100</b> · <span className="pill success" style={{fontSize:10.5}}>{r.g}</span></span></div>
              <div className="progress-bar" style={{marginTop:6,height:6}}><span style={{width:r.pct+"%",background:r.color}}/></div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <div className="card-h">Recent activity</div>
        <div className="divider"/>
        {[
          { c:"#6366F1", t:"Joined Physics live class",       x:"2 min ago" },
          { c:"#10B981", t:"Submitted Chapter 1 Questions",    x:"32 min ago" },
          { c:"#F59E0B", t:"Marked late — Chemistry practical",x:"Yesterday" },
          { c:"#EC4899", t:"Library book returned — To Kill a Mockingbird", x:"3 days ago" },
        ].map((e,i)=>(
          <div key={i} className="row" style={{gap:10,padding:"10px 0",borderBottom:i<3?"1px solid var(--border-soft)":"none"}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:e.c,flexShrink:0}}/>
            <div style={{flex:1,fontSize:13}}>{e.t}</div>
            <div style={{fontSize:11,color:"var(--ink-4)"}}>{e.x}</div>
          </div>
        ))}
      </div>
    </>
  );
}

// ============ ASSIGNMENT GRADING (teacher) ============
function AssignmentGrading({ params, onBack }){
  const title = params.title || "Chapter 4 Quiz — Thermodynamics";
  const [scores, setScores] = useState({});
  const submissions = [
    "Amelia Grace","Rayan Khan","Maria Lopez","Jordan Smith","Tariq Pasha","Sana Iqbal","Noor Hashmi",
  ];
  return (
    <>
      <DetailHeader eyebrow="Grading queue" title={title} onBack={onBack} action={
        <button className="btn" data-toast="✓ Grades published — students notified"><Ic.Send size={14}/> Publish grades</button>
      }/>
      <div className="card" style={{marginBottom:16,padding:16}}>
        <div className="row" style={{gap:14,flexWrap:"wrap"}}>
          <div><div className="tiny">Grade 9-A · Physics</div><div style={{fontWeight:600,marginTop:2}}>Due: 14 Nov · 23 submissions</div></div>
          <div style={{marginLeft:"auto"}} className="row">
            <span className="pill primary">{Object.keys(scores).length} graded</span>
            <span className="pill">{submissions.length - Object.keys(scores).length} pending</span>
          </div>
        </div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {submissions.map((nm,i)=>(
          <div key={i} className="card" style={{padding:16}}>
            <div className="spread" style={{gap:12,flexWrap:"wrap"}}>
              <div className="row" style={{gap:10}}>
                <div className="avatar" style={{background:["#6366F1","#10B981","#F97316","#EC4899","#0EA5A4","#A855F7","#F59E0B"][i%7]}}>{nm.split(" ").map(p=>p[0]).slice(0,2).join("")}</div>
                <div>
                  <div style={{fontWeight:600,fontSize:13.5}}>{nm}</div>
                  <div className="muted" style={{fontSize:12}}>Submitted Nov 13 · 2 files attached</div>
                </div>
              </div>
              <div className="row" style={{gap:8}}>
                <button className="btn ghost sm" data-toast="Opening submission preview…"><Ic.File size={12}/> View</button>
                <input className="input" type="number" max="100" min="0" placeholder="0–100"
                  style={{width:90,padding:"8px 12px",fontSize:13}}
                  value={scores[nm]||""}
                  onChange={e=>setScores({...scores, [nm]:e.target.value})}/>
                <span style={{fontSize:12,color:"var(--ink-3)",fontWeight:600}}>/100</span>
                <button className="btn sm" data-toast={`✓ Score saved for ${nm}`}>Save</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ============ RESOURCE VIEWER ============
function ResourceView({ params, onBack }){
  return (
    <>
      <DetailHeader eyebrow="Resource library" title={params.title || "Thermodynamics Notes"} onBack={onBack} action={
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" data-toast="✓ Saved to your library"><Ic.Star size={13}/> Save</button>
          <button className="btn" data-toast="✓ Download started"><Ic.Download size={13}/> Download</button>
        </div>
      }/>
      <div className="card">
        <div className="row" style={{gap:14}}>
          <div style={{width:52,height:52,borderRadius:12,background:"#EF4444",color:"white",display:"grid",placeItems:"center",fontWeight:800}}>PDF</div>
          <div style={{flex:1}}>
            <div style={{fontWeight:700,fontSize:15}}>{params.title || "Thermodynamics Notes"}</div>
            <div className="muted" style={{fontSize:12.5}}>Chapter 4 · Physics · 2.3 MB · 18 pages</div>
          </div>
          <div className="row" style={{gap:6,color:"var(--ink-3)"}}>
            <Ic.User size={13}/> Dr. David Chen
          </div>
        </div>
        <div className="divider"/>
        <div style={{
          background:"var(--surface-2)",borderRadius:12,padding:36,textAlign:"center",
          backgroundImage:"repeating-linear-gradient(135deg, transparent 0 18px, rgba(15,20,48,.025) 18px 19px)",
          minHeight:380,display:"grid",placeItems:"center",
        }}>
          <div>
            <div style={{width:60,height:60,borderRadius:14,background:"white",color:"var(--ink-3)",display:"grid",placeItems:"center",margin:"0 auto"}}><Ic.File size={26}/></div>
            <div style={{marginTop:14,fontFamily:"ui-monospace, Menlo, monospace",fontSize:11.5,color:"var(--ink-3)"}}>PDF preview · {params.title || "Thermodynamics Notes"}.pdf</div>
            <div className="muted" style={{fontSize:12,marginTop:4}}>Click download to read offline</div>
          </div>
        </div>
      </div>
    </>
  );
}

// ============ EVENT DETAIL (schedule) ============
function EventDetail({ params, onBack }){
  return (
    <>
      <DetailHeader eyebrow="Schedule" title={params.title || "Advanced Physics — Thermodynamics"} onBack={onBack} action={
        <button className="btn" data-toast="✓ Added to calendar"><Ic.Cal size={14}/> Add to calendar</button>
      }/>
      <div className="detail-hero">
        <div className="tiny" style={{color:"rgba(255,255,255,.85)"}}>Live class · Wednesday, Nov 13</div>
        <h2>{params.title || "Advanced Physics — Thermodynamics"}</h2>
        <div style={{opacity:.85,fontSize:13.5,marginTop:4}}>09:15 AM – 10:45 AM · 90 minutes · Room A-205</div>
        <div className="hero-stats">
          <div className="hero-stat"><div className="v">28</div><div className="l">Enrolled</div></div>
          <div className="hero-stat"><div className="v">Ch 4</div><div className="l">Chapter</div></div>
          <div className="hero-stat"><div className="v">90m</div><div className="l">Duration</div></div>
        </div>
        <button className="btn" style={{marginTop:18,background:"white",color:"var(--primary)"}} data-nav="video-class"><Ic.Video size={14}/> Join live class</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div className="card">
          <div className="card-h">Agenda</div>
          <div className="divider"/>
          {["Recap — Heat transfer basics","Second law of thermodynamics","Worked examples","Lab demo — Carnot engine","Q&A and homework brief"].map((it,i)=>(
            <div key={i} className="row" style={{gap:10,padding:"8px 0",borderBottom:i<4?"1px solid var(--border-soft)":"none"}}>
              <span style={{width:22,height:22,borderRadius:"50%",background:"var(--primary-soft)",color:"var(--primary-ink)",display:"grid",placeItems:"center",fontWeight:700,fontSize:11}}>{i+1}</span>
              <span style={{fontSize:13}}>{it}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-h">Materials</div>
          <div className="divider"/>
          {[
            { type:"PDF",color:"#EF4444",t:"Slides — Ch 4"},
            { type:"DOC",color:"#3B82F6",t:"Reading list"},
            { type:"VID",color:"#6366F1",t:"Recap video — 12 min"},
          ].map((r,i)=>(
            <div key={i} className="row" style={{gap:10,padding:"8px 0",borderBottom:i<2?"1px solid var(--border-soft)":"none",cursor:"pointer"}} onClick={()=>window.__nav("resource",{title:r.t})}>
              <div style={{width:30,height:30,borderRadius:8,background:r.color,color:"white",display:"grid",placeItems:"center",fontWeight:800,fontSize:10}}>{r.type}</div>
              <span style={{flex:1,fontSize:13,fontWeight:600}}>{r.t}</span>
              <Ic.ChevR size={14} stroke={2}/>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ============ SIGN UP & FORGOT PASSWORD (auth flow) ============
function SignUp({ onBack, onDone }){
  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="row" style={{gap:10,position:"relative",zIndex:1}}>
          <div className="brand-mark" style={{background:"rgba(255,255,255,.18)",boxShadow:"none"}}><Ic.Cap size={20}/></div>
          <div>
            <div style={{fontWeight:700,fontSize:16}}>Lyceum</div>
            <div style={{fontSize:10.5,letterSpacing:".14em",textTransform:"uppercase",opacity:.8,fontWeight:600}}>Student Portal</div>
          </div>
        </div>
        <div style={{position:"relative",zIndex:1}}>
          <h1>Hello,<br/><em>there.</em></h1>
          <p style={{marginTop:18}}>Join thousands of students learning efficiently with the Lyceum digital campus.</p>
        </div>
        <div style={{opacity:.7,fontSize:12}}>© 2025 Lyceum School District</div>
      </div>
      <div className="auth-card-wrap">
        <div className="auth-card">
          <span className="label">Get started</span>
          <h2>Create your account</h2>
          <div className="lead">We're excited to have you. Fill in the details below.</div>
          <div className="input-wrap"><Ic.User/><input className="input" placeholder="Full name"/></div>
          <div className="input-wrap"><Ic.Mail/><input className="input" placeholder="Email address"/></div>
          <div className="input-wrap"><Ic.Lock/><input className="input" type="password" placeholder="Password"/></div>
          <div className="input-wrap"><Ic.Lock/><input className="input" type="password" placeholder="Confirm password"/></div>
          <button className="btn lg" style={{width:"100%",marginTop:6}} onClick={onDone} data-silent="true">Create account</button>
          <div className="or">or sign up with</div>
          <div className="social-row">
            <button className="social-btn" data-toast="Google sign-up coming soon">G</button>
            <button className="social-btn" data-toast="Apple sign-up coming soon">A</button>
            <button className="social-btn" data-toast="Microsoft sign-up coming soon">M</button>
          </div>
          <div style={{textAlign:"center",marginTop:22,fontSize:12.5,color:"var(--ink-3)"}}>
            Already have an account? <button className="link" style={{color:"var(--primary)",fontWeight:600}} onClick={onBack} data-silent="true">Sign in</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ForgotPassword({ onBack }){
  const [sent, setSent] = useState(false);
  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="row" style={{gap:10,position:"relative",zIndex:1}}>
          <div className="brand-mark" style={{background:"rgba(255,255,255,.18)",boxShadow:"none"}}><Ic.Cap size={20}/></div>
          <div style={{fontWeight:700,fontSize:16}}>Lyceum</div>
        </div>
        <div style={{position:"relative",zIndex:1}}>
          <h1>Forgot it?<br/><em>No problem.</em></h1>
          <p style={{marginTop:18}}>We'll send a reset link to your email so you can get back to learning.</p>
        </div>
        <div style={{opacity:.7,fontSize:12}}>© 2025 Lyceum School District</div>
      </div>
      <div className="auth-card-wrap">
        <div className="auth-card">
          <span className="label">Recover access</span>
          <h2>Reset your password</h2>
          <div className="lead">Enter the email on your account — we'll send a reset link.</div>
          {sent && (
            <div className="card" style={{background:"var(--success-soft)",border:"none",padding:12,marginBottom:14}}>
              <div className="row" style={{gap:8,color:"#15803D",fontSize:12.5,fontWeight:600}}>
                <Ic.Check size={14} stroke={2.5}/> Password reset email sent. Check your inbox.
              </div>
            </div>
          )}
          <div className="input-wrap"><Ic.Mail/><input className="input" defaultValue="amelia.grace@lyceum.edu"/></div>
          <button className="btn lg" style={{width:"100%",marginTop:14}} onClick={()=>setSent(true)} data-silent="true">Send reset link</button>
          <div style={{textAlign:"center",marginTop:22,fontSize:12.5,color:"var(--ink-3)"}}>
            <button className="link" style={{color:"var(--primary)",fontWeight:600}} onClick={onBack} data-silent="true">← Back to sign in</button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  CourseDetail, HomeworkDetail, SubmissionSuccess, TransactionStatus,
  EditProfile, ChangePassword, Settings, NotificationsAll,
  StudentDetail, AssignmentGrading, ResourceView, EventDetail,
  SignUp, ForgotPassword, DetailHeader,
});
