// All screen components for Lyceum web app
const { useState } = React;

// ============ SHARED DATA ============
const COURSES = [
  { code:"PHY", name:"Advanced Physics", teacher:"Dr. David Chen", room:"Room A-205", color:"#6366F1", progress:65, grade:"A", score:92 },
  { code:"MTH", name:"Mathematics",     teacher:"Ms. Sara Ahmed", room:"Room B-102", color:"#10B981", progress:88, grade:"A+", score:97 },
  { code:"CHM", name:"Chemistry",       teacher:"Mr. Ali Khan",   room:"Room C-310", color:"#F97316", progress:72, grade:"B+", score:78 },
  { code:"ENG", name:"English Literature", teacher:"Ms. Jennifer Brown", room:"Room A-110", color:"#3B82F6", progress:80, grade:"A", score:88 },
  { code:"BIO", name:"Biology",         teacher:"Mr. Hassan Ali", room:"Room D-201", color:"#EC4899", progress:91, grade:"A", score:90 },
  { code:"HIS", name:"World History",   teacher:"Ms. Layla Noor", room:"Room B-204", color:"#0EA5A4", progress:54, grade:"B", score:82 },
];

const SCHEDULE_TODAY = [
  { time:"08:30", dur:"45 min", title:"Morning Assembly", sub:"Main Hall", color:"#6366F1" },
  { time:"09:15", dur:"90 min", title:"Advanced Physics", sub:"Dr. David Chen · Chapter 4 — Thermodynamics", color:"#6366F1", live:true },
  { time:"11:00", dur:"60 min", title:"Mathematics", sub:"Ms. Sara Ahmed · Algebra II", color:"#10B981" },
  { time:"12:00", dur:"40 min", title:"Lunch Break", sub:"Cafeteria", color:"#A4ABC4" },
  { time:"13:30", dur:"120 min", title:"Chemistry Practical", sub:"Lab Room 4 · Mr. Ali Khan", color:"#F97316" },
  { time:"16:00", dur:"Deadline", title:"Math Assignment Due", sub:"Chapter 3 — Exercises 4.2", color:"#F59E0B", deadline:true },
];

const HOMEWORK = [
  { subj:"Physics", color:"#6366F1", chapter:"Chapter 5 — Work & Energy", due:"Nov 17, Mon", tasks:["Solve Q.No 1–6 (short questions)","Practice numerical 2 & 3"], hasUpload:true },
  { subj:"Chemistry", color:"#EC4899", chapter:"Chapter 4 — Acids & Bases", due:"Due Tomorrow", urgent:true, tasks:["Read the summary paragraph","Write 3 key takeaways"], hasResponse:true },
  { subj:"Mathematics", color:"#F97316", chapter:"Chapter 5 — Geometry", due:"Nov 17, Mon", tasks:["Complete Practice Exercise 4.2"], hasCheck:true },
  { subj:"English", color:"#3B82F6", chapter:"Essay — The Great Gatsby", due:"Nov 19, Wed", tasks:["1200 words, MLA format","Submit via Diary"] },
];

const CHATS = [
  { id:1, name:"Dr. David Chen", initials:"DC", color:"#6366F1", online:true, preview:"Chapter 5 assignment is due this Friday by 11:59 PM…", time:"10:42 AM", unread:3 },
  { id:2, name:"Ms. Sara Ahmed", initials:"SA", color:"#10B981", preview:"Great work on the mid-term exam!", time:"9:15 AM" },
  { id:3, name:"Mr. Ali Khan", initials:"AK", color:"#F97316", preview:"Lab session rescheduled to Thursday.", time:"Yesterday", unread:1 },
  { id:4, name:"Ms. Jennifer Brown", initials:"JB", color:"#3B82F6", preview:"Essay deadline extended to next week.", time:"Mon" },
  { id:5, name:"Class 9-A Group", initials:"9A", color:"#A4ABC4", group:true, preview:"Rayan: Has anyone done the chemistry homework yet?", time:"Sun" },
];

const MESSAGES = [
  { from:"them", text:"Good morning Amelia! Chapter 5 assignment is due this Friday by 11:59 PM. Please make sure to include all the diagrams.", time:"10:42 AM" },
  { from:"me",   text:"Good morning Sir! Understood. Will I need to include the energy diagrams from Chapter 4 as well?", time:"10:45 AM" },
  { from:"them", text:"Yes, please include those as well. Good luck!", time:"10:46 AM" },
];

const RESOURCES = [
  { subj:"Physics",  items:[
    { type:"PDF", color:"#6366F1", title:"Thermodynamics Notes", meta:"Chapter 4 · PDF · 2.3 MB" },
    { type:"DOC", color:"#EC4899", title:"Past Paper 2023",     meta:"Annual Exam · PDF · 1.1 MB" },
  ]},
  { subj:"Mathematics", items:[
    { type:"XLS", color:"#10B981", title:"Algebra Formula Sheet", meta:"Reference · PDF · 0.4 MB" },
    { type:"VID", color:"#6366F1", title:"Calculus Lecture 5",    meta:"Video · 45 min" },
  ]},
];

// ============ Auxiliary helpers ============
const subjIcon = (code) => {
  const map = { PHY:"⚛", MTH:"∑", CHM:"⚗", ENG:"A", BIO:"❡", HIS:"H" };
  return map[code] || code[0];
};

// ============ DASHBOARD (revamped) ============
function Dashboard() {
  const today = new Date().toLocaleDateString("en-US", { weekday:"long", month:"long", day:"numeric" });
  return (
    <>
      {/* HERO — big welcome card with streak + badges + live banner */}
      <div className="hero-welcome">
        <div className="hw-bg"></div>
        <div className="hw-content">
          <div className="hw-left">
            <div className="hw-eyebrow">{today} · Week 12, Term 1</div>
            <h1 className="hw-hello">Good morning, <em>Amelia</em> 👋</h1>
            <div className="hw-sub">You're on a <b>14-day study streak</b>. Keep the momentum going!</div>
            <div className="hw-badges">
              <span className="hw-badge"><Ic.Trophy size={12}/> Top 12% of grade</span>
              <span className="hw-badge"><Ic.Bolt size={12}/> 14-day streak</span>
              <span className="hw-badge"><Ic.Star size={12}/> 4 new achievements</span>
            </div>
          </div>
          <div className="hw-live">
            <div className="hw-live-tag"><span className="dash-live-pulse"></span> LIVE IN 12 MIN</div>
            <div className="hw-live-title">Advanced Physics</div>
            <div className="hw-live-sub">Thermodynamics · Dr. David Chen · Room A-205</div>
            <button className="btn lg" data-nav="video-class" data-silent="true" style={{background:"white",color:"var(--primary-ink)",marginTop:14,width:"100%"}}>
              <Ic.Video size={14}/> Join live class
            </button>
          </div>
        </div>
      </div>

      {/* Streak strip — 7 day visualization */}
      <div className="streak-strip">
        <div className="ss-info">
          <div className="ss-num">14</div>
          <div>
            <div className="ss-title">Day streak 🔥</div>
            <div className="ss-sub">Longest this term · Best ever: 21</div>
          </div>
        </div>
        <div className="ss-days">
          {["M","T","W","T","F","S","S"].map((d,i)=>{
            const done = i<5;
            const today = i===5;
            return (
              <div key={i} className={"ss-day"+(done?" done":"")+(today?" today":"")}>
                <div className="ss-circle">{done && <Ic.Check size={11} stroke={3}/>}{today && <span className="ss-pulse"></span>}</div>
                <span>{d}</span>
              </div>
            );
          })}
        </div>
        <div className="ss-cta">
          <div className="ss-cta-label">This week</div>
          <div className="ss-cta-val">5 / 7 days</div>
        </div>
      </div>

      {/* KPI strip */}
      <div className="dash-kpis">
        <DashKpi v="3.8" l="Current CGPA" sub="Excellent standing" c="var(--primary)"   ic={<Ic.Trophy/>} trend="+0.2"/>
        <DashKpi v="94%" l="Attendance"    sub="this month"          c="#10B981"          ic={<Ic.Check/>} trend="+3%"/>
        <DashKpi v="3"   l="Tasks due"     sub="next 7 days"          c="#F59E0B"          ic={<Ic.File/>}/>
        <DashKpi v="12"  l="Days to exam"  sub="Physics Final · Nov 25" c="#EC4899"        ic={<Ic.Cal/>}/>
      </div>

      {/* Weekly performance */}
      <div style={{marginBottom:6}}>
        <div className="week-card">
          <div className="spread" style={{marginBottom:14}}>
            <div>
              <div className="card-h">This week</div>
              <div className="muted" style={{fontSize:12,marginTop:2}}>Avg score · all subjects</div>
            </div>
            <span className="pill success" style={{fontSize:11}}>↑ 8%</span>
          </div>
          <div className="week-chart">
            {[72,78,85,82,91,88,94].map((v,i,arr)=>(
              <div key={i} className="wc-col">
                <div className="wc-bar-wrap">
                  <div className="wc-bar" style={{height:v+"%",animationDelay:(i*60)+"ms"}}>
                    {i===arr.length-1 && <span className="wc-val">{v}</span>}
                  </div>
                </div>
                <span className="wc-day">{["M","T","W","T","F","S","S"][i]}</span>
              </div>
            ))}
          </div>
          <div className="row" style={{gap:8,marginTop:14,paddingTop:12,borderTop:"1px solid var(--border-soft)"}}>
            <div style={{flex:1}}>
              <div className="muted" style={{fontSize:11}}>Best subject</div>
              <div style={{fontWeight:600,fontSize:13}}>Mathematics · 97</div>
            </div>
            <div style={{flex:1}}>
              <div className="muted" style={{fontSize:11}}>Focus area</div>
              <div style={{fontWeight:600,fontSize:13,color:"var(--orange)"}}>Chemistry · 78</div>
            </div>
          </div>
        </div>
      </div>

      {/* Two col: schedule + action panel */}
      <div className="dash-2col">
        <div>
          <div className="section-h"><h2>Today's schedule</h2><button className="link" onClick={()=>window.__nav("full-schedule")} data-silent="true" style={{background:"none",padding:0,border:"none",cursor:"pointer"}}>View full schedule →</button></div>
          <div className="timeline">
            {SCHEDULE_TODAY.slice(0,4).map((s,i)=>(
              <div key={i} className="timeline-row" style={{borderLeftColor:s.color,cursor:"pointer"}} onClick={()=>window.__nav("event",{title:s.title})}>
                <div className="time">{s.time}<div className="dur">{s.dur}</div></div>
                <div>
                  <div className="title">{s.title} {s.live && <span className="pill danger" style={{marginLeft:8}}><span className="dot"></span>LIVE SOON</span>}{s.deadline && <span className="pill warn" style={{marginLeft:8}}>Deadline</span>}</div>
                  <div className="sub">{s.sub}</div>
                </div>
                <Ic.ChevR size={14} stroke={2}/>
              </div>
            ))}
          </div>
        </div>

        <div>
          {/* Fee alert — only if pending */}
          <div className="fee-alert" style={{marginBottom:14}}>
            <div className="ico"><Ic.Wallet size={18}/></div>
            <div className="copy">
              <strong>November fee pending</strong>
              <div className="small">PKR 45,000 · Due in 17 days</div>
            </div>
            <button className="btn danger sm" onClick={()=>window.__nav("pay-now",{amount:45000})} data-silent="true">Pay</button>
          </div>

          {/* Pending tasks */}
          <div className="card">
            <div className="spread" style={{marginBottom:4}}>
              <div className="card-h">Pending tasks</div>
              <button className="link" onClick={()=>window.__nav("route",{route:"homework"})} data-silent="true" style={{background:"none",padding:0,border:"none",cursor:"pointer",color:"var(--primary)",fontSize:12,fontWeight:600}}>All →</button>
            </div>
            <div className="divider"/>
            {HOMEWORK.slice(0,3).map((h,i,arr)=>(
              <div key={i} className="row" style={{gap:10,padding:"10px 0",borderBottom:i<arr.length-1?"1px solid var(--border-soft)":"none",cursor:"pointer"}}
                onClick={()=>window.__nav("homework-detail",{title:`${h.subj} — ${h.chapter}`})}>
                <div style={{width:30,height:30,borderRadius:8,background:h.color,color:"white",display:"grid",placeItems:"center",fontSize:13,fontWeight:700,flexShrink:0}}>{h.subj[0]}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:600,fontSize:13,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{h.chapter}</div>
                  <div className="muted" style={{fontSize:11.5}}>{h.subj} · {h.due}</div>
                </div>
                {h.urgent ? <span className="pill danger" style={{fontSize:10}}>Urgent</span> : <Ic.ChevR size={13} stroke={2}/>}
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div className="quick-grid" style={{marginTop:14}}>
            {[
              { ic:<Ic.Library/>,  l:"Library", c:"#6366F1",  route:"library" },
              { ic:<Ic.Cal/>,      l:"Schedule", c:"#10B981", route:"schedule" },
              { ic:<Ic.Chat/>,     l:"Messages", c:"#EC4899", route:"chat" },
              { ic:<Ic.Chart/>,    l:"Results",  c:"#F59E0B", route:"results" },
            ].map((q,i)=>(
              <button key={i} className="quick-tile" onClick={()=>window.__nav("route",{route:q.route})} data-silent="true">
                <div className="qt-ic" style={{background:q.c+"22",color:q.c}}>{q.ic}</div>
                <span>{q.l}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Course progress */}
      <div style={{marginTop:24}}>
        <div className="section-h">
          <div>
            <h2>Continue learning</h2>
            <div className="muted" style={{fontSize:12.5,marginTop:2}}>Pick up where you left off</div>
          </div>
          <button className="link" onClick={()=>window.__nav("route",{route:"courses"})} data-silent="true" style={{background:"none",padding:0,border:"none",cursor:"pointer",color:"var(--primary)",fontSize:12.5,fontWeight:600}}>All courses →</button>
        </div>
        <div className="course-list">
          {COURSES.slice(0,4).map(c=>(<CourseCard key={c.code} c={c}/>))}
        </div>
      </div>

      {/* Recent activity */}
      <div style={{marginTop:24}}>
        <div className="section-h"><h2>Recent activity</h2></div>
        <div className="card">
          {[
            { ic:<Ic.Check/>,   c:"#10B981", t:"Chapter 1 Questions submitted",       d:"Physics · Dr. David Chen", x:"32 min ago" },
            { ic:<Ic.Trophy/>,  c:"#F59E0B", t:"You scored A+ in Mathematics mid-term", d:"Mid-term · 97/100",       x:"2 hr ago" },
            { ic:<Ic.Megaphone/>, c:"#6366F1", t:"Winter break schedule released",     d:"School announcement",       x:"3 hr ago" },
            { ic:<Ic.Chat/>,    c:"#EC4899", t:"New message from Dr. David Chen",      d:"Chapter 5 reminder",       x:"Yesterday" },
          ].map((e,i,arr)=>(
            <div key={i} className="row" style={{gap:12,padding:"12px 0",borderBottom:i<arr.length-1?"1px solid var(--border-soft)":"none",alignItems:"flex-start"}}>
              <div style={{width:32,height:32,borderRadius:9,background:e.c+"22",color:e.c,display:"grid",placeItems:"center",flexShrink:0}}>{e.ic}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13.5,fontWeight:500,color:"var(--ink-2)"}}>{e.t}</div>
                <div className="muted" style={{fontSize:11.5,marginTop:1}}>{e.d}</div>
              </div>
              <div style={{fontSize:11,color:"var(--ink-4)",flexShrink:0}}>{e.x}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function DashKpi({ v, l, sub, c, ic, trend }){
  return (
    <div className="dash-kpi">
      <div className="dash-kpi-ic" style={{background:c+"22",color:c}}>{ic}</div>
      <div style={{flex:1,minWidth:0}}>
        <div className="row" style={{gap:6,alignItems:"baseline"}}>
          <div className="dash-kpi-v">{v}</div>
          {trend && <span style={{fontSize:11,fontWeight:700,color:"#10B981"}}>↑ {trend}</span>}
        </div>
        <div className="dash-kpi-l">{l}</div>
        <div className="dash-kpi-sub">{sub}</div>
      </div>
    </div>
  );
}

function Badge({ ic, t, d, c, locked }){
  return (
    <div className={"ach-badge"+(locked?" locked":"")}>
      <div className="ach-ic" style={{background:c+"22",color:c}}>{ic}</div>
      <div className="ach-t">{t}</div>
      <div className="ach-d">{d}</div>
    </div>
  );
}

function CourseCard({c}){
  return (
    <div className="course-card" onClick={()=>window.__nav("course",{course:c})}>
      <div className="row" style={{justifyContent:"space-between"}}>
        <div className="ic" style={{background:c.color}}>{subjIcon(c.code)}</div>
        <Ic.ChevR size={14} stroke={2}/>
      </div>
      <div>
        <h4>{c.name}</h4>
        <div className="meta">{c.teacher} · {c.room}</div>
      </div>
      <div className="progress">
        <div className="progress-bar"><span style={{width:c.progress+"%", background:c.color}}/></div>
        <span style={{fontWeight:600,color:"var(--ink-2)"}}>{c.progress}%</span>
      </div>
    </div>
  );
}

// ============ COURSES ============
function Courses(){
  const [tab,setTab] = useState("All");
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">My <em>Courses</em></div>
          <div className="page-sub">12 enrolled · Semester · Nov 2025</div>
        </div>
        <div className="tabs">
          {["All (12)","Active","Upcoming","Archived"].map(t=>(
            <button key={t} className={"tab"+(tab===t?" active":"")} onClick={()=>setTab(t)}>{t}</button>
          ))}
        </div>
      </div>
      <div className="course-list">
        {COURSES.map(c=>(<CourseCard key={c.code} c={c}/>))}
      </div>
    </>
  );
}

// ============ HOMEWORK ============
function Homework(){
  const [tab,setTab] = useState("Upcoming");
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Homework <em>Diary</em></div>
          <div className="page-sub">3 pending · 1 due tomorrow</div>
        </div>
        <div className="row" style={{gap:10}}>
          <div className="tabs">
            {["Upcoming","Completed","Missed"].map(t=>(
              <button key={t} className={"tab"+(tab===t?" active":"")} onClick={()=>setTab(t)}>{t}</button>
            ))}
          </div>
          <button className="btn" onClick={()=>window.__nav("add-task")} data-silent="true"><Ic.Plus size={14}/> New entry</button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:16}}>
        {HOMEWORK.map((h,i)=>(
          <div key={i} className="hw-card" style={{borderLeftColor:h.color,cursor:"pointer"}} onClick={(e)=>{
            if(e.target.closest("button, textarea, .upload-zone")) return;
            window.__nav("homework-detail",{title:`${h.subj} — ${h.chapter}`});
          }}>
            <div className="head">
              <div className="row">
                <div className="sub-ic" style={{background:h.color}}>{h.subj[0]}</div>
                <div>
                  <h4>{h.subj}</h4>
                  <div className="meta" style={{fontSize:12,color:"var(--ink-3)"}}>{h.chapter}</div>
                </div>
              </div>
              {h.urgent
                ? <span className="pill danger"><Ic.Clock size={11}/> {h.due}</span>
                : <span className="pill"><Ic.Cal size={11}/> {h.due}</span>}
            </div>
            <ul style={{margin:0,paddingLeft:18,color:"var(--ink-2)",fontSize:13}}>
              {h.tasks.map((t,k)=><li key={k} style={{marginBottom:4}}>{t}</li>)}
            </ul>
            {h.hasUpload && <div className="upload-zone"><Ic.Upload size={14}/> Tap to upload file</div>}
            {h.hasResponse && (
              <>
                <textarea className="input" rows={2} placeholder="Type your answer here…" />
                <button className="btn" style={{background:h.color, alignSelf:"flex-start"}}>Submit response</button>
              </>
            )}
            {h.hasCheck && (
              <div className="spread">
                <span className="muted" style={{fontSize:12}}>Mark as complete</span>
                <div style={{width:28,height:28,borderRadius:"50%",border:"1.5px solid var(--border)",display:"grid",placeItems:"center",cursor:"pointer"}}><Ic.Check size={14} stroke={2}/></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

// ============ SCHEDULE ============
function Schedule(){
  const days = ["Su","Mo","Tu","We","Th","Fr","Sa"];
  const grid = [];
  for(let i=0;i<5;i++) grid.push({d:27+i, dim:true});
  for(let i=1;i<=30;i++) grid.push({d:i});
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Your <em>Schedule</em></div>
          <div className="page-sub">November 2025 · 14 events this month</div>
        </div>
        <div className="row" style={{gap:10}}>
          <button className="btn ghost sm"><Ic.Filter size={14}/> Filter</button>
          <button className="btn" onClick={()=>window.__nav("add-event")} data-silent="true"><Ic.Plus size={14}/> Add event</button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1.1fr 1.4fr",gap:18}}>
        <div className="cal-wrap">
          <div className="cal-head">
            <div className="row" style={{gap:6}}>
              <button className="btn ghost sm" style={{padding:7,minWidth:32}}><Ic.ChevL size={14}/></button>
              <button className="btn ghost sm" style={{padding:7,minWidth:32}}><Ic.ChevR size={14}/></button>
            </div>
            <h3>November 2025</h3>
            <button className="btn outline sm">Today</button>
          </div>
          <div className="cal-grid">
            {days.map(d=><div key={d} className="dow">{d}</div>)}
            {grid.map((c,i)=>{
              const isToday = !c.dim && c.d===13;
              const hasEvent = !c.dim && [5,8,13,17,20,25,28].includes(c.d);
              return (
                <div key={i} className={"cal-day"+(c.dim?" dim":"")+(isToday?" today":"")+(hasEvent?" has-event":"")}>{c.d}</div>
              );
            })}
          </div>
          <div className="divider"></div>
          <div className="row" style={{gap:16,fontSize:12,color:"var(--ink-3)"}}>
            <span className="row" style={{gap:6}}><span style={{width:8,height:8,borderRadius:"50%",background:"var(--orange)"}}/>Class</span>
            <span className="row" style={{gap:6}}><span style={{width:8,height:8,borderRadius:"50%",background:"var(--danger)"}}/>Exam</span>
            <span className="row" style={{gap:6}}><span style={{width:8,height:8,borderRadius:"50%",background:"var(--success)"}}/>Event</span>
          </div>
        </div>
        <div>
          <div className="section-h" style={{margin:"4px 0 12px"}}><h2 style={{fontSize:16}}>Wednesday, Nov 13</h2><span className="muted" style={{fontSize:12}}>6 events</span></div>
          <div className="timeline">
            {SCHEDULE_TODAY.map((s,i)=>(
              <div key={i} className="timeline-row" style={{borderLeftColor:s.color}}>
                <div className="time">{s.time}<div className="dur">{s.dur}</div></div>
                <div>
                  <div className="title">{s.title} {s.live && <span className="pill danger" style={{marginLeft:8}}><span className="dot"></span>LIVE</span>}</div>
                  <div className="sub">{s.sub}</div>
                </div>
                <div>{!s.deadline && <button className="btn ghost sm">Open</button>}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// ============ RESULTS ============
function Results(){
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Results & <em>Grades</em></div>
          <div className="page-sub">Term: November 2025 · 8 subjects graded</div>
        </div>
        <button className="btn ghost"><Ic.Download size={14}/> Download report card</button>
      </div>
      <div className="cgpa-card" style={{marginBottom:20}}>
        <div className="cgpa-ring">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="8"/>
            <circle cx="60" cy="60" r="52" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round"
              strokeDasharray={`${(3.8/4)*326} 326`} transform="rotate(-90 60 60)"/>
            <text x="60" y="58" textAnchor="middle" fill="white" fontSize="30" fontWeight="700" fontFamily="Plus Jakarta Sans">3.8</text>
            <text x="60" y="76" textAnchor="middle" fill="white" fontSize="10" opacity=".75" letterSpacing="1">CGPA</text>
          </svg>
        </div>
        <div style={{position:"relative",zIndex:1,flex:1}}>
          <div className="tiny" style={{color:"rgba(255,255,255,.8)"}}>Current CGPA</div>
          <div style={{fontFamily:"var(--font-serif)",fontSize:42,letterSpacing:"-.01em",lineHeight:1.05,marginTop:6}}>Excellent standing</div>
          <div style={{opacity:.85,marginTop:6}}>You're in the top 12% of your grade this term. Keep going.</div>
          <div className="row" style={{gap:24,marginTop:18}}>
            <div><div style={{fontSize:20,fontWeight:700}}>12</div><div style={{fontSize:11,opacity:.8,textTransform:"uppercase",letterSpacing:".1em"}}>Subjects</div></div>
            <div><div style={{fontSize:20,fontWeight:700}}>94%</div><div style={{fontSize:11,opacity:.8,textTransform:"uppercase",letterSpacing:".1em"}}>Attendance</div></div>
            <div><div style={{fontSize:20,fontWeight:700}}>Nov</div><div style={{fontSize:11,opacity:.8,textTransform:"uppercase",letterSpacing:".1em"}}>Semester</div></div>
          </div>
        </div>
      </div>
      <div className="tabs" style={{marginBottom:16}}>
        {["All","Theory","Practical","Term Exams"].map((t,i)=>(
          <button key={t} className={"tab"+(i===0?" active":"")}>{t}</button>
        ))}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {COURSES.map(c=>(
          <div key={c.code} className="subj-row" style={{borderLeftColor:c.color,flexWrap:"wrap"}}>
            <div className="ic" style={{background:c.color}}>{subjIcon(c.code)}</div>
            <div className="body">
              <div className="row" style={{justifyContent:"space-between"}}>
                <div>
                  <div className="name">{c.name}</div>
                  <div className="teacher">{c.teacher} · {c.room}</div>
                </div>
                <div className="row" style={{gap:8}}>
                  <span className="grade-pill" style={{background: c.grade.startsWith("A")?"var(--success-soft)":"var(--warn-soft)", color: c.grade.startsWith("A")?"#15803D":"#92400E"}}>{c.grade}</span>
                  <span className="score">{c.score}<span style={{color:"var(--ink-3)",fontWeight:500,fontSize:13}}>/100</span></span>
                </div>
              </div>
              <div className="bar-wrap"><span style={{width:c.score+"%",background:c.color}}/></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ============ FEE PAYMENT (clean overview) ============
function Fees(){
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Fee <em>Payment</em></div>
          <div className="page-sub">Outstanding balance for the November 2025 billing cycle</div>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" data-toast="✓ Invoice downloaded as PDF"><Ic.Download size={14}/> Download invoice</button>
          <button className="btn ghost" data-toast="Opening payment history"><Ic.File size={14}/> Statement</button>
        </div>
      </div>

      {/* HERO — balance + prominent CTA */}
      <div className="fee-hero" style={{marginBottom:18}}>
        <div className="fee-hero-main">
          <div className="row" style={{gap:10}}>
            <span className="pill" style={{background:"rgba(255,255,255,.18)",color:"white",fontWeight:600}}><Ic.Clock size={11}/> Due in 17 days</span>
            <span className="pill" style={{background:"rgba(255,255,255,.18)",color:"white",fontWeight:600}}>Invoice #INV-2025-0092</span>
          </div>
          <div className="label">Total outstanding</div>
          <div className="amount">PKR 45,000</div>
          <div className="due">Due November 30, 2025 · Pay before to avoid PKR 1,500 late fee</div>
          <div className="breakdown">
            <div><span>Tuition</span><b>PKR 40,000</b></div>
            <div><span>Lab charges</span><b>PKR 3,500</b></div>
            <div><span>Library</span><b>PKR 1,500</b></div>
          </div>
        </div>
        <div className="fee-hero-cta">
          <button className="btn lg" style={{width:"100%",background:"white",color:"var(--primary-ink)"}}
            onClick={()=>window.__nav("pay-now",{amount:45000})} data-silent="true">
            <Ic.Lock size={14}/> Pay PKR 45,000 now
          </button>
          <div className="row" style={{gap:6,marginTop:8,justifyContent:"center",fontSize:11.5,color:"rgba(255,255,255,.85)"}}>
            <Ic.Shield size={12}/> 256-bit SSL · PCI compliant
          </div>
          <div style={{marginTop:14,borderTop:"1px solid rgba(255,255,255,.18)",paddingTop:14}}>
            <div style={{fontSize:11.5,letterSpacing:".08em",textTransform:"uppercase",opacity:.8,fontWeight:600,marginBottom:8}}>Accepted methods</div>
            <div className="row" style={{gap:6,flexWrap:"wrap"}}>
              <span className="fmpill"><Ic.Card size={12}/> Card</span>
              <span className="fmpill"><Ic.Bolt size={12}/> JazzCash</span>
              <span className="fmpill"><Ic.Bank size={12}/> Bank</span>
              <span className="fmpill"><Ic.Money size={12}/> Office</span>
            </div>
          </div>
        </div>
      </div>

      {/* TWO-COL: history + actions */}
      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:18}}>
        <div className="card flush">
          <div className="t-head">
            <h3>Payment history</h3>
            <div className="row" style={{gap:8}}>
              <span className="muted" style={{fontSize:12}}>Last 6 months</span>
              <button className="btn ghost sm" data-toast="Filter applied"><Ic.Filter size={12}/></button>
            </div>
          </div>
          <div>
            {[
              { d:"Oct 14, 2025", inv:"INV-2025-0091", m:"Card · Visa ••• 4242", a:"PKR 45,000", s:"Paid" },
              { d:"Sep 12, 2025", inv:"INV-2025-0090", m:"JazzCash · 0300****567",a:"PKR 45,000", s:"Paid" },
              { d:"Aug 15, 2025", inv:"INV-2025-0089", m:"Bank transfer · DIB",   a:"PKR 47,500", s:"Paid" },
              { d:"Jul 10, 2025", inv:"INV-2025-0088", m:"Card · Mastercard",      a:"PKR 45,000", s:"Paid" },
              { d:"Jun 12, 2025", inv:"INV-2025-0087", m:"Cash · Office",          a:"PKR 45,000", s:"Paid" },
              { d:"May 14, 2025", inv:"INV-2025-0086", m:"Card · Visa ••• 4242",   a:"PKR 50,000", s:"Paid" },
            ].map((t,i,arr)=>(
              <div key={i} className="spread" style={{padding:"14px 20px",borderBottom: i<arr.length-1?"1px solid var(--border-soft)":"none"}}>
                <div className="row" style={{gap:12,flex:1,minWidth:0}}>
                  <div style={{width:34,height:34,borderRadius:9,background:"var(--success-soft)",color:"var(--success)",display:"grid",placeItems:"center",flexShrink:0}}><Ic.Check size={14} stroke={2.5}/></div>
                  <div style={{minWidth:0}}>
                    <div style={{fontWeight:600,fontSize:13}}>#{t.inv}</div>
                    <div className="muted" style={{fontSize:11.5,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.d} · {t.m}</div>
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontWeight:700,fontSize:13.5}}>{t.a}</div>
                  <button className="link" style={{color:"var(--primary)",fontSize:11.5,fontWeight:600,background:"none",border:"none",cursor:"pointer",padding:0}} data-toast="Opening receipt">Receipt</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-h">Quick actions</div>
            <div className="divider"/>
            {[
              { ic:<Ic.Bolt/>,    c:"var(--primary)", t:"Set up auto-pay",        d:"Charge card monthly · Save 5%" },
              { ic:<Ic.Star/>,    c:"#F59E0B",        t:"Apply for scholarship",  d:"Merit-based · Form due Nov 30" },
              { ic:<Ic.Cal/>,     c:"#10B981",        t:"Request a payment plan", d:"Split into 3 instalments" },
              { ic:<Ic.Chat/>,    c:"#EC4899",        t:"Contact finance office", d:"Mon–Fri · 8 AM to 4 PM" },
            ].map((a,i,arr)=>(
              <div key={i} className="list-row" style={{border:"none",padding:"10px 0",borderBottom:i<arr.length-1?"1px solid var(--border-soft)":"none",cursor:"pointer"}} data-toast={"✓ "+a.t+" opened"}>
                <div className="ic" style={{background:a.c+"22",color:a.c}}>{a.ic}</div>
                <div className="body"><div className="title">{a.t}</div><div className="desc">{a.d}</div></div>
                <Ic.ChevR className="chev" size={16}/>
              </div>
            ))}
          </div>

          <div className="card" style={{marginTop:14}}>
            <div className="row" style={{gap:10}}>
              <div style={{width:34,height:34,borderRadius:9,background:"var(--primary-soft)",color:"var(--primary)",display:"grid",placeItems:"center",flexShrink:0}}><Ic.Shield size={16}/></div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600,fontSize:13}}>Need help with payment?</div>
                <div className="muted" style={{fontSize:12,marginTop:3,lineHeight:1.5}}>Our finance team can answer questions about fees, invoices, and refunds. Average response time under 2 hours.</div>
                <button className="btn ghost sm" style={{marginTop:10}} data-toast="Opening support chat"><Ic.Chat size={12}/> Chat with finance</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ============ CHAT ============
function Chat(){
  const [active,setActive] = useState(1);
  const [text,setText] = useState("");
  const [msgs,setMsgs] = useState(MESSAGES);
  const send = () => {
    if(!text.trim()) return;
    const time = new Date().toLocaleTimeString([], {hour:"numeric", minute:"2-digit"});
    setMsgs(m=>[...m, { from:"me", text:text.trim(), time }]);
    setText("");
  };
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Messages</div>
          <div className="page-sub">2 unread · 5 conversations</div>
        </div>
        <button className="btn" onClick={()=>window.__nav("new-message")} data-silent="true"><Ic.Plus size={14}/> New message</button>
      </div>
      <div className="chat-shell">
        <div className="chat-list">
          <div className="ch-head"><h3>Inbox</h3></div>
          <div className="ch-search">
            <div className="search" style={{background:"var(--surface-2)",border:"1px solid transparent",borderRadius:10,padding:"8px 12px",display:"flex",alignItems:"center",gap:8,color:"var(--ink-3)",fontSize:12.5}}>
              <Ic.Search size={14}/> <input style={{border:"none",outline:"none",background:"transparent",flex:1}} placeholder="Search messages…"/>
            </div>
          </div>
          <div className="ch-items">
            {CHATS.map(c=>(
              <div key={c.id} className={"chat-row"+(active===c.id?" active":"")} onClick={()=>setActive(c.id)}>
                <div className="av">
                  <div className="avatar" style={{background:c.color}}>{c.initials}</div>
                  {c.online && <span className="online"></span>}
                </div>
                <div className="meta">
                  <div className="top"><span className="name">{c.name}</span><span className="time">{c.time}</span></div>
                  <div className="row"><span className="preview" style={{flex:1}}>{c.preview}</span>{c.unread && <span className="badge">{c.unread}</span>}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="chat-pane">
          <div className="ch-top">
            <div className="avatar" style={{background:"#6366F1",width:36,height:36}}>DC</div>
            <div>
              <div style={{fontWeight:700,fontSize:14}}>Dr. David Chen</div>
              <div style={{fontSize:11.5,color:"var(--success)",fontWeight:600}}>● Online</div>
            </div>
            <div style={{marginLeft:"auto"}} className="row">
              <button className="topbar icon-btn" style={{position:"relative"}}><Ic.Phone/></button>
              <button className="topbar icon-btn" style={{position:"relative"}}><Ic.Video/></button>
            </div>
          </div>
          <div className="ch-msgs">
            <div className="day-sep">Today, 10:42 AM</div>
            {msgs.map((m,i)=>(
              <div key={i} className={"bubble "+(m.from==="me"?"me":"them")}>
                {m.text}
                <div className="ts">{m.time}</div>
              </div>
            ))}
            <div className="bubble them" style={{padding:"10px 14px"}}>
              <span style={{display:"inline-flex",gap:4}}>
                <span className="typing-dot"></span><span className="typing-dot"></span><span className="typing-dot"></span>
              </span>
            </div>
          </div>
          <div className="ch-input">
            <input placeholder="Type a message…" value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")send();}}/>
            <button className="send" onClick={send} data-silent="true" aria-label="Send"><Ic.Send/></button>
          </div>
        </div>
      </div>
      <style>{`
        .typing-dot{width:7px;height:7px;background:var(--ink-4);border-radius:50%;animation:bounce 1.2s infinite ease-in-out}
        .typing-dot:nth-child(2){animation-delay:.15s}
        .typing-dot:nth-child(3){animation-delay:.3s}
        @keyframes bounce{0%,80%,100%{transform:scale(.7);opacity:.4}40%{transform:scale(1);opacity:1}}
      `}</style>
    </>
  );
}

// ============ LIBRARY ============
function Library(){
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Resource <em>Library</em></div>
          <div className="page-sub">Notes, past papers, PDFs and lectures</div>
        </div>
        <div className="row" style={{gap:8}}>
          <div className="topbar" style={{padding:0,background:"transparent",border:"none"}}>
            <div className="search" style={{background:"white",border:"1px solid var(--border)"}}>
              <Ic.Search size={14}/> <input placeholder="Search notes, papers, videos…"/>
            </div>
          </div>
          {(window.__role==="teacher" || window.__role==="admin") && (
            <button className="btn" onClick={()=>window.__nav("upload-resource")} data-silent="true"><Ic.Upload size={14}/> Upload resource</button>
          )}
        </div>
      </div>
      <div className="tabs" style={{marginBottom:18}}>
        {["All","Notes","Past Papers","PDFs","Videos","Saved"].map((t,i)=>(
          <button key={t} className={"tab"+(i===0?" active":"")}>{t}</button>
        ))}
      </div>
      {RESOURCES.map((g,gi)=>(
        <div key={gi} style={{marginBottom:24}}>
          <div className="section-h" style={{margin:"4px 0 10px"}}><h2 style={{fontSize:15}}>{g.subj}</h2><a className="link" href="#">View all →</a></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))",gap:12}}>
            {g.items.map((r,i)=>(
              <div key={i} className="card" style={{padding:16,display:"flex",flexDirection:"column",gap:10,cursor:"pointer"}} onClick={()=>window.__nav("resource",{title:r.title})}>
                <div className="row" style={{justifyContent:"space-between"}}>
                  <div style={{width:38,height:38,borderRadius:9,background:r.color,color:"white",display:"grid",placeItems:"center",fontWeight:800,fontSize:11}}>{r.type}</div>
                  <button style={{color:"var(--ink-3)"}} data-silent="true" onClick={(e)=>e.stopPropagation()}><Ic.Download size={15}/></button>
                </div>
                <div>
                  <div style={{fontWeight:600,fontSize:13.5}}>{r.title}</div>
                  <div className="muted" style={{fontSize:11.5,marginTop:2}}>{r.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

// ============ PROFILE ============
function Profile(){
  const [notif,setNotif] = useState(true);
  const [dark,setDark] = useState(false);
  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">My <em>Profile</em></div>
          <div className="page-sub">Account, preferences and security</div>
        </div>
        <button className="btn" onClick={()=>window.__nav("edit-profile")} data-silent="true"><Ic.Edit size={14}/> Edit profile</button>
      </div>

      <div className="profile-hero">
        <div className="big-av">AG</div>
        <div style={{position:"relative",zIndex:1}}>
          <h2>Amelia Grace</h2>
          <div style={{opacity:.85,marginTop:4}}>Student · Grade 9 · Section A · ID #12345678</div>
          <div className="profile-stats">
            <div className="profile-stat"><div className="v">3.8</div><div className="l">CGPA</div></div>
            <div className="profile-stat"><div className="v">94%</div><div className="l">Attendance</div></div>
            <div className="profile-stat"><div className="v">12</div><div className="l">Subjects</div></div>
            <div className="profile-stat"><div className="v">A+</div><div className="l">Standing</div></div>
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginTop:18}}>
        <div className="card">
          <div className="card-h">Personal information</div>
          <div className="divider"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Field label="Full name" value="Amelia Grace"/>
            <Field label="Date of birth" value="20 July 2010"/>
            <Field label="Email" value="amelia.grace@lyceum.edu"/>
            <Field label="Phone" value="+1 555 0192"/>
            <Field label="Parent / Guardian" value="Mr. James Grace"/>
            <Field label="Emergency contact" value="+92 321 9876543"/>
          </div>
        </div>

        <div className="card">
          <div className="card-h">Settings</div>
          <div className="divider"/>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            <div className="list-row" style={{border:"none",padding:"10px 0",cursor:"pointer"}} onClick={()=>window.__nav("change-password")}>
              <div className="ic" style={{background:"#FEE9E2",color:"var(--orange)"}}><Ic.Lock/></div>
              <div className="body"><div className="title">Change password</div><div className="desc">Last changed 3 months ago</div></div>
              <Ic.ChevR className="chev" size={16}/>
            </div>
            <div className="list-row" style={{border:"none",padding:"10px 0",cursor:"pointer"}} onClick={()=>window.__nav("notifications-all")}>
              <div className="ic" style={{background:"var(--primary-soft)",color:"var(--primary)"}}><Ic.Bell/></div>
              <div className="body"><div className="title">Notifications</div><div className="desc">Email, push, alerts</div></div>
              <div className={"toggle"+(notif?" on":"")} onClick={(e)=>{e.stopPropagation();setNotif(!notif);}}></div>
            </div>
            <div className="list-row" style={{border:"none",padding:"10px 0",cursor:"pointer"}} onClick={()=>window.__nav("settings")}>
              <div className="ic" style={{background:"#DCFCE7",color:"#15803D"}}><Ic.Globe/></div>
              <div className="body"><div className="title">Language</div><div className="desc">English (United States)</div></div>
              <Ic.ChevR className="chev" size={16}/>
            </div>
            <div className="list-row" style={{border:"none",padding:"10px 0",cursor:"pointer"}} onClick={()=>window.__nav("settings")}>
              <div className="ic" style={{background:"#FEF3C7",color:"#B45309"}}><Ic.Star/></div>
              <div className="body"><div className="title">Dark mode</div><div className="desc">Switch theme</div></div>
              <div className={"toggle"+(dark?" on":"")} onClick={(e)=>{e.stopPropagation();setDark(!dark);}}></div>
            </div>
            <div className="list-row" style={{border:"none",padding:"10px 0",cursor:"pointer"}} data-toast="Signed out — see you soon!">
              <div className="ic" style={{background:"#FCE7F3",color:"var(--pink)"}}><Ic.LogOut/></div>
              <div className="body"><div className="title" style={{color:"var(--danger)"}}>Log out</div><div className="desc">You'll need to sign in again</div></div>
              <Ic.ChevR className="chev" size={16}/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Field({label,value}){
  return (
    <div>
      <div className="tiny" style={{marginBottom:4,fontSize:10.5}}>{label}</div>
      <div className="input dim" style={{display:"flex",alignItems:"center"}}>{value}</div>
    </div>
  );
}

// ============ LOGIN ============
function Login({onLogin, onSignUp, onForgot}){
  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="row" style={{gap:12,position:"relative",zIndex:1}}>
          <div style={{width:56,height:56,borderRadius:12,background:"white",display:"grid",placeItems:"center",padding:6,boxShadow:"0 6px 18px -6px rgba(0,0,0,.3)"}}>
            <img src={(window.__resources&&window.__resources.logo)||"logo.png"} alt="British Lyceum" style={{width:"100%",height:"100%",objectFit:"contain"}}/>
          </div>
          <div>
            <div style={{fontWeight:700,fontSize:17,letterSpacing:"-.01em"}}>British Lyceum</div>
            <div style={{fontSize:10.5,letterSpacing:".14em",textTransform:"uppercase",opacity:.85,fontWeight:600}}>Student Portal</div>
          </div>
        </div>
        <div style={{position:"relative",zIndex:1}}>
          <h1>Learn.<br/><em>Grow.</em><br/>Excel.</h1>
          <p style={{marginTop:18}}>Your complete academic companion. Track classes, assignments, results and stay ahead — all in one place.</p>
        </div>
        <div style={{position:"relative",zIndex:1,fontSize:12,opacity:.7}}>
          © 2025 Lyceum School District · v3.2
        </div>
      </div>
      <div className="auth-card-wrap">
        <div className="auth-card">
          <span className="label">Welcome back</span>
          <h2>Sign in to your account</h2>
          <div className="lead">Good to see you again, please log in to continue.</div>
          <div className="input-wrap"><Ic.Mail/><input className="input" placeholder="Email address" defaultValue="amelia.grace@lyceum.edu"/></div>
          <div className="input-wrap"><Ic.Lock/><input className="input" type="password" placeholder="Password" defaultValue="••••••••••"/></div>
          <div className="row-end"><button className="link" style={{color:"var(--primary)",fontSize:12.5,fontWeight:600}} onClick={onForgot} data-silent="true">Forgot password?</button></div>
          <button className="btn lg" style={{width:"100%"}} onClick={onLogin} data-silent="true">Sign in</button>
          <div className="or">or continue with</div>
          <div className="social-row">
            <button className="social-btn"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.3-.9 2.4-2 3.1v2.6h3.2c1.9-1.7 3-4.3 3-7.5z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.6c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3.1v2.6C4.7 19.9 8.1 22 12 22z"/><path fill="#FBBC05" d="M6.4 13.8C6.2 13.2 6 12.6 6 12s.1-1.2.4-1.8V7.6H3.1C2.4 9 2 10.4 2 12s.4 3 1.1 4.4l3.3-2.6z"/><path fill="#EA4335" d="M12 5.8c1.5 0 2.8.5 3.8 1.5l2.8-2.8C16.9 2.8 14.7 2 12 2 8.1 2 4.7 4.1 3.1 7.6l3.3 2.6c.8-2.4 3-4.4 5.6-4.4z"/></svg></button>
            <button className="social-btn"><svg viewBox="0 0 24 24" width="16" height="16" fill="#000"><path d="M18.244 2H21l-6.522 7.45L22 22h-6.063l-4.74-6.197L5.69 22H3l6.97-7.961L2 2h6.207l4.293 5.69L18.244 2zm-1.061 18.5h1.679L7.92 3.4H6.118l11.065 17.1z"/></svg></button>
            <button className="social-btn"><svg viewBox="0 0 24 24" width="18" height="18" fill="#1877F2"><path d="M24 12c0-6.6-5.4-12-12-12S0 5.4 0 12c0 6 4.4 11 10.1 11.9V15.5h-3v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4C19.6 23 24 18 24 12z"/></svg></button>
            <button className="social-btn"><svg viewBox="0 0 24 24" width="18" height="18" fill="#000"><path d="M17.5 12.5c0-2.8 2.3-4.1 2.4-4.2-1.3-1.9-3.4-2.2-4.1-2.2-1.7-.2-3.4 1-4.3 1-.9 0-2.3-1-3.7-1-1.9 0-3.7 1.1-4.7 2.8-2 3.5-.5 8.7 1.4 11.5 1 1.4 2 2.9 3.5 2.9 1.4-.1 1.9-.9 3.6-.9 1.7 0 2.2.9 3.7.9 1.5 0 2.5-1.4 3.4-2.8 1-1.6 1.5-3.2 1.5-3.3-.1 0-2.9-1.1-2.9-4.3zM14.7 4.3c.8-.9 1.3-2.2 1.1-3.5-1.1.1-2.4.8-3.2 1.6-.7.8-1.3 2-1.1 3.3 1.2.1 2.4-.6 3.2-1.4z"/></svg></button>
          </div>
          <div style={{textAlign:"center",marginTop:24,fontSize:12.5,color:"var(--ink-3)"}}>Don't have an account? <button className="link" style={{color:"var(--primary)",fontWeight:600}} onClick={onSignUp} data-silent="true">Sign up →</button></div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Dashboard, Courses, Homework, Schedule, Results, Fees, Chat, Library, Profile, Login });
