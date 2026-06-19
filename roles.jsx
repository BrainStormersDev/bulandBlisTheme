// Teacher, Admin, and Video Class screens
// (useState is already declared in screens.jsx — shared global scope)

// ============ VIDEO CLASS ============
const VC_PARTICIPANTS = [
  { name:"Dr. David Chen", initials:"DC", color:"#6366F1", role:"Host", muted:false, video:true, host:true },
  { name:"Amelia Grace",  initials:"AG", color:"#8B5CF6", role:"You",  muted:true,  video:true, self:true },
  { name:"Rayan Khan",    initials:"RK", color:"#10B981", muted:false, video:true },
  { name:"Maria Lopez",   initials:"ML", color:"#F97316", muted:true,  video:true, hand:true },
  { name:"Jordan Smith",  initials:"JS", color:"#EC4899", muted:true,  video:false },
  { name:"Tariq Pasha",   initials:"TP", color:"#0EA5A4", muted:false, video:true },
  { name:"Sana Iqbal",    initials:"SI", color:"#F59E0B", muted:true,  video:true },
  { name:"Noor Hashmi",   initials:"NH", color:"#A855F7", muted:true,  video:false },
];

const VC_CHAT = [
  { who:"Dr. David Chen", text:"Good morning class! Today we'll cover the second law of thermodynamics." , time:"10:42" },
  { who:"Rayan Khan", text:"Sir, can you share the slides afterwards?", time:"10:44" },
  { who:"Dr. David Chen", text:"Yes — they'll be uploaded to the resource library by noon.", time:"10:45" },
  { who:"Maria Lopez", text:"Raised hand 🖐", time:"10:47" },
];

function VideoClass({ onLeave }){
  const [tab, setTab] = useState("participants");
  const [mic, setMic] = useState(false);
  const [cam, setCam] = useState(true);
  const [hand, setHand] = useState(false);
  const [share, setShare] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(()=>{
    const id = setInterval(()=>setElapsed(e=>e+1), 1000);
    return ()=>clearInterval(id);
  },[]);
  const mm = String(Math.floor(elapsed/60)).padStart(2,"0");
  const ss = String(elapsed%60).padStart(2,"0");

  return (
    <div className="video-stage">
      <div className="vc-top">
        <span className="live-badge"><span className="pulse"></span> Live</span>
        <div>
          <h2>Advanced Physics — Thermodynamics</h2>
          <div className="meta">Chapter 4 · Dr. David Chen · 28 participants</div>
        </div>
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:10}}>
          <span className="timer">00:{mm}:{ss}</span>
          <button className="vc-ctrl" title="Record" style={{width:36,height:36}}><Ic.Record size={14}/></button>
          <button className="vc-ctrl" title="More" style={{width:36,height:36}}><Ic.More size={14}/></button>
        </div>
      </div>

      <div className="vc-body">
        <div className="vc-grid">
          {/* Main speaker */}
          <div className="vc-tile speaker">
            <div className="role-tag" style={{background:"rgba(239,68,68,.22)",color:"#FCA5A5"}}>Speaker</div>
            <div className="tile-av" style={{background:"linear-gradient(135deg,var(--primary-2),var(--primary))"}}>DC</div>
            <div style={{position:"absolute",inset:0,background:"radial-gradient(circle at 50% 30%, rgba(255,255,255,.1), transparent 60%)",pointerEvents:"none"}}/>
            <div className="name-tag">
              <span className="mic-state"><Ic.Mic size={11}/></span>
              Dr. David Chen
              <span className="pill" style={{background:"rgba(255,255,255,.12)",color:"white",fontSize:9.5,padding:"1px 6px"}}>HOST</span>
            </div>
          </div>
          {/* Other participants — 4 tiles in row 2 */}
          {VC_PARTICIPANTS.filter(p=>!p.host).slice(0,4).map((p,i)=>(
            <div key={i} className={"vc-tile"+(p.self?" self":"")+(!p.video?" muted-tile":"")+(p.muted?" is-muted":"")+(p.hand?" hand-up":"")}>
              {p.self && <div className="role-tag">You</div>}
              {p.video ? (
                <div className="tile-av" style={{background:`linear-gradient(135deg, ${p.color}, ${p.color}AA)`}}>{p.initials}</div>
              ) : (
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,color:"rgba(255,255,255,.5)"}}>
                  <div className="tile-av" style={{background:"rgba(255,255,255,.08)"}}>{p.initials}</div>
                  <Ic.CamOff size={14}/>
                </div>
              )}
              <div className="name-tag">
                <span className="mic-state">{p.muted? <Ic.MicOff size={11}/> : <Ic.Mic size={11}/>}</span>
                {p.name.split(" ")[0]}
              </div>
            </div>
          ))}
        </div>

        <div className="vc-side">
          <div className="vc-tabs">
            <button className={tab==="participants"?"active":""} onClick={()=>setTab("participants")}>Participants · 28</button>
            <button className={tab==="chat"?"active":""} onClick={()=>setTab("chat")}>Chat · 4</button>
          </div>
          <div className="vc-content">
            {tab==="participants" ? (
              <div>
                {VC_PARTICIPANTS.map((p,i)=>(
                  <div key={i} className={"vc-participant"+(p.muted?" muted":"")}>
                    <div className="avatar av" style={{background:p.color}}>{p.initials}</div>
                    <div className="name">
                      {p.name}
                      {p.host && <span style={{marginLeft:8,fontSize:10,color:"#FCA5A5"}}>HOST</span>}
                      {p.self && <span style={{marginLeft:8,fontSize:10,color:"#C7D2FE"}}>YOU</span>}
                    </div>
                    {p.hand && <span style={{color:"#F59E0B"}}>✋</span>}
                    <div className="icons">
                      {p.muted ? <Ic.MicOff className="mic"/> : <Ic.Mic/>}
                      {p.video ? <Ic.Cam/> : <Ic.CamOff/>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                {VC_CHAT.map((m,i)=>(
                  <div key={i} className="vc-chat-msg">
                    <div className="who">{m.who} · {m.time}</div>
                    <div className="body">{m.text}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {tab==="chat" && (
            <div className="vc-chat-input">
              <input placeholder="Send a message to everyone…"/>
              <button className="vc-ctrl" style={{width:36,height:36,background:"var(--primary)"}}><Ic.Send size={14}/></button>
            </div>
          )}
        </div>
      </div>

      <div className="vc-controls">
        <button className={"vc-ctrl"+(!mic?" off":"")} onClick={()=>setMic(!mic)} title={mic?"Mute":"Unmute"}>
          {mic ? <Ic.Mic/> : <Ic.MicOff/>}
          <span className="label">{mic?"Mute":"Unmute"}</span>
        </button>
        <button className={"vc-ctrl"+(!cam?" off":"")} onClick={()=>setCam(!cam)} title={cam?"Stop video":"Start video"}>
          {cam ? <Ic.Cam/> : <Ic.CamOff/>}
          <span className="label">{cam?"Stop video":"Start video"}</span>
        </button>
        <button className={"vc-ctrl"+(share?"":"")} onClick={()=>setShare(!share)} style={share?{background:"#16A34A"}:{}} title="Share screen">
          <Ic.Screen/>
          <span className="label">{share?"Stop sharing":"Share screen"}</span>
        </button>
        <button className={"vc-ctrl"} onClick={()=>setHand(!hand)} style={hand?{background:"#F59E0B"}:{}} title="Raise hand">
          <Ic.Hand/>
          <span className="label">{hand?"Lower hand":"Raise hand"}</span>
        </button>
        <button className="vc-ctrl" title="Chat" onClick={()=>setTab("chat")}><Ic.Chat/><span className="label">Chat</span></button>
        <button className="vc-ctrl" title="Participants" onClick={()=>setTab("participants")}><Ic.Users/><span className="label">Participants</span></button>
        <div style={{width:1,height:30,background:"rgba(255,255,255,.12)",margin:"0 6px"}}/>
        <button className="vc-ctrl leave" onClick={onLeave}><Ic.PhoneOff/> Leave class</button>
      </div>
    </div>
  );
}

// ============ TEACHER DASHBOARD ============
function TeacherDashboard({ onStartClass }){
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Welcome, <em>Dr. Chen</em></div>
          <div className="page-sub">Wednesday · November 13 · 4 classes today · 23 assignments awaiting review</div>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" onClick={()=>window.__nav("create-assignment")} data-silent="true"><Ic.Pencil size={14}/> Create assignment</button>
          <button className="btn" onClick={onStartClass} data-silent="true"><Ic.Video size={14}/> Start live class</button>
        </div>
      </div>

      <div className="kpi-grid" style={{marginBottom:18}}>
        <Kpi label="Active classes" v="6" trend="+1 this term" icon={<Ic.Cap/>} accent="var(--primary)"/>
        <Kpi label="Students" v="148" trend="92% attending" icon={<Ic.Users/>} accent="#10B981"/>
        <Kpi label="To grade" v="23" trend="due in 2 days" trendDown icon={<Ic.File/>} accent="#F59E0B"/>
        <Kpi label="Avg score" v="84.2" trend="+2.1 vs last week" icon={<Ic.Activity/>} accent="#EC4899"/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1.5fr 1fr",gap:18}}>
        <div>
          <div className="section-h"><h2>Today's classes</h2><a className="link" href="#schedule">View week →</a></div>
          <div className="timeline">
            {[
              { time:"09:15", dur:"90 min", title:"Advanced Physics — Thermodynamics", sub:"Grade 9-A · 28 students · Room A-205", color:"#6366F1", live:true },
              { time:"11:00", dur:"60 min", title:"Physics — Mechanics", sub:"Grade 9-B · 26 students · Room A-205", color:"#6366F1" },
              { time:"13:30", dur:"120 min", title:"Physics Practical", sub:"Grade 10-A · 24 students · Lab Room 4", color:"#F97316" },
              { time:"15:30", dur:"45 min", title:"Office hours", sub:"Open consultations · Room A-205", color:"#10B981" },
            ].map((s,i)=>(
              <div key={i} className="timeline-row" style={{borderLeftColor:s.color}}>
                <div className="time">{s.time}<div className="dur">{s.dur}</div></div>
                <div>
                  <div className="title">{s.title} {s.live && <span className="pill danger" style={{marginLeft:8}}><span className="dot"></span>STARTING SOON</span>}</div>
                  <div className="sub">{s.sub}</div>
                </div>
                <div>
                  {s.live
                    ? <button className="btn sm" onClick={onStartClass}><Ic.Video size={12}/> Start class</button>
                    : <button className="btn ghost sm">Open</button>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="section-h"><h2>Needs grading</h2><a className="link" href="#">All →</a></div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {[
              { title:"Ch 4 Quiz — Thermodynamics", count:23, due:"Tomorrow", color:"#F59E0B" },
              { title:"Lab Report — Heat Transfer", count:14, due:"Friday", color:"#6366F1" },
              { title:"Mid-term Exam — Section A", count:8, due:"Next Mon", color:"#10B981" },
            ].map((g,i)=>(
              <div key={i} className="card" style={{padding:16, borderLeft:`3px solid ${g.color}`}}>
                <div className="spread">
                  <div>
                    <div style={{fontWeight:600,fontSize:13.5}}>{g.title}</div>
                    <div className="muted" style={{fontSize:12,marginTop:3}}>{g.count} submissions · Due {g.due}</div>
                  </div>
                  <button className="btn outline sm" onClick={()=>window.__nav("grading",{title:g.title})} data-silent="true">Review</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{marginTop:18}}>
            <div className="section-h"><h2>Class performance</h2></div>
            <div className="card">
              <div className="spread"><span style={{fontSize:13,fontWeight:600}}>Grade 9-A · Physics</span><span className="pill success">Above target</span></div>
              <div style={{marginTop:14,display:"flex",alignItems:"flex-end",gap:8,height:80}}>
                {[62,71,75,68,82,84,88,85,80].map((v,i)=>(
                  <div key={i} style={{flex:1,height:`${v}%`,background:`linear-gradient(180deg, var(--primary), var(--primary-2))`,borderRadius:"5px 5px 2px 2px",opacity:.5+i*.06}}/>
                ))}
              </div>
              <div className="row" style={{justifyContent:"space-between",fontSize:11,color:"var(--ink-3)",marginTop:8}}>
                <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q5</span><span>Q6</span><span>Q7</span><span>Q8</span><span>Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Kpi({label,v,trend,trendDown,icon,accent}){
  return (
    <div className="kpi">
      <div className="kpi-row">
        <span>{label}</span>
        <div style={{width:30,height:30,borderRadius:8,background:accent+"22",color:accent,display:"grid",placeItems:"center"}}>{icon}</div>
      </div>
      <div className="kpi-v">{v}</div>
      <div className={"kpi-trend"+(trendDown?" down":"")}>
        {trendDown ? <Ic.TrendD size={12}/> : <Ic.Trend size={12}/>} {trend}
      </div>
    </div>
  );
}

// ============ TEACHER ATTENDANCE ============
const ROSTER = [
  "Amelia Grace","Rayan Khan","Maria Lopez","Jordan Smith","Tariq Pasha",
  "Sana Iqbal","Noor Hashmi","Hassan Ali","Aisha Imran","Bilal Yousaf",
  "Mehwish Riaz","Ahmed Raza","Sofia Bukhari","Daniyal Khan","Komal Tariq",
];

function TeacherAttendance(){
  const [marks, setMarks] = useState(()=>Object.fromEntries(ROSTER.map(n=>[n,"p"])));
  const counts = { p:0, a:0, l:0 };
  Object.values(marks).forEach(v=>counts[v]++);
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Take <em>Attendance</em></div>
          <div className="page-sub">Grade 9-A · Physics · Wed Nov 13 · 09:15 AM</div>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost"><Ic.Download size={14}/> Export</button>
          <button className="btn" data-toast="✓ Attendance saved for 15 students">Save attendance</button>
        </div>
      </div>

      <div className="row" style={{gap:14,marginBottom:18}}>
        <div className="card" style={{padding:14,flex:1,display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:34,height:34,borderRadius:9,background:"var(--success-soft)",color:"var(--success)",display:"grid",placeItems:"center",fontWeight:700}}>{counts.p}</div>
          <div><div style={{fontSize:12,color:"var(--ink-3)",fontWeight:600}}>PRESENT</div><div style={{fontSize:11,color:"var(--ink-3)"}}>{Math.round(counts.p/ROSTER.length*100)}% of class</div></div>
        </div>
        <div className="card" style={{padding:14,flex:1,display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:34,height:34,borderRadius:9,background:"var(--danger-soft)",color:"var(--danger)",display:"grid",placeItems:"center",fontWeight:700}}>{counts.a}</div>
          <div><div style={{fontSize:12,color:"var(--ink-3)",fontWeight:600}}>ABSENT</div><div style={{fontSize:11,color:"var(--ink-3)"}}>Tap student to mark</div></div>
        </div>
        <div className="card" style={{padding:14,flex:1,display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:34,height:34,borderRadius:9,background:"var(--warn-soft)",color:"var(--warn)",display:"grid",placeItems:"center",fontWeight:700}}>{counts.l}</div>
          <div><div style={{fontSize:12,color:"var(--ink-3)",fontWeight:600}}>LATE</div><div style={{fontSize:11,color:"var(--ink-3)"}}>Within first 10 minutes</div></div>
        </div>
        <div className="card" style={{padding:14,flex:1,display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:34,height:34,borderRadius:9,background:"var(--primary-soft)",color:"var(--primary)",display:"grid",placeItems:"center",fontWeight:700}}>{ROSTER.length}</div>
          <div><div style={{fontSize:12,color:"var(--ink-3)",fontWeight:600}}>TOTAL</div><div style={{fontSize:11,color:"var(--ink-3)"}}>On the roster</div></div>
        </div>
      </div>

      <div className="attendance-roster">
        {ROSTER.map((nm,i)=>{
          const initials = nm.split(" ").map(p=>p[0]).join("").slice(0,2);
          const colors = ["#6366F1","#10B981","#F97316","#EC4899","#0EA5A4","#A855F7","#F59E0B","#3B82F6"];
          return (
            <div key={i} className="roster-row">
              <div className="avatar" style={{background:colors[i%colors.length]}}>{initials}</div>
              <div>
                <div className="nm">{nm}</div>
                <div className="sub">Roll #{(i+1).toString().padStart(3,"0")} · Section A</div>
              </div>
              <span className="muted" style={{fontSize:11.5}}>Attendance: <b style={{color:"var(--ink-2)"}}>{[94,87,92,78,89,96,82,90,88,84,91,79,93,86,80][i]}%</b></span>
              <div className="att-btns">
                {["p","a","l"].map(k=>(
                  <button key={k} className={"att-btn "+k+(marks[nm]===k?" on":"")} onClick={()=>setMarks({...marks,[nm]:k})}>
                    {k==="p"?"Present":k==="a"?"Absent":"Late"}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

// ============ TEACHER GRADEBOOK ============
function Gradebook(){
  const assignments = ["Quiz 1","Quiz 2","Mid-term","Lab 1","Lab 2","Project","Final"];
  const rows = ROSTER.slice(0,10).map(nm => ({
    name: nm,
    scores: assignments.map((_,i)=>{
      const seed = nm.length * (i+1) % 100;
      if(seed<8) return null;
      return Math.max(40, Math.min(99, 60 + (seed%40)));
    }),
  }));
  const gradeClass = (s) => {
    if(s===null) return "miss";
    if(s>=85) return "hi";
    if(s>=70) return "mid";
    return "lo";
  };
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Gradebook</div>
          <div className="page-sub">Grade 9-A · Physics · Term Nov 2025</div>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost"><Ic.Filter size={14}/> Filter</button>
          <button className="btn ghost"><Ic.Download size={14}/> Export CSV</button>
          <button className="btn" onClick={()=>window.__nav("create-assignment")} data-silent="true"><Ic.Plus size={14}/> New assignment</button>
        </div>
      </div>
      <div className="gradebook">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              {assignments.map(a=><th key={a}>{a}</th>)}
              <th>Avg</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r,i)=>{
              const valid = r.scores.filter(s=>s!==null);
              const avg = Math.round(valid.reduce((a,b)=>a+b,0)/(valid.length||1));
              return (
                <tr key={i}>
                  <td>
                    <div className="cell-user" style={{justifyContent:"flex-start"}}>
                      <div className="avatar av" style={{background:["#6366F1","#10B981","#F97316","#EC4899","#0EA5A4"][i%5]}}>{r.name.split(" ").map(p=>p[0]).slice(0,2).join("")}</div>
                      <div className="meta"><span className="nm">{r.name}</span><span className="sub">Roll #{(i+1).toString().padStart(3,"0")}</span></div>
                    </div>
                  </td>
                  {r.scores.map((s,j)=>(
                    <td key={j} className={"score-cell "+gradeClass(s)}>{s===null?"—":s}</td>
                  ))}
                  <td className={"score-cell "+gradeClass(avg)} style={{fontSize:14}}>{avg}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ============ ADMIN DASHBOARD ============
function AdminDashboard(){
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Admin <em>Overview</em></div>
          <div className="page-sub">Lyceum School District · November 2025 · Updated 2 min ago</div>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost"><Ic.Download size={14}/> Export report</button>
          <button className="btn"><Ic.Megaphone size={14}/> Announcement</button>
        </div>
      </div>

      <div className="kpi-grid" style={{marginBottom:18}}>
        <Kpi label="Active students" v="1,284" trend="+34 this month" icon={<Ic.Users/>} accent="var(--primary)"/>
        <Kpi label="Teaching staff" v="86" trend="+2 hires" icon={<Ic.Cap/>} accent="#10B981"/>
        <Kpi label="Fees collected" v="$184K" trend="92% of target" icon={<Ic.Money/>} accent="#F59E0B"/>
        <Kpi label="Attendance" v="94.2%" trend="-0.4 vs Oct" trendDown icon={<Ic.Trophy/>} accent="#EC4899"/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:18}}>
        <div className="card">
          <div className="spread">
            <div>
              <div className="card-h">Revenue · last 6 months</div>
              <div className="card-sub">Tuition + lab + library fees combined</div>
            </div>
            <div className="row" style={{gap:6}}>
              <span className="pill primary">Tuition</span>
              <span className="pill">Lab</span>
            </div>
          </div>
          <div style={{marginTop:18,display:"flex",alignItems:"flex-end",gap:10,height:160}}>
            {[
              {m:"Jun",a:120,b:18},{m:"Jul",a:130,b:22},{m:"Aug",a:158,b:30},
              {m:"Sep",a:172,b:28},{m:"Oct",a:168,b:32},{m:"Nov",a:184,b:36},
            ].map((d,i)=>(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                <div style={{width:"100%",height:`${d.a}px`,background:"linear-gradient(180deg, var(--primary), var(--primary-2))",borderRadius:"6px 6px 2px 2px",display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
                  <div style={{width:"60%",height:`${d.b}px`,background:"rgba(255,255,255,.25)",borderRadius:"4px 4px 0 0"}}/>
                </div>
                <span style={{fontSize:11,color:"var(--ink-3)",fontWeight:600}}>{d.m}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-h">Pending approvals</div>
          <div className="card-sub" style={{marginBottom:12}}>4 items require admin review</div>
          {[
            { ic:<Ic.Wallet/>, c:"#F59E0B", t:"Fee waiver request", d:"Maria Lopez · Grade 9-A", amt:"PKR 22,500" },
            { ic:<Ic.User/>,   c:"var(--primary)", t:"New enrolment", d:"Bilal Yousaf · Grade 8", amt:"Form #2245" },
            { ic:<Ic.Money/>,  c:"#10B981", t:"Bank transfer proof", d:"Tariq Pasha · INV-9920", amt:"$225.00" },
            { ic:<Ic.Pencil/>, c:"#EC4899", t:"Teacher leave request", d:"Ms. Sara Ahmed · 3 days", amt:"Nov 18–20" },
          ].map((a,i)=>(
            <div key={i} className="spread" style={{padding:"11px 0",borderBottom: i<3?"1px solid var(--border-soft)":"none"}}>
              <div className="row" style={{gap:10}}>
                <div style={{width:34,height:34,borderRadius:9,background:a.c+"22",color:a.c,display:"grid",placeItems:"center"}}>{a.ic}</div>
                <div>
                  <div style={{fontWeight:600,fontSize:13}}>{a.t}</div>
                  <div className="muted" style={{fontSize:11.5}}>{a.d}</div>
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:12,fontWeight:600}}>{a.amt}</div>
                <div className="row" style={{gap:4,marginTop:3,justifyContent:"flex-end"}}>
                  <button className="btn ghost sm" style={{padding:"3px 8px",fontSize:11}} data-toast="Request rejected" data-toast-type="info">Reject</button>
                  <button className="btn sm" style={{padding:"3px 10px",fontSize:11}} data-toast="✓ Request approved — student notified">Approve</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{marginTop:18,display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
        <div className="card">
          <div className="card-h">Enrolment by grade</div>
          <div className="divider"/>
          {[
            { g:"Grade 6", c:182, color:"#6366F1" },
            { g:"Grade 7", c:198, color:"#10B981" },
            { g:"Grade 8", c:212, color:"#F97316" },
            { g:"Grade 9", c:226, color:"#EC4899" },
            { g:"Grade 10", c:248, color:"#0EA5A4" },
            { g:"Grade 11", c:218, color:"#A855F7" },
          ].map((r,i)=>(
            <div key={i} style={{padding:"8px 0"}}>
              <div className="spread" style={{fontSize:12.5}}>
                <span style={{fontWeight:600}}>{r.g}</span>
                <span style={{color:"var(--ink-3)"}}>{r.c} students</span>
              </div>
              <div className="progress-bar" style={{marginTop:6,height:8}}>
                <span style={{width:(r.c/260*100)+"%",background:r.color}}/>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-h">System activity</div>
          <div className="divider"/>
          {[
            { t:"Dr. David Chen", a:"started a live class — Advanced Physics", time:"2 min ago", c:"#6366F1" },
            { t:"Ms. Sara Ahmed", a:"posted a new assignment — Algebra II", time:"14 min ago", c:"#10B981" },
            { t:"Amelia Grace",   a:"submitted Ch 1 Questions — Physics", time:"32 min ago", c:"#A855F7" },
            { t:"Finance team",   a:"processed 12 fee payments — $18,400 total", time:"1 hr ago", c:"#F59E0B" },
            { t:"Admin",          a:"published announcement — Winter break schedule", time:"3 hr ago", c:"#EC4899" },
          ].map((e,i)=>(
            <div key={i} className="row" style={{gap:10,padding:"10px 0",alignItems:"flex-start"}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:e.c,marginTop:6,flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontSize:12.5,lineHeight:1.4}}><b>{e.t}</b> <span className="muted">{e.a}</span></div>
                <div style={{fontSize:11,color:"var(--ink-4)",marginTop:2}}>{e.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ============ ADMIN: STUDENTS ============
const STUDENTS = [
  { name:"Amelia Grace", grade:"9-A", id:"123345678", parent:"James Grace", fee:"Paid", attend:"94%", color:"#8B5CF6" },
  { name:"Rayan Khan",   grade:"9-A", id:"123345679", parent:"Imran Khan",  fee:"Pending", attend:"88%", color:"#10B981" },
  { name:"Maria Lopez",  grade:"9-A", id:"123345680", parent:"Carlos Lopez", fee:"Waived", attend:"79%", color:"#F97316" },
  { name:"Jordan Smith", grade:"9-B", id:"123345681", parent:"Alex Smith",  fee:"Paid", attend:"92%", color:"#EC4899" },
  { name:"Tariq Pasha",  grade:"10-A",id:"123345682", parent:"Adnan Pasha", fee:"Overdue", attend:"71%", color:"#0EA5A4" },
  { name:"Sana Iqbal",   grade:"10-A",id:"123345683", parent:"Iqbal Hasan", fee:"Paid", attend:"96%", color:"#F59E0B" },
  { name:"Noor Hashmi",  grade:"8-B", id:"123345684", parent:"Saima Hashmi",fee:"Paid", attend:"89%", color:"#A855F7" },
  { name:"Hassan Ali",   grade:"8-B", id:"123345685", parent:"Ali Hassan",  fee:"Pending", attend:"85%", color:"#3B82F6" },
];
const feePill = (s) => ({
  Paid: "success", Pending:"warn", Overdue:"danger", Waived:"primary"
}[s] || "");

function AdminStudents(){
  const [q,setQ] = useState("");
  const filtered = STUDENTS.filter(s=>s.name.toLowerCase().includes(q.toLowerCase()) || s.id.includes(q));
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Students</div>
          <div className="page-sub">1,284 enrolled · across 24 sections</div>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost"><Ic.Download size={14}/> Export</button>
          <button className="btn" onClick={()=>window.__nav("add-student")} data-silent="true"><Ic.Plus size={14}/> Add student</button>
        </div>
      </div>
      <div className="table-card">
        <div className="t-head">
          <div className="row" style={{gap:10}}>
            <h3>All students</h3>
            <span className="pill">{filtered.length} results</span>
          </div>
          <div className="row" style={{gap:8}}>
            <div className="search" style={{padding:"7px 12px"}}>
              <Ic.Search size={14}/> <input placeholder="Search by name or ID…" value={q} onChange={e=>setQ(e.target.value)}/>
            </div>
            <button className="btn ghost sm"><Ic.Filter size={13}/> Grade</button>
          </div>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Student</th><th>Grade</th><th>Parent / Guardian</th><th>Fee status</th><th>Attendance</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s,i)=>(
              <tr key={i}>
                <td>
                  <div className="cell-user">
                    <div className="avatar av" style={{background:s.color}}>{s.name.split(" ").map(p=>p[0]).slice(0,2).join("")}</div>
                    <div className="meta">
                      <span className="nm">{s.name}</span>
                      <span className="sub">ID: {s.id}</span>
                    </div>
                  </div>
                </td>
                <td data-label="Grade">Grade {s.grade}</td>
                <td data-label="Parent" className="muted">{s.parent}</td>
                <td data-label="Fee"><span className={"pill "+feePill(s.fee)}>{s.fee}</span></td>
                <td data-label="Attendance"><b>{s.attend}</b></td>
                <td><button className="action-btn" onClick={()=>window.__nav("student",{student:s})} data-silent="true">View →</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ============ ADMIN: FEES ============
function AdminFees(){
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Fee <em>Management</em></div>
          <div className="page-sub">November billing cycle · 12 approvals pending</div>
        </div>
        <button className="btn"><Ic.Download size={14}/> Download statement</button>
      </div>
      <div className="kpi-grid" style={{marginBottom:18}}>
        <Kpi label="Collected" v="$184,200" trend="92% of target" icon={<Ic.Check/>} accent="#10B981"/>
        <Kpi label="Pending" v="$32,500" trend="186 invoices" icon={<Ic.Clock/>} accent="#F59E0B"/>
        <Kpi label="Overdue" v="$8,750" trend="22 students" trendDown icon={<Ic.Flag/>} accent="var(--danger)"/>
        <Kpi label="Waived" v="$4,500" trend="merit scholarships" icon={<Ic.Star/>} accent="var(--primary)"/>
      </div>
      <div className="table-card">
        <div className="t-head">
          <h3>Recent transactions</h3>
          <div className="row" style={{gap:6}}>
            <button className="btn ghost sm">All</button>
            <button className="btn ghost sm" style={{color:"var(--ink-3)"}}>Pending</button>
            <button className="btn ghost sm" style={{color:"var(--ink-3)"}}>Approved</button>
          </div>
        </div>
        <table className="tbl">
          <thead>
            <tr><th>Invoice</th><th>Student</th><th>Method</th><th>Amount</th><th>Date</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {[
              { inv:"INV-9920", n:"Tariq Pasha", m:"Bank transfer", a:"$225.00", d:"Nov 13", s:"In Review", p:"warn", c:"#0EA5A4" },
              { inv:"INV-9919", n:"Amelia Grace", m:"Card · Visa", a:"$250.00", d:"Nov 12", s:"Paid", p:"success", c:"#8B5CF6" },
              { inv:"INV-9918", n:"Jordan Smith", m:"JazzCash", a:"$180.00", d:"Nov 12", s:"Paid", p:"success", c:"#EC4899" },
              { inv:"INV-9917", n:"Sana Iqbal", m:"Card · Mastercard", a:"$250.00", d:"Nov 11", s:"Paid", p:"success", c:"#F59E0B" },
              { inv:"INV-9916", n:"Maria Lopez", m:"Waiver", a:"$0.00", d:"Nov 10", s:"Waived", p:"primary", c:"#F97316" },
              { inv:"INV-9915", n:"Rayan Khan", m:"—", a:"$250.00", d:"Nov 09", s:"Overdue", p:"danger", c:"#10B981" },
            ].map((t,i)=>(
              <tr key={i}>
                <td><b>#{t.inv}</b></td>
                <td data-label="Student"><div className="cell-user"><div className="avatar av" style={{background:t.c}}>{t.n.split(" ").map(p=>p[0]).slice(0,2).join("")}</div><div className="meta"><span className="nm">{t.n}</span><span className="sub">Grade 9-A</span></div></div></td>
                <td data-label="Method" className="muted">{t.m}</td>
                <td data-label="Amount"><b>{t.a}</b></td>
                <td data-label="Date" className="muted">{t.d}</td>
                <td data-label="Status"><span className={"pill "+t.p}>{t.s}</span></td>
                <td>{t.s==="In Review" ? <button className="btn sm" style={{padding:"4px 10px"}} onClick={()=>window.__nav("view-transaction",{txn:t})} data-silent="true">Review</button> : <button className="action-btn" onClick={()=>window.__nav("view-transaction",{txn:t})} data-silent="true">View</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ============ ADMIN: ANNOUNCEMENTS ============
function AdminAnnouncements(){
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Announcements</div>
          <div className="page-sub">Broadcast to students, parents and staff</div>
        </div>
        <button className="btn"><Ic.Plus size={14}/> New announcement</button>
      </div>
      <div className="card" style={{marginBottom:18}}>
        <div className="card-h">Compose announcement</div>
        <div className="divider"/>
        <input className="input" placeholder="Title — e.g. Winter break schedule"/>
        <textarea className="input" rows={4} style={{marginTop:10,resize:"vertical"}} placeholder="Write your announcement…"/>
        <div className="row" style={{gap:8,marginTop:12,flexWrap:"wrap"}}>
          <span className="muted" style={{fontSize:12}}>Send to:</span>
          <span className="pill primary">All students</span>
          <span className="pill">Parents</span>
          <span className="pill">Teachers</span>
          <span className="pill">Grade 9 only</span>
          <button className="btn sm" style={{marginLeft:"auto"}} data-toast="✓ Announcement published to all students"><Ic.Send size={12}/> Publish</button>
        </div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {[
          { ic:<Ic.Megaphone/>, c:"#6366F1", t:"Winter break schedule released", b:"Classes will be suspended from December 23 through January 6. Re-opening on Monday, January 8, 2026.", tags:["All","Students","Parents"], when:"3 hr ago" },
          { ic:<Ic.Shield/>,   c:"#DC2626",  t:"Updated security policy", b:"All staff must complete the security training module by November 30. Login via the staff portal.", tags:["Teachers","Staff"], when:"Yesterday" },
          { ic:<Ic.Trophy/>,   c:"#10B981",  t:"Inter-school science fair", b:"Registrations open for the regional science fair on December 8. Grade 9–11 students are eligible.", tags:["Grade 9","Grade 10","Grade 11"], when:"2 days ago" },
        ].map((a,i)=>(
          <div key={i} className="announcement-card" style={{cursor:"pointer"}} onClick={()=>window.__nav("announcement",{announcement:a})}>
            <div className="ic" style={{background:a.c+"22",color:a.c}}>{a.ic}</div>
            <div className="body">
              <div className="spread">
                <div style={{fontWeight:700,fontSize:14.5}}>{a.t}</div>
                <span className="muted" style={{fontSize:11.5}}>{a.when}</span>
              </div>
              <div style={{color:"var(--ink-2)",marginTop:4,fontSize:13}}>{a.b}</div>
              <div className="tg">
                {a.tags.map(t=><span key={t} className="pill" style={{fontSize:10.5}}>{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

Object.assign(window, { VideoClass, TeacherDashboard, TeacherAttendance, Gradebook, AdminDashboard, AdminStudents, AdminFees, AdminAnnouncements });
