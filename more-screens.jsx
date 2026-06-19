// Additional missing-flow screens — teacher assignments, submissions, add task, upload resource
// (useState declared in screens.jsx — shared scope)

// ============ TEACHER · ALL ASSIGNMENTS ============
const TEACHER_ASSIGNMENTS = [
  { id:"a1", title:"Ch 4 Quiz — Thermodynamics", course:"Physics 9-A", type:"Quiz",     due:"Nov 14, Fri", submitted:23, total:28, color:"#F59E0B" },
  { id:"a2", title:"Lab Report — Heat Transfer", course:"Physics 9-A", type:"Lab",      due:"Nov 17, Mon", submitted:14, total:28, color:"#6366F1" },
  { id:"a3", title:"Chapter 5 — Work & Energy",   course:"Physics 9-A", type:"Homework", due:"Nov 17, Mon", submitted:8,  total:28, color:"#10B981" },
  { id:"a4", title:"Mid-term Mock Test",          course:"Physics 9-B", type:"Exam",     due:"Nov 22, Fri", submitted:0,  total:26, color:"#EC4899", upcoming:true },
  { id:"a5", title:"Practice — Numerical Set 3",  course:"Physics 10-A",type:"Homework", due:"Nov 19, Wed", submitted:18, total:24, color:"#0EA5A4" },
  { id:"a6", title:"Reading — Carnot Cycle",      course:"Physics 9-A", type:"Reading",  due:"Nov 12, Tue", submitted:28, total:28, color:"#A855F7", done:true },
];

function TeacherAssignments(){
  const [tab,setTab] = useState("Active");
  const filtered = TEACHER_ASSIGNMENTS.filter(a=>{
    if(tab==="Active")   return !a.done && !a.upcoming;
    if(tab==="Upcoming") return a.upcoming;
    if(tab==="Past")     return a.done;
    return true;
  });
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Assignments &amp; <em>Homework</em></div>
          <div className="page-sub">Manage everything you've posted across your classes</div>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" data-toast="Filter applied"><Ic.Filter size={14}/> Filter</button>
          <button className="btn" onClick={()=>window.__nav("create-assignment")} data-silent="true"><Ic.Plus size={14}/> New assignment</button>
        </div>
      </div>

      <div className="row" style={{gap:14,marginBottom:18,flexWrap:"wrap"}}>
        <Mini v="6"  l="Active"    c="var(--primary)"/>
        <Mini v="45" l="Total submissions to grade" c="#F59E0B"/>
        <Mini v="84" l="Average score this term"     c="#10B981" suffix="%"/>
        <Mini v="3"  l="Overdue"   c="var(--danger)"/>
      </div>

      <div className="tabs" style={{marginBottom:16}}>
        {["Active","Upcoming","Past","All"].map(t=>(
          <button key={t} className={"tab"+(tab===t?" active":"")} onClick={()=>setTab(t)} data-silent="true">{t}</button>
        ))}
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {filtered.map(a=>{
          const pct = Math.round(a.submitted/a.total*100);
          return (
            <div key={a.id} className="card" style={{padding:18,borderLeft:`3px solid ${a.color}`,cursor:"pointer"}}
              onClick={()=>window.__nav("submissions",{assignment:a})}>
              <div className="spread" style={{gap:14,flexWrap:"wrap"}}>
                <div style={{flex:"1 1 280px",minWidth:0}}>
                  <div className="row" style={{gap:8}}>
                    <span className="pill" style={{background:a.color+"22",color:a.color,fontWeight:700,fontSize:10.5}}>{a.type.toUpperCase()}</span>
                    {a.done && <span className="pill success" style={{fontSize:10.5}}><Ic.Check size={10}/> Complete</span>}
                    {a.upcoming && <span className="pill" style={{fontSize:10.5}}>Scheduled</span>}
                  </div>
                  <div style={{fontWeight:700,fontSize:15,marginTop:8}}>{a.title}</div>
                  <div className="muted" style={{fontSize:12.5,marginTop:3}}>{a.course} · Due {a.due}</div>
                </div>
                <div style={{minWidth:160,flex:"0 0 auto"}}>
                  <div className="spread" style={{fontSize:11.5,marginBottom:6}}>
                    <span className="muted">Submissions</span>
                    <span style={{fontWeight:600}}>{a.submitted}/{a.total} · {pct}%</span>
                  </div>
                  <div className="progress-bar" style={{height:6}}><span style={{width:pct+"%",background:a.color}}/></div>
                </div>
                <div className="row" style={{gap:6,flexShrink:0}} onClick={(e)=>e.stopPropagation()}>
                  <button className="btn ghost sm" data-toast="Editing assignment…"><Ic.Edit size={12}/></button>
                  <button className="btn sm" onClick={()=>window.__nav("grading",{title:a.title})} data-silent="true">Grade →</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
function Mini({ v, l, c, suffix }){
  return (
    <div className="card" style={{padding:14,display:"flex",alignItems:"center",gap:10,flex:"1 1 180px",minWidth:160}}>
      <div style={{width:36,height:36,borderRadius:9,background:c+"22",color:c,display:"grid",placeItems:"center",fontWeight:700,fontSize:14}}>{v}{suffix||""}</div>
      <div className="muted" style={{fontSize:12,fontWeight:500}}>{l}</div>
    </div>
  );
}

// ============ SUBMISSIONS LIST (per assignment) ============
function Submissions({ params, onBack }){
  const a = params.assignment || TEACHER_ASSIGNMENTS[0];
  const submissions = [
    { name:"Amelia Grace",   roll:"AG-001", color:"#8B5CF6", status:"submitted", time:"Nov 13 · 10:47 AM",  late:false },
    { name:"Rayan Khan",     roll:"AG-002", color:"#10B981", status:"submitted", time:"Nov 13 · 02:18 PM",  late:false },
    { name:"Maria Lopez",    roll:"AG-003", color:"#F97316", status:"submitted", time:"Nov 14 · 09:02 AM",  late:true },
    { name:"Jordan Smith",   roll:"AG-004", color:"#EC4899", status:"submitted", time:"Nov 13 · 11:30 PM",  late:false },
    { name:"Tariq Pasha",    roll:"AG-005", color:"#0EA5A4", status:"pending",   time:"Not submitted yet",  late:false },
    { name:"Sana Iqbal",     roll:"AG-006", color:"#F59E0B", status:"submitted", time:"Nov 12 · 11:55 PM",  late:false },
    { name:"Noor Hashmi",    roll:"AG-007", color:"#A855F7", status:"missing",   time:"Deadline passed",    late:false },
    { name:"Hassan Ali",     roll:"AG-008", color:"#3B82F6", status:"submitted", time:"Nov 13 · 04:21 PM",  late:false },
  ];
  return (
    <>
      <window.DetailHeader eyebrow={a.course+" · "+a.type} title={a.title} onBack={onBack} action={
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" data-toast="Reminder sent to 3 students"><Ic.Bell size={13}/> Remind missing</button>
          <button className="btn" onClick={()=>window.__nav("grading",{title:a.title})} data-silent="true"><Ic.Edit size={14}/> Grade submissions</button>
        </div>
      }/>
      <div className="row" style={{gap:14,marginBottom:18,flexWrap:"wrap"}}>
        <Mini v={submissions.filter(s=>s.status==="submitted").length} l="Submitted" c="var(--success)"/>
        <Mini v={submissions.filter(s=>s.status==="pending").length} l="Pending" c="var(--warn)"/>
        <Mini v={submissions.filter(s=>s.status==="missing").length} l="Missing" c="var(--danger)"/>
        <Mini v={submissions.filter(s=>s.late).length} l="Late" c="var(--primary)"/>
      </div>

      <div className="card flush">
        <div className="t-head">
          <h3>All students · {submissions.length}</h3>
          <div className="row" style={{gap:6}}>
            {["All","Submitted","Pending","Missing"].map((t,i)=>(
              <button key={t} className={"tab"+(i===0?" active":"")} data-silent="true">{t}</button>
            ))}
          </div>
        </div>
        <div>
          {submissions.map((s,i)=>(
            <div key={i} className="spread" style={{padding:"14px 20px",borderBottom:i<submissions.length-1?"1px solid var(--border-soft)":"none"}}>
              <div className="row" style={{gap:12,minWidth:0,flex:1}}>
                <div className="avatar" style={{background:s.color}}>{s.name.split(" ").map(p=>p[0]).slice(0,2).join("")}</div>
                <div style={{minWidth:0}}>
                  <div style={{fontWeight:600,fontSize:13.5}}>{s.name}</div>
                  <div className="muted" style={{fontSize:11.5}}>{s.roll} · {s.time}</div>
                </div>
              </div>
              <div className="row" style={{gap:8,flexShrink:0,flexWrap:"wrap"}}>
                {s.status==="submitted" && (
                  <span className={"pill "+(s.late?"warn":"success")}>
                    {s.late ? <><Ic.Clock size={11}/> Late submission</> : <><Ic.Check size={11}/> On time</>}
                  </span>
                )}
                {s.status==="pending" && <span className="pill">Pending</span>}
                {s.status==="missing" && <span className="pill danger"><Ic.X size={11}/> Missing</span>}
                {s.status==="submitted" ? (
                  <>
                    <button className="btn ghost sm" data-toast={"Viewing "+s.name+"'s submission"}><Ic.File size={11}/> View</button>
                    <button className="btn sm" onClick={()=>window.__nav("grading",{title:a.title})} data-silent="true">Grade</button>
                  </>
                ) : (
                  <button className="btn ghost sm" data-toast={"Reminder sent to "+s.name}><Ic.Bell size={11}/> Remind</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ============ ADD PERSONAL TASK (student) ============
function AddPersonalTask({ onBack }){
  const [f,setF] = useState({ title:"", subject:"Physics", date:"2025-11-18", priority:"Medium", notes:"" });
  const set = (k,v)=>setF(o=>({...o,[k]:v}));
  return (
    <>
      <window.DetailHeader eyebrow="Homework diary" title="Add personal task" onBack={onBack} action={
        <button className="btn" data-toast="✓ Personal task added to your diary" data-nav="back">Add to diary</button>
      }/>
      <div style={{maxWidth:680}}>
        <div className="card" style={{background:"var(--primary-soft)",border:"none",marginBottom:14}}>
          <div className="row" style={{gap:10}}>
            <Ic.Star size={16} stroke={2}/>
            <div style={{fontSize:12.5,color:"var(--primary-ink)"}}>
              <strong>Personal tasks</strong> are private reminders only you can see. They won't be sent to your teacher.
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h">Task details</div>
          <div className="divider"/>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div>
              <div className="tiny" style={{marginBottom:6}}>What do you need to do?</div>
              <input className="input" placeholder="e.g. Revise Ch 3 numericals before Friday"
                value={f.title} onChange={e=>set("title",e.target.value)}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Subject</div>
                <select className="input" value={f.subject} onChange={e=>set("subject",e.target.value)}>
                  <option>Physics</option><option>Mathematics</option><option>Chemistry</option>
                  <option>English</option><option>Biology</option><option>Other</option>
                </select>
              </div>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Due date</div>
                <input type="date" className="input" value={f.date} onChange={e=>set("date",e.target.value)}/>
              </div>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Priority</div>
              <div className="row" style={{gap:6}}>
                {[
                  { k:"Low",    c:"#10B981" },
                  { k:"Medium", c:"#F59E0B" },
                  { k:"High",   c:"#DC2626" },
                ].map(p=>(
                  <button key={p.k}
                    className={"tab"+(f.priority===p.k?" active":"")}
                    onClick={()=>set("priority",p.k)} data-silent="true"
                    style={{flex:1,borderColor:f.priority===p.k?p.c:undefined}}>
                    <span style={{width:8,height:8,background:p.c,borderRadius:"50%",display:"inline-block",marginRight:6}}/>
                    {p.k}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Notes (optional)</div>
              <textarea className="input" rows={3} placeholder="Anything to remember when you start…"
                value={f.notes} onChange={e=>set("notes",e.target.value)}/>
            </div>
            <window.ToggleRow l="Remind me" d="Notify 1 day before due" on={true}/>
            <window.ToggleRow l="Recurring" d="Repeat this every week"/>
          </div>
        </div>
      </div>
    </>
  );
}

// ============ UPLOAD RESOURCE (teacher/admin) ============
function UploadResource({ onBack }){
  const [f,setF] = useState({ title:"", course:"Physics", type:"PDF", tags:"", visibility:"All students", desc:"" });
  const set = (k,v)=>setF(o=>({...o,[k]:v}));
  return (
    <>
      <window.DetailHeader eyebrow="Resource library" title="Upload new resource" onBack={onBack} action={
        <button className="btn" data-toast="✓ Resource published to library" data-nav="back"><Ic.Upload size={14}/> Publish</button>
      }/>
      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:18}}>
        <div className="card">
          <div className="card-h">File upload</div>
          <div className="divider"/>
          <div className="upload-big" data-toast="File picker opened" style={{padding:48}}>
            <div className="ic"><Ic.Upload/></div>
            <div style={{fontWeight:700,fontSize:14}}>Drag & drop files here</div>
            <div style={{fontSize:12.5,color:"var(--ink-3)",marginTop:6}}>PDF · DOCX · MP4 · JPG · max 50 MB per file</div>
            <div style={{fontSize:11.5,color:"var(--primary)",fontWeight:600,marginTop:10}}>or click to browse files</div>
          </div>
          <div className="divider"/>
          <div className="card-h" style={{fontSize:13}}>Resource details</div>
          <div style={{marginTop:12,display:"flex",flexDirection:"column",gap:10}}>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Title</div>
              <input className="input" placeholder="e.g. Chapter 4 — Thermodynamics Notes"
                value={f.title} onChange={e=>set("title",e.target.value)}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Course / Subject</div>
                <select className="input" value={f.course} onChange={e=>set("course",e.target.value)}>
                  <option>Physics</option><option>Mathematics</option><option>Chemistry</option><option>English</option><option>General</option>
                </select>
              </div>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Resource type</div>
                <div className="row" style={{gap:6,flexWrap:"wrap"}}>
                  {["PDF","Slides","Video","Past Paper","Link","Other"].map(t=>(
                    <button key={t} className={"tab"+(f.type===t?" active":"")} onClick={()=>set("type",t)} data-silent="true">{t}</button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Tags (comma separated)</div>
              <input className="input" placeholder="thermodynamics, chapter-4, ncert"
                value={f.tags} onChange={e=>set("tags",e.target.value)}/>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Description</div>
              <textarea className="input" rows={4} placeholder="Summary of what's in this resource…"
                value={f.desc} onChange={e=>set("desc",e.target.value)}/>
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-h">Visibility</div>
            <div className="card-sub">Choose who can see this resource</div>
            <div className="divider"/>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {["All students","Grade 9 only","Grade 10 only","My classes only","Teachers only"].map(v=>(
                <div key={v} className={"pay-method"+(f.visibility===v?" active":"")} onClick={()=>set("visibility",v)} style={{padding:"10px 12px"}}>
                  <Ic.Users size={14}/>
                  <span style={{fontSize:13,fontWeight:600}}>{v}</span>
                  <div className="radio" style={{marginLeft:"auto"}}></div>
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{marginTop:14}}>
            <div className="card-h">Options</div>
            <div className="divider"/>
            <window.ToggleRow l="Allow downloads" d="Students can save the file offline" on={true}/>
            <window.ToggleRow l="Show in syllabus" d="Pin to chapter overview"/>
            <window.ToggleRow l="Notify students" d="Send push when published" on={true}/>
          </div>
        </div>
      </div>
    </>
  );
}

// ============ NEW MESSAGE (compose) ============
function NewMessage({ onBack }){
  return (
    <>
      <window.DetailHeader eyebrow="Messages" title="New conversation" onBack={onBack} action={
        <button className="btn" data-toast="✓ Message sent" data-nav="back"><Ic.Send size={13}/> Send</button>
      }/>
      <div style={{maxWidth:680}}>
        <div className="card">
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div>
              <div className="tiny" style={{marginBottom:6}}>To</div>
              <input className="input" placeholder="Search teacher or classmate name…"/>
              <div className="row" style={{gap:6,marginTop:8,flexWrap:"wrap"}}>
                {["Dr. David Chen","Ms. Sara Ahmed","Class 9-A Group"].map(s=>(
                  <span key={s} className="pill primary" style={{cursor:"pointer"}} data-toast={"Added "+s}>{s} +</span>
                ))}
              </div>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Subject (optional)</div>
              <input className="input" placeholder="e.g. Question about Chapter 5"/>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Message</div>
              <textarea className="input" rows={8} placeholder="Type your message…"/>
            </div>
            <div className="row" style={{gap:8}}>
              <button className="btn ghost sm" data-toast="Attach file dialog opened"><Ic.Upload size={12}/> Attach file</button>
              <button className="btn ghost sm" data-toast="Saved as draft" style={{marginLeft:"auto"}}>Save draft</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, {
  TeacherAssignments, Submissions, AddPersonalTask, UploadResource, NewMessage,
});
