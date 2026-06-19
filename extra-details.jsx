// Additional detail / form screens
// (useState declared in screens.jsx — shared scope)

// ============ CREATE ASSIGNMENT (teacher) ============
function CreateAssignment({ onBack }){
  const [form,setForm] = useState({ title:"", course:"Physics", type:"Homework", section:"9-A", date:"2025-11-20", time:"23:59", desc:"" });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  return (
    <>
      <window.DetailHeader eyebrow="Teacher · Assignments" title="Create new assignment" onBack={onBack} action={
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" data-toast="Saved as draft">Save draft</button>
          <button className="btn" data-toast="✓ Assignment published — 28 students notified" data-nav="back">Publish</button>
        </div>
      }/>
      <div style={{display:"grid",gridTemplateColumns:"1.5fr 1fr",gap:18}}>
        <div className="card">
          <div className="card-h">Assignment details</div>
          <div className="divider"/>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Title</div>
              <input className="input" placeholder="e.g. Chapter 5 — Work & Energy"
                value={form.title} onChange={e=>set("title",e.target.value)}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Course</div>
                <select className="input" value={form.course} onChange={e=>set("course",e.target.value)}>
                  <option>Physics</option><option>Mathematics</option><option>Chemistry</option><option>English</option>
                </select>
              </div>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Type</div>
                <div className="row" style={{gap:6,flexWrap:"wrap"}}>
                  {["Homework","Quiz","Lab","Final Exam"].map(t=>(
                    <button key={t} className={"tab"+(form.type===t?" active":"")} onClick={()=>set("type",t)} data-silent="true">{t}</button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Section</div>
                <select className="input" value={form.section} onChange={e=>set("section",e.target.value)}>
                  <option>9-A</option><option>9-B</option><option>10-A</option><option>10-B</option>
                </select>
              </div>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Due date</div>
                <input type="date" className="input" value={form.date} onChange={e=>set("date",e.target.value)}/>
              </div>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Due time</div>
                <input type="time" className="input" value={form.time} onChange={e=>set("time",e.target.value)}/>
              </div>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Instructions</div>
              <textarea className="input" rows={6} placeholder="What should students do? Include reading, references, submission format…"
                value={form.desc} onChange={e=>set("desc",e.target.value)}/>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Attachments</div>
              <div className="upload-big" data-toast="File picker opened"><div className="ic"><Ic.Upload/></div>
                <div style={{fontWeight:600,fontSize:13}}>Attach resource files</div>
                <div style={{fontSize:12,color:"var(--ink-3)",marginTop:4}}>PDF, DOCX, slides — max 25 MB</div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="card">
            <div className="card-h">Preview</div>
            <div className="divider"/>
            <span className="pill primary" style={{fontSize:10.5}}>{form.type.toUpperCase()}</span>
            <div style={{fontWeight:700,fontSize:15,marginTop:8}}>{form.title || "Untitled assignment"}</div>
            <div className="muted" style={{fontSize:12.5,marginTop:3}}>{form.course} · Section {form.section}</div>
            <div className="muted" style={{fontSize:12.5,marginTop:2}}><Ic.Cal size={11}/> Due {form.date} · {form.time}</div>
            <div className="divider"/>
            <div style={{fontSize:13,color:"var(--ink-2)",lineHeight:1.6,whiteSpace:"pre-wrap"}}>{form.desc || "Instructions will appear here…"}</div>
          </div>
          <div className="card" style={{marginTop:14}}>
            <div className="card-h">Options</div>
            <div className="divider"/>
            {[
              { l:"Allow late submissions", d:"Up to 24h after deadline" },
              { l:"Notify parents",          d:"Email guardians when published", on:true },
              { l:"Require file upload",     d:"Block text-only responses", on:true },
              { l:"Plagiarism scan",         d:"Run originality check on submit" },
            ].map((r,i)=>(
              <ToggleRow key={i} {...r}/>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
function ToggleRow({ l, d, on:initOn }){
  const [on,setOn] = useState(!!initOn);
  return (
    <div className="spread" style={{padding:"10px 0"}}>
      <div><div style={{fontWeight:600,fontSize:13}}>{l}</div><div className="muted" style={{fontSize:12}}>{d}</div></div>
      <div className={"toggle"+(on?" on":"")} onClick={()=>setOn(!on)}></div>
    </div>
  );
}

// ============ PAY NOW (focused checkout) ============
function PayNow({ params, onBack }){
  const amount = params.amount || 45000;
  const [method,setMethod] = useState("card");
  const [step,setStep] = useState("method"); // method | confirm
  return (
    <>
      <window.DetailHeader eyebrow="Fee payment" title={step==="method"?"Pay outstanding fees":"Confirm payment"} onBack={()=>step==="confirm"?setStep("method"):onBack()}/>
      <div style={{maxWidth:680}}>
        <div className="fee-summary" style={{marginBottom:18}}>
          <div className="label">Amount due</div>
          <div className="amount">PKR {amount.toLocaleString()}</div>
          <div className="due">Invoice #INV-2025-0092 · Due Nov 30, 2025</div>
        </div>

        {step==="method" && (
          <div className="card">
            <div className="card-h">Choose a payment method</div>
            <div className="card-sub">All transactions are SSL-encrypted and PCI-compliant</div>
            <div className="divider"/>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {[
                { k:"card", ic:<Ic.Card/>, c:"var(--primary)", t:"Credit / Debit Card", d:"Visa, Mastercard, Amex — instant" },
                { k:"jc",   ic:<Ic.Bolt/>, c:"#15803D",        t:"JazzCash / Easypaisa", d:"Mobile wallet — instant" },
                { k:"bank", ic:<Ic.Bank/>, c:"#B45309",        t:"Bank transfer",        d:"Direct transfer — 1–2 business days" },
                { k:"cash", ic:<Ic.Money/>,c:"var(--pink)",     t:"Pay at school office",  d:"Cash, cheque or bank draft" },
              ].map(m=>(
                <div key={m.k} className={"pay-method"+(method===m.k?" active":"")} onClick={()=>setMethod(m.k)}>
                  <div className="pm-ic" style={{background:m.c+"22",color:m.c}}>{m.ic}</div>
                  <div><div className="pm-name">{m.t}</div><div className="pm-desc">{m.d}</div></div>
                  <div className="radio"></div>
                </div>
              ))}
            </div>
            <button className="btn lg" style={{width:"100%",marginTop:18}} onClick={()=>setStep("confirm")} data-silent="true">Continue →</button>
          </div>
        )}

        {step==="confirm" && (
          <div className="card">
            <div className="card-h">{method==="card"?"Card details":method==="jc"?"Mobile wallet":method==="bank"?"Bank details":"Office payment"}</div>
            <div className="divider"/>
            {method==="card" && (
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                <input className="input" placeholder="Card number — 4242 4242 4242 4242"/>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  <input className="input" placeholder="MM / YY"/>
                  <input className="input" placeholder="CVC"/>
                </div>
                <input className="input" placeholder="Cardholder name" defaultValue="Amelia Grace"/>
              </div>
            )}
            {method==="jc" && (
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                <input className="input" placeholder="Mobile number — 0300 1234567"/>
                <input className="input" placeholder="CNIC last 6 digits"/>
              </div>
            )}
            {method==="bank" && (
              <div style={{fontSize:13.5,color:"var(--ink-2)",lineHeight:1.7}}>
                Transfer to: <b>Dubai Islamic Bank — British Lyceum</b><br/>
                Account: <b>0094623006</b><br/>
                IBAN: <b>PK75DUIB0000000094623006</b><br/>
                Reference: <b>Student ID 123345678</b>
                <div className="upload-big" data-toast="Upload your receipt" style={{marginTop:12}}>
                  <div className="ic"><Ic.Upload/></div>
                  <div style={{fontWeight:600,fontSize:13}}>Upload payment proof</div>
                </div>
              </div>
            )}
            {method==="cash" && (
              <div className="muted" style={{fontSize:13.5,lineHeight:1.7}}>
                Visit the finance desk at the main office between 8:00 AM and 4:00 PM, Monday to Friday. Bring your student ID and have exact amount or a payable cheque ready.
              </div>
            )}
            <div className="divider"/>
            <div className="spread" style={{fontSize:14}}>
              <span className="muted">Total to pay</span>
              <span style={{fontWeight:700,fontSize:20}}>PKR {amount.toLocaleString()}</span>
            </div>
            <button className="btn lg" style={{width:"100%",marginTop:14}} onClick={()=>window.__nav("transaction-status")} data-silent="true">
              <Ic.Lock size={13}/> Pay PKR {amount.toLocaleString()}
            </button>
            <div className="row" style={{gap:6,marginTop:10,justifyContent:"center",fontSize:11.5,color:"var(--ink-3)"}}>
              <Ic.Lock size={12}/> 256-bit SSL · Your data is encrypted
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// ============ VIEW FULL SCHEDULE ============
function FullSchedule({ onBack }){
  const days = ["Su","Mo","Tu","We","Th","Fr","Sa"];
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const [month,setMonth] = useState(10); // Nov
  const grid = [];
  for(let i=0;i<5;i++) grid.push({d:27+i,dim:true});
  for(let i=1;i<=30;i++) grid.push({d:i});
  return (
    <>
      <window.DetailHeader eyebrow="Schedule" title="Full month view" onBack={onBack} action={
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" data-toast="Switching to week view">Week view</button>
          <button className="btn" onClick={()=>window.__nav("add-event")} data-silent="true"><Ic.Plus size={14}/> Add event</button>
        </div>
      }/>
      <div className="cal-wrap" style={{marginBottom:18}}>
        <div className="cal-head">
          <div className="row" style={{gap:6}}>
            <button className="btn ghost sm" style={{padding:7,minWidth:32}} onClick={()=>setMonth(m=>Math.max(0,m-1))} data-silent="true"><Ic.ChevL size={14}/></button>
            <button className="btn ghost sm" style={{padding:7,minWidth:32}} onClick={()=>setMonth(m=>Math.min(11,m+1))} data-silent="true"><Ic.ChevR size={14}/></button>
          </div>
          <h3>{months[month]} 2025</h3>
          <div className="row" style={{gap:6}}>
            <button className="btn outline sm" data-toast="Jumping to today">Today</button>
            <button className="btn ghost sm" data-toast="Filtering events"><Ic.Filter size={13}/></button>
          </div>
        </div>
        <div className="cal-grid">
          {days.map(d=><div key={d} className="dow">{d}</div>)}
          {grid.map((c,i)=>{
            const isToday = !c.dim && c.d===13;
            const hasEvent = !c.dim && [5,8,13,17,20,25,28].includes(c.d);
            return (
              <div key={i} className={"cal-day"+(c.dim?" dim":"")+(isToday?" today":"")+(hasEvent?" has-event":"")}
                onClick={()=>hasEvent && window.__nav("event",{title:`Events for Nov ${c.d}`})}
                style={{cursor:hasEvent?"pointer":"default"}}>
                {c.d}
              </div>
            );
          })}
        </div>
      </div>

      <div className="section-h"><h2>This week's events</h2><span className="muted" style={{fontSize:12}}>11 events</span></div>
      <div className="timeline">
        {[
          { time:"Mon 9:00", dur:"60m", title:"Mathematics — Algebra II", sub:"Ms. Sara Ahmed · Room B-102", color:"#10B981" },
          { time:"Tue 11:00", dur:"90m", title:"Advanced Physics", sub:"Dr. David Chen · Room A-205", color:"#6366F1" },
          { time:"Wed 9:15", dur:"90m", title:"Physics — Live class", sub:"Dr. David Chen · Thermodynamics", color:"#6366F1", live:true },
          { time:"Thu 14:00", dur:"120m", title:"Chemistry Practical", sub:"Mr. Ali Khan · Lab 4", color:"#F97316" },
          { time:"Fri 11:00", dur:"60m", title:"Mid-term exam — Math", sub:"Hall A · Closed book", color:"#DC2626" },
        ].map((s,i)=>(
          <div key={i} className="timeline-row" style={{borderLeftColor:s.color,cursor:"pointer"}} onClick={()=>window.__nav("event",{title:s.title})}>
            <div className="time">{s.time}<div className="dur">{s.dur}</div></div>
            <div>
              <div className="title">{s.title} {s.live && <span className="pill danger" style={{marginLeft:8}}><span className="dot"></span>LIVE SOON</span>}</div>
              <div className="sub">{s.sub}</div>
            </div>
            <Ic.ChevR size={14} stroke={2}/>
          </div>
        ))}
      </div>
    </>
  );
}

// ============ ADD EVENT ============
function AddEvent({ onBack }){
  const [form,setForm] = useState({ title:"", type:"Class", date:"2025-11-20", start:"09:00", end:"10:00", location:"", desc:"", invite:"All students" });
  const set = (k,v)=>setForm(f=>({...f,[k]:v}));
  return (
    <>
      <window.DetailHeader eyebrow="Schedule" title="Add new event" onBack={onBack} action={
        <button className="btn" data-toast="✓ Event added to school calendar" data-nav="back">Create event</button>
      }/>
      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:18}}>
        <div className="card">
          <div className="card-h">Event details</div>
          <div className="divider"/>
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Title</div>
              <input className="input" placeholder="e.g. Annual Sports Day" value={form.title} onChange={e=>set("title",e.target.value)}/>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Event type</div>
              <div className="row" style={{gap:6,flexWrap:"wrap"}}>
                {["Class","Exam","Activity","Holiday","Meeting","Field Trip"].map(t=>(
                  <button key={t} className={"tab"+(form.type===t?" active":"")} onClick={()=>set("type",t)} data-silent="true">{t}</button>
                ))}
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Date</div>
                <input type="date" className="input" value={form.date} onChange={e=>set("date",e.target.value)}/>
              </div>
              <div>
                <div className="tiny" style={{marginBottom:6}}>Start time</div>
                <input type="time" className="input" value={form.start} onChange={e=>set("start",e.target.value)}/>
              </div>
              <div>
                <div className="tiny" style={{marginBottom:6}}>End time</div>
                <input type="time" className="input" value={form.end} onChange={e=>set("end",e.target.value)}/>
              </div>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Location</div>
              <input className="input" placeholder="e.g. Sports Ground / Auditorium" value={form.location} onChange={e=>set("location",e.target.value)}/>
            </div>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Description</div>
              <textarea className="input" rows={4} placeholder="Add agenda, dress code, what to bring…" value={form.desc} onChange={e=>set("desc",e.target.value)}/>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h">Audience</div>
          <div className="divider"/>
          <div className="tiny" style={{marginBottom:6}}>Invite</div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {["All students","All teachers","Parents","Grade 9 only","Grade 10 only","Custom selection"].map(a=>(
              <div key={a} className={"pay-method"+(form.invite===a?" active":"")} onClick={()=>set("invite",a)} style={{padding:"10px 12px"}}>
                <div className="row" style={{gap:8}}><Ic.Users size={14}/> <span style={{fontSize:13,fontWeight:600}}>{a}</span></div>
                <div className="radio" style={{marginLeft:"auto"}}></div>
              </div>
            ))}
          </div>
          <div className="divider"/>
          <ToggleRow l="Send reminder" d="24h before event starts" on={true}/>
          <ToggleRow l="Recurring event" d="Repeat weekly until end of term"/>
        </div>
      </div>
    </>
  );
}

// ============ ANNOUNCEMENT DETAIL ============
function AnnouncementDetail({ params, onBack }){
  const a = params.announcement || { ic:<Ic.Megaphone/>, c:"#6366F1", t:"Winter break schedule released", b:"Classes will be suspended from December 23 through January 6. Re-opening on Monday, January 8, 2026. Boarding students travelling home must inform their hostel warden by December 15.", tags:["All","Students","Parents"], when:"3 hr ago", author:"Sarah Mitchell" };
  return (
    <>
      <window.DetailHeader eyebrow="Announcements" title="" onBack={onBack} action={
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" data-toast="Announcement copied to clipboard"><Ic.File size={13}/> Copy</button>
          <button className="btn ghost" data-toast="Edit mode opened"><Ic.Edit size={13}/> Edit</button>
        </div>
      }/>
      <div className="card" style={{padding:0,overflow:"hidden",marginBottom:18}}>
        <div style={{padding:24,background:a.c+"0F",borderBottom:"1px solid var(--border-soft)"}}>
          <div className="row" style={{gap:14}}>
            <div style={{width:48,height:48,borderRadius:12,background:a.c+"22",color:a.c,display:"grid",placeItems:"center"}}>{a.ic}</div>
            <div style={{flex:1}}>
              <div className="tiny">Published {a.when} · by {a.author}</div>
              <h2 style={{fontFamily:"var(--font-serif)",fontWeight:500,fontSize:24,letterSpacing:"-.01em",margin:"4px 0 0"}}>{a.t}</h2>
            </div>
          </div>
        </div>
        <div style={{padding:24}}>
          <div style={{fontSize:14.5,color:"var(--ink-2)",lineHeight:1.7,whiteSpace:"pre-wrap"}}>{a.b}</div>
          <div className="row" style={{gap:6,marginTop:18,flexWrap:"wrap"}}>
            {a.tags.map(t=><span key={t} className="pill">{t}</span>)}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-h">Engagement</div>
        <div className="divider"/>
        <div className="row" style={{gap:24,flexWrap:"wrap"}}>
          <div><div style={{fontSize:22,fontWeight:700,letterSpacing:"-.01em"}}>1,284</div><div className="tiny">Recipients</div></div>
          <div><div style={{fontSize:22,fontWeight:700,letterSpacing:"-.01em"}}>892</div><div className="tiny">Opened (69%)</div></div>
          <div><div style={{fontSize:22,fontWeight:700,letterSpacing:"-.01em"}}>234</div><div className="tiny">Acknowledged</div></div>
          <div><div style={{fontSize:22,fontWeight:700,letterSpacing:"-.01em"}}>14</div><div className="tiny">Replies</div></div>
        </div>
      </div>

      <div className="card" style={{marginTop:14}}>
        <div className="card-h">Recent replies</div>
        <div className="divider"/>
        {[
          { n:"James Grace (parent)", t:"Will the boarding house remain open for international students?", x:"1 hr ago" },
          { n:"Dr. David Chen",       t:"Thanks for the early notice — we'll plan the syllabus around it.", x:"2 hr ago" },
          { n:"Maria Lopez (Gr 9-A)", t:"What about the science fair in December?", x:"2 hr ago" },
        ].map((r,i)=>(
          <div key={i} className="row" style={{gap:12,padding:"10px 0",borderBottom:i<2?"1px solid var(--border-soft)":"none",alignItems:"flex-start"}}>
            <div className="avatar" style={{background:["#6366F1","#10B981","#F97316"][i]}}>{r.n.split(" ").map(p=>p[0]).slice(0,2).join("")}</div>
            <div style={{flex:1}}>
              <div className="spread"><span style={{fontWeight:600,fontSize:13}}>{r.n}</span><span style={{fontSize:11,color:"var(--ink-3)"}}>{r.x}</span></div>
              <div style={{fontSize:13,color:"var(--ink-2)",marginTop:2}}>{r.t}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ============ ADD / EDIT STUDENT ============
function StudentForm({ params, onBack, mode }){
  const isEdit = mode==="edit";
  const seed = (isEdit && params.student) || {};
  const [f,setF] = useState({
    name: seed.name||"", grade: seed.grade||"9-A", id: seed.id||"", dob:"2010-07-20",
    email:"amelia.grace@lyceum.edu", phone:"+1 555 0192",
    parent: seed.parent||"", parentPhone:"+92 321 9876543", address:"123 Oak Lane, Karachi",
    fee: seed.fee||"Paid",
  });
  const set = (k,v)=>setF(o=>({...o,[k]:v}));
  return (
    <>
      <window.DetailHeader eyebrow={isEdit?"Edit student":"Add new student"} title={isEdit?f.name||"Edit student":"Add new student"} onBack={onBack} action={
        <div className="row" style={{gap:8}}>
          {isEdit && <button className="btn ghost" data-toast="Student archived" data-toast-type="info" data-nav="back" style={{color:"var(--danger)"}}><Ic.X size={13}/> Archive</button>}
          <button className="btn" data-toast={isEdit?"✓ Student profile updated":"✓ Student enrolled — credentials emailed to parent"} data-nav="back">{isEdit?"Save changes":"Enrol student"}</button>
        </div>
      }/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div className="card" style={{gridColumn:"span 2"}}>
          <div className="row" style={{gap:18}}>
            <div className="avatar" style={{width:74,height:74,fontSize:22,background:seed.color||"var(--primary)"}}>{f.name?f.name.split(" ").map(p=>p[0]).slice(0,2).join(""):"?"}</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:15}}>Profile photo</div>
              <div className="muted" style={{fontSize:12,marginTop:2}}>JPG or PNG · Max 2 MB · Square recommended</div>
            </div>
            <button className="btn ghost sm" data-toast="Photo upload opened"><Ic.Upload size={13}/> Upload photo</button>
          </div>
        </div>
        <div className="card">
          <div className="card-h">Student information</div>
          <div className="divider"/>
          <div className="info-grid">
            <Field label="Full name" value={f.name} onChange={v=>set("name",v)} placeholder="e.g. Amelia Grace"/>
            <Field label="Date of birth" type="date" value={f.dob} onChange={v=>set("dob",v)}/>
            <Field label="Email" type="email" value={f.email} onChange={v=>set("email",v)}/>
            <Field label="Phone" value={f.phone} onChange={v=>set("phone",v)}/>
            <Field label="Grade & section" value={f.grade} onChange={v=>set("grade",v)} placeholder="e.g. 9-A"/>
            <Field label="Student ID" value={f.id} onChange={v=>set("id",v)} placeholder={isEdit?"":"Auto-generated"}/>
          </div>
        </div>
        <div className="card">
          <div className="card-h">Guardian & contact</div>
          <div className="divider"/>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <Field label="Parent / Guardian" value={f.parent} onChange={v=>set("parent",v)} placeholder="e.g. Mr. James Grace"/>
            <Field label="Parent phone" value={f.parentPhone} onChange={v=>set("parentPhone",v)}/>
            <Field label="Home address" value={f.address} onChange={v=>set("address",v)}/>
            <div>
              <div className="tiny" style={{marginBottom:6}}>Fee status</div>
              <div className="row" style={{gap:6,flexWrap:"wrap"}}>
                {["Paid","Pending","Waived","Scholarship"].map(s=>(
                  <button key={s} className={"tab"+(f.fee===s?" active":"")} onClick={()=>set("fee",s)} data-silent="true">{s}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function Field(p){
  const { label, value, onChange } = p;
  const rest = Object.assign({}, p);
  delete rest.label; delete rest.value; delete rest.onChange;
  return (
    <div>
      <div className="tiny" style={{marginBottom:6,fontSize:10.5}}>{label}</div>
      <input className="input" value={value||""} onChange={e=>onChange&&onChange(e.target.value)} {...rest}/>
    </div>
  );
}

// ============ TRANSACTION VIEW (admin) ============
function TransactionView({ params, onBack }){
  const t = params.txn || { inv:"INV-9920", n:"Tariq Pasha", m:"Bank transfer", a:"$225.00", d:"Nov 13", s:"In Review" };
  const isReview = t.s==="In Review";
  return (
    <>
      <window.DetailHeader eyebrow={"Invoice #"+t.inv} title={"Transaction · "+t.n} onBack={onBack} action={
        isReview ? (
          <div className="row" style={{gap:8}}>
            <button className="btn ghost" data-toast="Transaction rejected — student notified" data-toast-type="info" data-nav="back" style={{color:"var(--danger)"}}>Reject</button>
            <button className="btn" data-toast="✓ Payment approved — fee status updated" data-nav="back"><Ic.Check size={14} stroke={2.5}/> Approve payment</button>
          </div>
        ) : (
          <button className="btn ghost" data-toast="Sending receipt to student email"><Ic.Mail size={13}/> Resend receipt</button>
        )
      }/>
      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:18}}>
        <div>
          <div className="fee-summary" style={{marginBottom:16}}>
            <div className="label">Amount received</div>
            <div className="amount">{t.a}</div>
            <div className="due">Method: {t.m} · Paid {t.d}, 2025</div>
            <div className="breakdown">
              <div><span>Tuition</span><b>$200.00</b></div>
              <div><span>Lab charges</span><b>$30.00</b></div>
              <div><span>Scholarship</span><b>−$5.00</b></div>
            </div>
          </div>
          <div className="card">
            <div className="card-h">Submission details</div>
            <div className="divider"/>
            <div className="info-grid">
              <div className="info-cell"><div className="l">Invoice number</div><div className="v">#{t.inv}</div></div>
              <div className="info-cell"><div className="l">Reference / Txn ID</div><div className="v">8839201029</div></div>
              <div className="info-cell"><div className="l">Submitted on</div><div className="v">{t.d}, 2025 · 10:42 AM</div></div>
              <div className="info-cell"><div className="l">Status</div><div className="v"><span className={"pill "+(t.s==="Paid"?"success":t.s==="In Review"?"warn":t.s==="Overdue"?"danger":"")}>{t.s}</span></div></div>
            </div>
            <div className="divider"/>
            <div className="tiny" style={{marginBottom:8}}>Payment proof</div>
            <div className="file-row">
              <div className="fic" style={{background:"#EF4444"}}>JPG</div>
              <div className="body">
                <div className="nm">receipt_{t.inv.toLowerCase()}.jpg</div>
                <div className="sub">2.4 MB · Uploaded with submission</div>
              </div>
              <button className="btn ghost sm" data-toast="Opening receipt preview">View</button>
              <button className="btn ghost sm" data-toast="Downloaded"><Ic.Download size={13}/></button>
            </div>
          </div>
        </div>
        <div>
          <div className="card">
            <div className="card-h">Student</div>
            <div className="divider"/>
            <div className="row" style={{gap:12}}>
              <div className="avatar" style={{background:"#0EA5A4"}}>{t.n.split(" ").map(p=>p[0]).slice(0,2).join("")}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600}}>{t.n}</div>
                <div className="muted" style={{fontSize:12}}>Grade 9-A · ID 123345682</div>
              </div>
              <button className="btn ghost sm" onClick={()=>window.__nav("student",{student:{name:t.n,grade:"9-A",id:"123345682",parent:"Adnan Pasha",fee:t.s,attend:"71%",color:"#0EA5A4"}})} data-silent="true">Open profile</button>
            </div>
          </div>
          <div className="card" style={{marginTop:14}}>
            <div className="card-h">Activity</div>
            <div className="divider"/>
            {[
              { c:"var(--primary)", t:"Proof submitted by student", x:"10:42 AM today" },
              { c:"var(--warn)",    t:"Auto-flagged for review",     x:"10:43 AM today", current:isReview },
              ...(isReview ? [] : [{ c:"var(--success)", t:"Approved by admin", x:"11:01 AM today" }]),
            ].map((e,i,arr)=>(
              <div key={i} className="row" style={{gap:10,padding:"8px 0",alignItems:"flex-start"}}>
                <div style={{width:10,height:10,borderRadius:"50%",background:e.c,marginTop:4,flexShrink:0,boxShadow:e.current?`0 0 0 3px ${e.c}33`:""}}/>
                <div style={{flex:1,fontSize:13}}>{e.t}<div className="muted" style={{fontSize:11}}>{e.x}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// Promote DetailHeader from details.jsx scope so this file can reuse it
window.DetailHeader = window.DetailHeader || function(){ return null; };

Object.assign(window, {
  CreateAssignment, PayNow, FullSchedule, AddEvent,
  AnnouncementDetail, StudentForm, TransactionView, ToggleRow, Field,
});
