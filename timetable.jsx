// Admin · Weekly Class Timetable builder
// Recurring weekly grid per class/section · subject + assigned teacher · holidays · conflict flags
// Editable schedule structure (period times/count, breaks) · copy a class's timetable to others
// (useState/useEffect available from shared scope)

// ---------- Reference data ----------
const TT_CLASSES = ["Grade 6-A","Grade 7-A","Grade 8-A","Grade 8-B","Grade 9-A","Grade 9-B","Grade 10-A"];

const TT_SUBJECTS = [
  { name:"Physics",          color:"#6366F1" },
  { name:"Mathematics",      color:"#0EA5A4" },
  { name:"Chemistry",        color:"#F59E0B" },
  { name:"Biology",          color:"#10B981" },
  { name:"English",          color:"#EC4899" },
  { name:"Computer Science", color:"#8B5CF6" },
  { name:"History",          color:"#F97316" },
  { name:"Islamiat",         color:"#0284C7" },
];
const TT_SUBJ_COLOR = Object.fromEntries(TT_SUBJECTS.map(s=>[s.name,s.color]));

const TT_TEACHERS = [
  { id:"t1", name:"Dr. David Chen",    subject:"Physics",          initials:"DC", color:"#6366F1" },
  { id:"t2", name:"Ms. Sara Ahmed",    subject:"Mathematics",      initials:"SA", color:"#0EA5A4" },
  { id:"t3", name:"Mr. Bilal Khan",    subject:"Chemistry",        initials:"BK", color:"#F59E0B" },
  { id:"t4", name:"Dr. Ayesha Malik",  subject:"Biology",          initials:"AM", color:"#10B981" },
  { id:"t5", name:"Ms. Hina Raza",     subject:"English",          initials:"HR", color:"#EC4899" },
  { id:"t6", name:"Mr. Omar Farooq",   subject:"Computer Science", initials:"OF", color:"#8B5CF6" },
  { id:"t7", name:"Mr. Tariq Mehmood", subject:"History",          initials:"TM", color:"#F97316" },
  { id:"t8", name:"Mufti Saad Raza",   subject:"Islamiat",         initials:"MS", color:"#0284C7" },
];
const TT_TEACHER = Object.fromEntries(TT_TEACHERS.map(t=>[t.id,t]));

const TT_DAYS = [
  { k:"mon", label:"Monday",    short:"Mon" },
  { k:"tue", label:"Tuesday",   short:"Tue" },
  { k:"wed", label:"Wednesday", short:"Wed" },
  { k:"thu", label:"Thursday",  short:"Thu" },
  { k:"fri", label:"Friday",    short:"Fri" },
  { k:"sat", label:"Saturday",  short:"Sat" },
  { k:"sun", label:"Sunday",    short:"Sun" },
];

// ---------- Default schedule structure (the school "bell schedule") ----------
function ttDefaultStructure(){
  return [
    { id:"p1", type:"period", start:"08:00", end:"08:45" },
    { id:"p2", type:"period", start:"08:45", end:"09:30" },
    { id:"b1", type:"break",  label:"Morning Break", start:"09:30", end:"09:45" },
    { id:"p3", type:"period", start:"09:45", end:"10:30" },
    { id:"p4", type:"period", start:"10:30", end:"11:15" },
    { id:"p5", type:"period", start:"11:15", end:"12:00" },
    { id:"b2", type:"break",  label:"Lunch & Prayer", start:"12:00", end:"12:45" },
    { id:"p6", type:"period", start:"12:45", end:"13:30" },
    { id:"p7", type:"period", start:"13:30", end:"14:15" },
    { id:"p8", type:"period", start:"14:15", end:"15:00" },
  ];
}
const ttTime = (r)=> `${r.start} – ${r.end}`;
let ttIdSeq = 0;
const ttNewId = (pfx)=> pfx + "_" + Date.now().toString(36) + (ttIdSeq++).toString(36);

// ---------- Seed timetable (keyed by period id) ----------
function ttSeed(){
  const mk = (subject, teacherId) => ({ subject, teacherId });
  return {
    "Grade 9-A": {
      mon:{p1:mk("Physics","t1"),p2:mk("Mathematics","t2"),p3:mk("English","t5"),p4:mk("Chemistry","t3"),p5:mk("Computer Science","t6"),p6:mk("Biology","t4"),p7:mk("History","t7")},
      tue:{p1:mk("Mathematics","t2"),p2:mk("Physics","t1"),p3:mk("Biology","t4"),p4:mk("English","t5"),p5:mk("Islamiat","t8"),p6:mk("Chemistry","t3")},
      wed:{p1:mk("Chemistry","t3"),p2:mk("English","t5"),p3:mk("Physics","t1"),p4:mk("Mathematics","t2"),p5:mk("Computer Science","t6"),p6:mk("History","t7"),p7:mk("Biology","t4")},
      thu:{p1:mk("Biology","t4"),p2:mk("Islamiat","t8"),p3:mk("Mathematics","t2"),p4:mk("Physics","t1"),p5:mk("English","t5"),p6:mk("Chemistry","t3")},
      fri:{p1:mk("English","t5"),p2:mk("Computer Science","t6"),p3:mk("Chemistry","t3"),p4:mk("Biology","t4"),p5:mk("Mathematics","t2")},
    },
    // Grade 9-B partially filled — Dr. Chen also at Monday P1 → conflict with 9-A
    "Grade 9-B": {
      mon:{p1:mk("Physics","t1"),p2:mk("English","t5"),p3:mk("Mathematics","t2")},
      tue:{p1:mk("Chemistry","t3"),p2:mk("Biology","t4")},
      wed:{p1:mk("Mathematics","t2"),p2:mk("Physics","t1")},
    },
    "Grade 10-A": {
      mon:{p1:mk("Mathematics","t2"),p2:mk("Chemistry","t3")},
      wed:{p3:mk("Physics","t1")},
    },
  };
}

function ttNextMonday(){
  const d = new Date();
  const day = d.getDay();
  const add = ((8 - day) % 7) || 7;
  d.setDate(d.getDate() + add);
  return d;
}
function ttFmt(d){
  return d.toLocaleDateString("en-GB", { weekday:"short", day:"numeric", month:"short", year:"numeric" });
}

const TT_KEY = "blis_timetable_v3";
function ttLoad(){
  try{
    const raw = localStorage.getItem(TT_KEY);
    if(raw){ const s = JSON.parse(raw); if(s && s.structure){ s.dayOff = s.dayOff || {}; if(!("sun" in s.dayOff)) s.dayOff.sun = true; return s; } }
  }catch(e){}
  return {
    structure: ttDefaultStructure(),
    timetable: ttSeed(),
    holidays: [
      { name:"Mid-Term Break", date:"2025-11-21" },
      { name:"Founders' Day",  date:"2025-12-05" },
    ],
    dayOff: { sat:true, sun:true },
    publishedAt: null,
    effectiveFrom: ttNextMonday().toISOString().slice(0,10),
  };
}

// ---------- Conflict helper (keyed by period id) ----------
function ttConflict(timetable, classId, dayKey, pid, teacherId){
  if(!teacherId) return null;
  for(const cid in timetable){
    if(cid===classId) continue;
    const slot = timetable[cid] && timetable[cid][dayKey] && timetable[cid][dayKey][pid];
    if(slot && slot.teacherId===teacherId) return cid;
  }
  return null;
}

// ============ MAIN SCREEN ============
function AdminTimetable(){
  const [store, setStore] = useState(ttLoad);
  const [classId, setClassId] = useState("Grade 9-A");
  const [editing, setEditing] = useState(null);     // {dayKey, pid, num, x, y}
  const [mDay, setMDay] = useState("mon");           // selected day on mobile view
  const [showStruct, setShowStruct] = useState(false);
  const [showCopy, setShowCopy] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(()=>{ try{ localStorage.setItem(TT_KEY, JSON.stringify(store)); }catch(e){} }, [store]);

  const { structure, timetable, holidays, dayOff } = store;
  const classGrid = timetable[classId] || {};

  // period numbering map (display P1..Pn from order)
  const periodNum = {};
  let pc = 0;
  structure.forEach(r=>{ if(r.type==="period"){ pc++; periodNum[r.id] = pc; } });
  const slots = structure.filter(r=>r.type==="period");
  const breaks = structure.filter(r=>r.type==="break");

  // derived counts
  let filled = 0, conflicts = 0;
  TT_DAYS.forEach(d=>{
    if(dayOff[d.k]) return;
    slots.forEach(p=>{
      const slot = classGrid[d.k] && classGrid[d.k][p.id];
      if(slot && slot.subject){ filled++; if(ttConflict(timetable, classId, d.k, p.id, slot.teacherId)) conflicts++; }
    });
  });
  const activeDays = TT_DAYS.filter(d=>!dayOff[d.k]).length;
  const totalSlots = activeDays * slots.length;
  const teacherSet = new Set();
  Object.values(classGrid).forEach(day=>Object.values(day||{}).forEach(s=>s.teacherId&&teacherSet.add(s.teacherId)));

  const setSlot = (dayKey, pid, value)=>{
    setStore(s=>{
      const tt = JSON.parse(JSON.stringify(s.timetable));
      tt[classId] = tt[classId] || {};
      tt[classId][dayKey] = tt[classId][dayKey] || {};
      if(value) tt[classId][dayKey][pid] = value;
      else delete tt[classId][dayKey][pid];
      return { ...s, timetable: tt };
    });
    setDirty(true);
  };
  const toggleDayOff = (dayKey)=>{
    setStore(s=>({ ...s, dayOff: { ...s.dayOff, [dayKey]: !s.dayOff[dayKey] } }));
    setDirty(true);
  };
  const addHoliday = (h)=>{ setStore(s=>({ ...s, holidays:[...s.holidays, h].sort((a,b)=>a.date.localeCompare(b.date)) })); setDirty(true); };
  const removeHoliday = (i)=>{ setStore(s=>({ ...s, holidays:s.holidays.filter((_,j)=>j!==i) })); setDirty(true); };

  // ---- structure mutations (school-wide bell schedule) ----
  const setStructure = (next)=>{ setStore(s=>({ ...s, structure: typeof next==="function"?next(s.structure):next })); setDirty(true); };
  const purgePeriodData = (pid)=>{
    setStore(s=>{
      const tt = JSON.parse(JSON.stringify(s.timetable));
      for(const c in tt) for(const d in tt[c]) delete tt[c][d][pid];
      return { ...s, timetable: tt };
    });
  };

  // ---- copy current class's timetable to others ----
  const copyToClasses = (targets)=>{
    setStore(s=>{
      const tt = JSON.parse(JSON.stringify(s.timetable));
      const src = tt[classId] || {};
      targets.forEach(t=>{ tt[t] = JSON.parse(JSON.stringify(src)); });
      return { ...s, timetable: tt };
    });
    setDirty(true);
    window.toast && window.toast(`✓ Copied ${classId} timetable to ${targets.length} class${targets.length>1?"es":""}`);
  };

  const publish = ()=>{
    setStore(s=>({ ...s, publishedAt: new Date().toISOString() }));
    setDirty(false);
    window.toast && window.toast("✓ Timetable published — repeats every week until changed");
  };

  const openCell = (e, dayKey, pid, num)=>{
    if(dayOff[dayKey]) return;
    const r = e.currentTarget.getBoundingClientRect();
    let x = r.left, y = r.bottom + 6;
    const pw = 300, ph = 360;
    if(x + pw > window.innerWidth - 12) x = window.innerWidth - pw - 12;
    if(y + ph > window.innerHeight - 12) y = Math.max(12, r.top - ph - 6);
    setEditing({ dayKey, pid, num, x, y });
  };

  const effDate = store.effectiveFrom ? ttFmt(new Date(store.effectiveFrom+"T00:00:00")) : "—";

  return (
    <>
      <div className="page-head">
        <div>
          <div className="page-title">Class <em>Timetable</em></div>
          <div className="page-sub">Set the weekly schedule once — it repeats every week until you change it or add a holiday.</div>
        </div>
        <div className="row" style={{gap:8}}>
          <button className="btn ghost" data-toast="Timetable exported as PDF"><Ic.Download size={14}/> Export</button>
          <button className="btn" onClick={publish} data-silent="true">
            {dirty ? <><Ic.Upload size={14}/> Publish changes</> : <><Ic.Check size={14}/> Published</>}
          </button>
        </div>
      </div>

      {/* Active / recurring banner */}
      <div className="tt-banner">
        <div className="tt-banner-ic"><Ic.Repeat size={18}/></div>
        <div style={{flex:1,minWidth:0}}>
          <div className="row" style={{gap:8,flexWrap:"wrap"}}>
            <span style={{fontWeight:700,fontSize:14}}>Active weekly timetable</span>
            {dirty
              ? <span className="pill warn" style={{fontSize:10.5}}>Unpublished changes</span>
              : <span className="pill success" style={{fontSize:10.5}}><Ic.Check size={10}/> Published</span>}
          </div>
          <div className="muted" style={{fontSize:12.5,marginTop:2}}>
            Repeats every week · Effective from <b style={{color:"var(--ink-2)"}}>{effDate}</b>
            {store.publishedAt && <> · Last published {new Date(store.publishedAt).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</>}
          </div>
        </div>
        <div className="tt-class-pick">
          <label className="tiny" style={{display:"block",marginBottom:5,fontSize:10.5}}>Editing timetable for</label>
          <div className="row" style={{gap:8}}>
            <div className="tt-select-wrap">
              <Ic.Cap size={15}/>
              <select value={classId} onChange={e=>{setClassId(e.target.value); setEditing(null);}}>
                {TT_CLASSES.map(c=><option key={c} value={c}>{c}</option>)}
              </select>
              <Ic.ChevD size={15}/>
            </div>
            <button className="btn ghost sm" onClick={()=>setShowCopy(true)} data-silent="true" title="Copy this class's timetable to other classes">
              <Ic.Copy size={13}/> Copy to…
            </button>
          </div>
        </div>
      </div>

      {/* Summary chips */}
      <div className="tt-stats">
        <TtStat ic={<Ic.Grid/>}  v={filled+"/"+totalSlots} l="Periods filled" c="var(--primary)"/>
        <TtStat ic={<Ic.User/>}  v={teacherSet.size}        l="Teachers assigned" c="#10B981"/>
        <TtStat ic={<Ic.Clock/>} v={totalSlots-filled}      l="Free slots" c="#F59E0B"/>
        <TtStat ic={<Ic.Warn/>}  v={conflicts}              l="Teacher clashes" c={conflicts?"var(--danger)":"var(--ink-3)"} alert={conflicts>0}/>
      </div>

      <div className="tt-layout">
        {/* GRID (desktop) */}
        <div className="tt-grid-card tt-desktop-grid">
          <div className="tt-grid-toolbar">
            <div>
              <div className="tt-grid-title">Weekly grid</div>
              <div className="muted" style={{fontSize:11.5}}>{slots.length} periods · {breaks.length} breaks · {activeDays} teaching days</div>
            </div>
            <button className="btn ghost sm" onClick={()=>setShowStruct(true)} data-silent="true">
              <Ic.Sliders size={14}/> Edit schedule
            </button>
          </div>
          <div className="tt-grid" style={{gridTemplateColumns:`92px repeat(${TT_DAYS.length}, minmax(118px,1fr))`}}>
            {/* header */}
            <div className="tt-corner">Period</div>
            {TT_DAYS.map(d=>(
              <div key={d.k} className={"tt-dayhead"+(dayOff[d.k]?" off":"")}>
                <span>{d.short}</span>
                <button className="tt-dayoff-btn" onClick={()=>toggleDayOff(d.k)} data-silent="true"
                  title={dayOff[d.k]?"Turn classes on":"Mark day off"}>
                  {dayOff[d.k] ? "Day off" : "Mark off"}
                </button>
              </div>
            ))}

            {/* rows */}
            {structure.map((p)=>{
              if(p.type==="break"){
                return (
                  <div key={p.id} className="tt-break" style={{gridColumn:"1 / -1"}}>
                    <Ic.Coffee size={13}/> {p.label}<span className="tt-break-time">{ttTime(p)}</span>
                  </div>
                );
              }
              return (
                <React.Fragment key={p.id}>
                  <div className="tt-plabel">
                    <span className="tt-pn">P{periodNum[p.id]}</span>
                    <span className="tt-pt">{ttTime(p)}</span>
                  </div>
                  {TT_DAYS.map(d=>{
                    if(dayOff[d.k]){
                      return <div key={d.k} className="tt-cell off"><span className="tt-off-text">No classes</span></div>;
                    }
                    const slot = classGrid[d.k] && classGrid[d.k][p.id];
                    if(slot && slot.subject){
                      const color = TT_SUBJ_COLOR[slot.subject] || "var(--primary)";
                      const t = TT_TEACHER[slot.teacherId];
                      const clashWith = ttConflict(timetable, classId, d.k, p.id, slot.teacherId);
                      return (
                        <button key={d.k} className={"tt-cell filled"+(clashWith?" clash":"")} data-silent="true"
                          style={{ "--sc":color, background:color+"14", borderColor:color+"44" }}
                          onClick={(e)=>openCell(e,d.k,p.id,periodNum[p.id])}>
                          {clashWith && <span className="tt-clash-badge" title={"Also teaching "+clashWith+" this slot"}><Ic.Warn size={11}/></span>}
                          <span className="tt-subj" style={{color}}>{slot.subject}</span>
                          {t && (
                            <span className="tt-teacher">
                              <span className="tt-tav" style={{background:t.color}}>{t.initials}</span>
                              <span className="tt-tn">{t.name.replace(/^(Dr\.|Mr\.|Ms\.|Mufti) /,"")}</span>
                            </span>
                          )}
                        </button>
                      );
                    }
                    return (
                      <button key={d.k} className="tt-cell empty" onClick={(e)=>openCell(e,d.k,p.id,periodNum[p.id])} data-silent="true">
                        <span className="tt-add"><Ic.Plus size={13}/> Add</span>
                      </button>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* MOBILE day-view */}
        <div className="tt-daycard tt-mobile-grid">
          <div className="tt-grid-toolbar">
            <div>
              <div className="tt-grid-title">Weekly grid</div>
              <div className="muted" style={{fontSize:11.5}}>{slots.length} periods · {activeDays} teaching days</div>
            </div>
            <button className="btn ghost sm" onClick={()=>setShowStruct(true)} data-silent="true">
              <Ic.Sliders size={14}/> Edit
            </button>
          </div>
          <div className="tt-daytabs">
            {TT_DAYS.map(d=>(
              <button key={d.k} className={"tt-daytab"+(mDay===d.k?" active":"")+(dayOff[d.k]?" off":"")}
                onClick={()=>setMDay(d.k)} data-silent="true">
                {d.short}{dayOff[d.k] && <span className="tt-daytab-dot"/>}
              </button>
            ))}
          </div>
          {dayOff[mDay] ? (
            <div className="tt-day-empty">
              <div className="tt-day-empty-ic"><Ic.Sun size={24}/></div>
              <div className="tt-day-empty-t">No classes on {TT_DAYS.find(d=>d.k===mDay).label}</div>
              <div className="muted" style={{fontSize:12.5}}>This day is marked off.</div>
              <button className="btn sm" onClick={()=>toggleDayOff(mDay)} data-silent="true"><Ic.Check size={13}/> Turn classes on</button>
            </div>
          ) : (
            <div className="tt-daylist">
              {structure.map(p=>{
                if(p.type==="break"){
                  return <div key={p.id} className="tt-dl-break"><Ic.Coffee size={13}/> {p.label} <span>{ttTime(p)}</span></div>;
                }
                const num = periodNum[p.id];
                const slot = classGrid[mDay] && classGrid[mDay][p.id];
                if(slot && slot.subject){
                  const color = TT_SUBJ_COLOR[slot.subject] || "var(--primary)";
                  const t = TT_TEACHER[slot.teacherId];
                  const clashWith = ttConflict(timetable, classId, mDay, p.id, slot.teacherId);
                  return (
                    <button key={p.id} className={"tt-dl-row filled"+(clashWith?" clash":"")} style={{"--sc":color}}
                      onClick={(e)=>openCell(e,mDay,p.id,num)} data-silent="true">
                      <div className="tt-dl-rail"><span className="tt-dl-pn">P{num}</span><span className="tt-dl-pt">{p.start}</span></div>
                      <div className="tt-dl-main">
                        <span className="tt-dl-subj" style={{color}}>{slot.subject}</span>
                        {t && <span className="tt-dl-teacher"><span className="tt-tav" style={{background:t.color}}>{t.initials}</span>{t.name}</span>}
                      </div>
                      {clashWith ? <span className="tt-dl-clash"><Ic.Warn size={15}/></span> : <Ic.ChevR size={16}/>}
                    </button>
                  );
                }
                return (
                  <button key={p.id} className="tt-dl-row empty" onClick={(e)=>openCell(e,mDay,p.id,num)} data-silent="true">
                    <div className="tt-dl-rail"><span className="tt-dl-pn">P{num}</span><span className="tt-dl-pt">{p.start}</span></div>
                    <div className="tt-dl-main"><span className="tt-dl-add"><Ic.Plus size={14}/> Add subject</span></div>
                    <Ic.ChevR size={16}/>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="tt-side">
          <TtHolidays holidays={holidays} onAdd={addHoliday} onRemove={removeHoliday}/>
          <div className="card" style={{marginTop:14}}>
            <div className="card-h" style={{fontSize:13.5}}>Subject legend</div>
            <div className="divider"/>
            <div className="tt-legend">
              {TT_SUBJECTS.map(s=>(
                <span key={s.name} className="tt-legend-item">
                  <span className="tt-dot" style={{background:s.color}}/>{s.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {editing && (
        <TtPopover
          key={editing.dayKey+editing.pid}
          pos={editing}
          dayLabel={TT_DAYS.find(d=>d.k===editing.dayKey).label}
          period={{ num:editing.num, time:ttTime(structure.find(p=>p.id===editing.pid)) }}
          current={classGrid[editing.dayKey] && classGrid[editing.dayKey][editing.pid]}
          conflictFn={(tid)=>ttConflict(timetable, classId, editing.dayKey, editing.pid, tid)}
          onSave={(v)=>{ setSlot(editing.dayKey, editing.pid, v); setEditing(null); }}
          onClear={()=>{ setSlot(editing.dayKey, editing.pid, null); setEditing(null); }}
          onClose={()=>setEditing(null)}
        />
      )}

      {showStruct && (
        <TtStructureEditor
          structure={structure}
          dayOff={dayOff}
          onToggleDay={toggleDayOff}
          setStructure={setStructure}
          purgePeriodData={purgePeriodData}
          onClose={()=>setShowStruct(false)}
        />
      )}

      {showCopy && (
        <TtCopyModal
          source={classId}
          classes={TT_CLASSES}
          onCopy={(targets)=>{ copyToClasses(targets); setShowCopy(false); }}
          onClose={()=>setShowCopy(false)}
        />
      )}
    </>
  );
}

function TtStat({ ic, v, l, c, alert }){
  return (
    <div className={"tt-stat"+(alert?" alert":"")}>
      <div className="tt-stat-ic" style={{background:c+"1f",color:c}}>{ic}</div>
      <div>
        <div className="tt-stat-v" style={alert?{color:c}:null}>{v}</div>
        <div className="tt-stat-l">{l}</div>
      </div>
    </div>
  );
}

// ---------- Holidays panel ----------
function TtHolidays({ holidays, onAdd, onRemove }){
  const [name,setName] = useState("");
  const [date,setDate] = useState("");
  const submit = ()=>{
    if(!name.trim() || !date) return;
    onAdd({ name:name.trim(), date });
    setName(""); setDate("");
  };
  return (
    <div className="card">
      <div className="card-h" style={{fontSize:13.5}}>Holidays &amp; closures</div>
      <div className="card-sub" style={{marginBottom:0}}>These dates override the weekly schedule — no classes run.</div>
      <div className="divider"/>
      <div className="tt-hol-list">
        {holidays.length===0 && <div className="muted" style={{fontSize:12.5,padding:"6px 0"}}>No holidays added yet.</div>}
        {holidays.map((h,i)=>(
          <div key={i} className="tt-hol-row">
            <div className="tt-hol-date">
              <span className="tt-hol-d">{new Date(h.date+"T00:00:00").getDate()}</span>
              <span className="tt-hol-m">{new Date(h.date+"T00:00:00").toLocaleDateString("en-GB",{month:"short"})}</span>
            </div>
            <div style={{flex:1,minWidth:0}}>
              <div className="tt-hol-name">{h.name}</div>
              <div className="muted" style={{fontSize:11}}>{new Date(h.date+"T00:00:00").toLocaleDateString("en-GB",{weekday:"long"})}</div>
            </div>
            <button className="tt-hol-del" onClick={()=>onRemove(i)} title="Remove" data-silent="true"><Ic.Trash size={13}/></button>
          </div>
        ))}
      </div>
      <div className="divider"/>
      <div className="tt-hol-add">
        <input className="input" placeholder="Holiday name — e.g. Eid Holidays"
          value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()}/>
        <div className="row" style={{gap:8,marginTop:8}}>
          <input type="date" className="input" value={date} onChange={e=>setDate(e.target.value)} style={{flex:1}}/>
          <button className="btn sm" onClick={submit} disabled={!name.trim()||!date} data-silent="true"><Ic.Plus size={13}/> Add</button>
        </div>
      </div>
    </div>
  );
}

// ---------- Schedule structure editor (modal) ----------
function TtStructureEditor({ structure, dayOff, onToggleDay, setStructure, purgePeriodData, onClose }){
  useEffect(()=>{
    const onKey = (e)=>{ if(e.key==="Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return ()=>window.removeEventListener("keydown", onKey);
  },[]);

  let pc = 0;
  const num = {};
  structure.forEach(r=>{ if(r.type==="period"){ pc++; num[r.id]=pc; } });

  const updateRow = (id, patch)=> setStructure(st=>st.map(r=>r.id===id?{...r,...patch}:r));
  const move = (i, dir)=> setStructure(st=>{
    const j = i+dir; if(j<0||j>=st.length) return st;
    const next=[...st]; const tmp=next[i]; next[i]=next[j]; next[j]=tmp; return next;
  });
  const remove = (row)=>{
    if(row.type==="period") purgePeriodData(row.id);
    setStructure(st=>st.filter(r=>r.id!==row.id));
  };
  const lastEnd = structure.length ? structure[structure.length-1].end : "15:00";
  const addAfter = (start)=>{
    const [h,m] = (start||"15:00").split(":").map(Number);
    const e = new Date(0,0,0,h,m+45);
    return e.toTimeString().slice(0,5);
  };
  const addPeriod = ()=> setStructure(st=>[...st, { id:ttNewId("p"), type:"period", start:lastEnd, end:addAfter(lastEnd) }]);
  const addBreak  = ()=> setStructure(st=>[...st, { id:ttNewId("b"), type:"break", label:"Break", start:lastEnd, end:addAfter(lastEnd) }]);

  const periodCount = structure.filter(r=>r.type==="period").length;
  const breakCount  = structure.filter(r=>r.type==="break").length;

  return (
    <div className="tt-modal-backdrop" onClick={onClose}>
      <div className="tt-modal" onClick={e=>e.stopPropagation()}>
        <div className="tt-modal-head">
          <div>
            <div className="tt-modal-title">Edit schedule structure</div>
            <div className="muted" style={{fontSize:12,marginTop:2}}>{periodCount} periods · {breakCount} breaks · applies to every class</div>
          </div>
          <button className="tt-pop-x" onClick={onClose} data-silent="true"><Ic.X size={16}/></button>
        </div>

        <div className="tt-modal-body">
          {/* Teaching days */}
          <div className="tt-struct-section">
            <div className="tt-struct-label">Teaching days</div>
            <div className="tt-day-toggles">
              {TT_DAYS.map(d=>(
                <button key={d.k} className={"tt-day-toggle"+(dayOff[d.k]?"":" on")}
                  onClick={()=>onToggleDay(d.k)} data-silent="true">
                  <span className="tt-day-dot"/>{d.short}
                </button>
              ))}
            </div>
            <div className="muted" style={{fontSize:11.5,marginTop:6}}>Click to turn a day on/off. Off days show “No classes”.</div>
          </div>

          <div className="tt-struct-section">
            <div className="tt-struct-label">Periods &amp; breaks <span className="muted" style={{fontWeight:500,textTransform:"none",letterSpacing:0}}>· times apply school-wide</span></div>
            <div className="tt-rows">
              {structure.map((r,i)=>(
                <div key={r.id} className={"tt-row-edit "+r.type}>
                  <div className="tt-row-move">
                    <button onClick={()=>move(i,-1)} disabled={i===0} data-silent="true" title="Move up"><Ic.ChevD size={13} style={{transform:"rotate(180deg)"}}/></button>
                    <button onClick={()=>move(i,1)} disabled={i===structure.length-1} data-silent="true" title="Move down"><Ic.ChevD size={13}/></button>
                  </div>
                  {r.type==="period"
                    ? <div className="tt-row-tag period">P{num[r.id]}</div>
                    : <div className="tt-row-tag break"><Ic.Clock size={12}/></div>}
                  {r.type==="break" && (
                    <input className="input sm tt-row-name" value={r.label||""} placeholder="Break name"
                      onChange={e=>updateRow(r.id,{label:e.target.value})}/>
                  )}
                  <div className="tt-row-times">
                    <input type="time" className="input sm" value={r.start} onChange={e=>updateRow(r.id,{start:e.target.value})}/>
                    <span className="tt-row-dash">–</span>
                    <input type="time" className="input sm" value={r.end} onChange={e=>updateRow(r.id,{end:e.target.value})}/>
                  </div>
                  <button className="tt-row-del" onClick={()=>remove(r)} data-silent="true" title="Remove"><Ic.Trash size={13}/></button>
                </div>
              ))}
            </div>
            <div className="row" style={{gap:8,marginTop:12}}>
              <button className="btn ghost sm" onClick={addPeriod} data-silent="true"><Ic.Plus size={13}/> Add period</button>
              <button className="btn ghost sm" onClick={addBreak} data-silent="true"><Ic.Plus size={13}/> Add break</button>
            </div>
          </div>
        </div>

        <div className="tt-modal-foot">
          <span className="muted" style={{fontSize:12}}>Removing a period also clears its classes.</span>
          <button className="btn" onClick={onClose} data-silent="true"><Ic.Check size={14}/> Done</button>
        </div>
      </div>
    </div>
  );
}

// ---------- Copy-to-classes modal ----------
function TtCopyModal({ source, classes, onCopy, onClose }){
  const [sel,setSel] = useState([]);
  useEffect(()=>{
    const onKey = (e)=>{ if(e.key==="Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return ()=>window.removeEventListener("keydown", onKey);
  },[]);
  const targets = classes.filter(c=>c!==source);
  const toggle = (c)=> setSel(s=>s.includes(c)?s.filter(x=>x!==c):[...s,c]);
  const allOn = sel.length===targets.length;

  return (
    <div className="tt-modal-backdrop" onClick={onClose}>
      <div className="tt-modal sm" onClick={e=>e.stopPropagation()}>
        <div className="tt-modal-head">
          <div>
            <div className="tt-modal-title">Copy timetable</div>
            <div className="muted" style={{fontSize:12,marginTop:2}}>Duplicate <b style={{color:"var(--ink-2)"}}>{source}</b>’s schedule into other classes</div>
          </div>
          <button className="tt-pop-x" onClick={onClose} data-silent="true"><Ic.X size={16}/></button>
        </div>
        <div className="tt-modal-body">
          <button className="tt-selectall" onClick={()=>setSel(allOn?[]:[...targets])} data-silent="true">
            {allOn ? "Clear all" : "Select all classes"}
          </button>
          <div className="tt-copy-list">
            {targets.map(c=>(
              <label key={c} className={"tt-copy-item"+(sel.includes(c)?" on":"")}>
                <input type="checkbox" checked={sel.includes(c)} onChange={()=>toggle(c)}/>
                <span className="tt-check"><Ic.Check size={12} stroke={3}/></span>
                <Ic.Cap size={15}/>
                <span>{c}</span>
              </label>
            ))}
          </div>
          <div className="tt-copy-warn"><Ic.Warn size={14}/> This replaces the entire timetable of the selected classes.</div>
        </div>
        <div className="tt-modal-foot">
          <button className="btn ghost sm" onClick={onClose} data-silent="true">Cancel</button>
          <button className="btn" onClick={()=>onCopy(sel)} disabled={!sel.length} data-silent="true">
            <Ic.Copy size={14}/> Copy to {sel.length||""} {sel.length===1?"class":"classes"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Cell editor popover ----------
function TtPopover({ pos, dayLabel, period, current, conflictFn, onSave, onClear, onClose }){
  const [subject,setSubject] = useState(current ? current.subject : "");
  const [teacherId,setTeacherId] = useState(current ? current.teacherId : "");

  useEffect(()=>{
    const onKey = (e)=>{ if(e.key==="Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onClose, true);
    return ()=>{ window.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onClose, true); };
  },[]);

  const pickSubject = (val)=>{
    setSubject(val);
    if(val){
      const match = TT_TEACHERS.find(t=>t.subject===val);
      if(match && (!teacherId || TT_TEACHER[teacherId]?.subject!==val)) setTeacherId(match.id);
    }
  };

  const clash = teacherId ? conflictFn(teacherId) : null;
  const color = TT_SUBJ_COLOR[subject] || "var(--primary)";
  const ordered = [...TT_TEACHERS].sort((a,b)=>(b.subject===subject)-(a.subject===subject));

  return (
    <>
      <div className="tt-pop-backdrop" onClick={onClose}/>
      <div className="tt-pop" style={{left:pos.x, top:pos.y}}>
        <div className="tt-pop-head">
          <div>
            <div className="tt-pop-title">{dayLabel} · Period {period.num}</div>
            <div className="tt-pop-time"><Ic.Clock size={11}/> {period.time}</div>
          </div>
          <button className="tt-pop-x" onClick={onClose} data-silent="true"><Ic.X size={15}/></button>
        </div>

        <div className="tt-pop-body">
          <div className="tt-field">
            <label>Subject</label>
            <div className="tt-select-wrap full">
              <span className="tt-dot" style={{background:subject?color:"var(--border)",marginLeft:2}}/>
              <select value={subject} onChange={e=>pickSubject(e.target.value)}>
                <option value="">— Select subject —</option>
                {TT_SUBJECTS.map(s=><option key={s.name} value={s.name}>{s.name}</option>)}
              </select>
              <Ic.ChevD size={15}/>
            </div>
          </div>

          <div className="tt-field">
            <label>Assigned teacher</label>
            <div className="tt-select-wrap full">
              <Ic.User size={14}/>
              <select value={teacherId} onChange={e=>setTeacherId(e.target.value)} disabled={!subject}>
                <option value="">— Select teacher —</option>
                {ordered.map(t=>(
                  <option key={t.id} value={t.id}>{t.name} · {t.subject}</option>
                ))}
              </select>
              <Ic.ChevD size={15}/>
            </div>
          </div>

          {clash && (
            <div className="tt-clash-alert">
              <Ic.Warn size={14}/>
              <div>{TT_TEACHER[teacherId].name.split(" ").slice(0,2).join(" ")} is already teaching <b>{clash}</b> in this slot. Pick another teacher or change that class.</div>
            </div>
          )}
        </div>

        <div className="tt-pop-foot">
          {current
            ? <button className="btn ghost sm" onClick={onClear} style={{color:"var(--danger)"}} data-silent="true"><Ic.Trash size={12}/> Clear</button>
            : <span/>}
          <div className="row" style={{gap:8}}>
            <button className="btn ghost sm" onClick={onClose} data-silent="true">Cancel</button>
            <button className="btn sm" onClick={()=>onSave({ subject, teacherId })} disabled={!subject} data-silent="true">
              <Ic.Check size={13}/> Save
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { AdminTimetable });
