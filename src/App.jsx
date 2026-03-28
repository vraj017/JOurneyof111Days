import { useState, useEffect } from "react";

const ALL_MEALS = [
  {
    id: "preworkout", time: "6:00 AM", label: "Pre-Workout", emoji: "🌅", kcal: 150,
    weekendOnly: false,
    options: [
      "1 banana + warm lemon water + 5-6 soaked almonds",
      "1 small bowl papaya + 4 walnuts + warm water",
      "1 glass coconut water + handful soaked peanuts",
      "½ cup soaked chana + lemon + cumin water",
      "1 date + 5 cashews + 1 glass warm jeera water",
    ]
  },
  {
    id: "breakfast", time: "8:30 AM", label: "Post-Workout Breakfast", emoji: "💪", kcal: 400,
    weekendOnly: false,
    options: [
      "2 moong dal chilla + 1 cup curd + 1 glass chaas",
      "2 besan chilla + green chutney + 1 cup low-fat paneer",
      "1 jowar rotlo + vegetable upma + 1 cup chaas",
      "Poha (no oil) with peas & veggies + 1 cup curd",
      "2 jowar rotlo + methi sabzi + 1 glass buttermilk",
      "Idli (2-3) + sambar (no oil tadka) + 1 cup curd",
      "1 bowl jowar porridge + mixed seeds + 1 cup milk",
    ]
  },
  {
    id: "snack1", time: "11:00 AM", label: "Mid-Morning Snack", emoji: "🍎", kcal: 200,
    weekendOnly: false,
    options: [
      "1 apple + 30g roasted chana",
      "1 guava + handful makhana (fox nuts)",
      "1 pear + 1 small bowl sprouts",
      "1 orange + 5-6 almonds",
      "1 bowl watermelon cubes + roasted peanuts (20g)",
      "1 cup curd with cucumber & mint (raita)",
      "1 small bowl mixed fruit chaat (no sugar)",
    ]
  },
  {
    id: "lunch", time: "1:30 PM", label: "Lunch", emoji: "🥗", kcal: 550,
    weekendOnly: true,  // ← SAT & SUN ONLY
    options: [
      "2 jowar rotlo + moong dal + mixed veg sabzi + salad",
      "2 jowar rotlo + rajma (no cream) + onion-tomato salad",
      "2 jowar rotlo + chana masala + cucumber raita",
      "2 jowar rotlo + palak paneer (low fat) + salad",
      "2 jowar rotlo + toor dal + bhindi sabzi + salad",
      "2 jowar rotlo + mix vegetable curry + sprouts salad",
      "2 jowar rotlo + kadhi (low fat) + stir-fried greens",
      "1 jowar rotlo + big bowl vegetable soup + sprouted salad",
    ]
  },
  {
    id: "snack2", time: "4:00 PM", label: "Evening Snack", emoji: "🌿", kcal: 150,
    weekendOnly: false,
    options: [
      "Sprouts chaat + lemon + green tea",
      "Makhana (roasted, 30g) + herbal tea",
      "Roasted chana chaat + cucumber + green tea",
      "1 small bowl boiled corn (no butter) + lemon + green tea",
      "Moong dal soup (light) + 1 jowar bhakri",
      "1 small jowar bhakri + green chutney",
      "Mixed nuts (20g — almond, walnut) + green tea",
    ]
  },
  {
    id: "dinner", time: "7:30 PM", label: "Dinner", emoji: "🍲", kcal: 500,
    weekendOnly: false,
    options: [
      "1 jowar rotlo + soya chunk curry + vegetable soup",
      "1 jowar rotlo + paneer bhurji (50g low-fat) + tomato soup",
      "1 jowar rotlo + mixed dal + stir-fried spinach",
      "1 jowar rotlo + stuffed capsicum (soya/paneer) + salad",
      "1 jowar rotlo + methi-moong dal + cucumber raita",
      "Big bowl vegetable soup + 1 jowar rotlo + sprouts",
      "1 jowar rotlo + lauki (bottle gourd) sabzi + moong soup",
    ]
  },
  {
    id: "bedtime", time: "9:30 PM", label: "Before Bed", emoji: "🌙", kcal: 100,
    weekendOnly: false,
    options: [
      "1 glass warm skimmed milk + turmeric (haldi doodh)",
      "1 glass warm milk + ashwagandha powder",
      "1 cup chamomile / tulsi herbal tea + 2 walnuts",
      "1 glass warm water + 1 tsp chia seeds soaked",
    ]
  },
];

const GYM_SCHEDULE = [
  { day: "Mon", type: "strength", label: "Strength Training", color: "#5db870", detail: "Squats, deadlifts, bench press, rows — compound lifts" },
  { day: "Tue", type: "cardio",   label: "Cardio — 35 min",  color: "#4aaed4", detail: "Treadmill / cycling / elliptical · Keep HR 130–150 bpm" },
  { day: "Wed", type: "strength", label: "Strength Training", color: "#5db870", detail: "Overhead press, pull-ups, lunges, core work" },
  { day: "Thu", type: "cardio",   label: "Cardio — 35 min",  color: "#4aaed4", detail: "Treadmill / cycling / elliptical · Keep HR 130–150 bpm" },
  { day: "Fri", type: "strength", label: "Strength Training", color: "#5db870", detail: "Full body compound — focus on weakest areas" },
  { day: "Sat", type: "mixed",    label: "Full Body + HIIT",  color: "#e0a85a", detail: "Circuit training + 20 min HIIT cardio" },
  { day: "Sun", type: "rest",     label: "Rest Day 🛌",       color: "#4a5568", detail: "Active rest — walk, stretching, sleep well. Recovery is key!" },
];

const TARGET_DATE = new Date("2026-07-17");
const START_WEIGHT = 150;

function getToday() { return new Date().toISOString().split("T")[0]; }
function getDayName() { return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date().getDay()]; }
function isWeekend() { const d = new Date().getDay(); return d === 0 || d === 6; }
function daysUntil(d) { return Math.max(0, Math.ceil((d - new Date()) / 86400000)); }

export default function DietTracker() {
  const today = getToday();
  const todayDay = getDayName();
  const weekend = isWeekend();
  const [tab, setTab] = useState("today");
  const [checkedMeals, setCheckedMeals] = useState({});
  const [gymDone, setGymDone] = useState(false);
  const [water, setWater] = useState(0);
  const [weightLog, setWeightLog] = useState({});
  const [weightInput, setWeightInput] = useState("");
  const [currentWeight, setCurrentWeight] = useState(START_WEIGHT);
  const [selectedOpts, setSelectedOpts] = useState({});
  const [expandedMeal, setExpandedMeal] = useState(null);

  // Only show meals relevant to today
  const MEALS = ALL_MEALS.filter(m => !m.weekendOnly || weekend);
  const todayTargetKcal = weekend ? 2150 : 1600; // Less calories on weekdays (no lunch)

  useEffect(() => {
    try {
      setCheckedMeals(JSON.parse(localStorage.getItem(`dt_meals_${today}`) || "{}"));
      setGymDone(JSON.parse(localStorage.getItem(`dt_gym_${today}`) || "false"));
      setWater(parseInt(localStorage.getItem(`dt_water_${today}`) || "0"));
      const wLog = JSON.parse(localStorage.getItem("dt_weight_log") || "{}");
      setWeightLog(wLog);
      setSelectedOpts(JSON.parse(localStorage.getItem(`dt_opts_${today}`) || "{}"));
      const keys = Object.keys(wLog).sort();
      if (keys.length) setCurrentWeight(parseFloat(wLog[keys[keys.length-1]]));
    } catch(e) {}
  }, [today]);

  const toggleMeal = id => {
    const u = { ...checkedMeals, [id]: !checkedMeals[id] };
    setCheckedMeals(u);
    localStorage.setItem(`dt_meals_${today}`, JSON.stringify(u));
  };
  const pickOpt = (mealId, idx) => {
    const u = { ...selectedOpts, [mealId]: idx };
    setSelectedOpts(u);
    localStorage.setItem(`dt_opts_${today}`, JSON.stringify(u));
    setExpandedMeal(null);
  };
  const addWater = () => { const u = Math.min(water+1,16); setWater(u); localStorage.setItem(`dt_water_${today}`, u); };
  const remWater = () => { const u = Math.max(water-1,0); setWater(u); localStorage.setItem(`dt_water_${today}`, u); };
  const toggleGym = () => { const u = !gymDone; setGymDone(u); localStorage.setItem(`dt_gym_${today}`, JSON.stringify(u)); };
  const logWeight = () => {
    const v = parseFloat(weightInput);
    if (!v || v < 50 || v > 250) return;
    const u = { ...weightLog, [today]: v };
    setWeightLog(u); setCurrentWeight(v); setWeightInput("");
    localStorage.setItem("dt_weight_log", JSON.stringify(u));
  };

  const totalKcal = MEALS.reduce((s,m) => checkedMeals[m.id] ? s+m.kcal : s, 0);
  const kcalPct = Math.min(100, Math.round(totalKcal/todayTargetKcal*100));
  const daysLeft = daysUntil(TARGET_DATE);
  const weightLost = START_WEIGHT - currentWeight;
  const weightToGo = Math.max(0, currentWeight - 100);
  const progressPct = Math.min(100, Math.round(weightLost/50*100));
  const mealsChecked = MEALS.filter(m => checkedMeals[m.id]).length;
  const recentWeights = Object.entries(weightLog).sort((a,b)=>a[0].localeCompare(b[0])).slice(-7);
  const todayGym = GYM_SCHEDULE.find(g => g.day === todayDay);

  const c = {
    bg: "#0a1410", card: "#1a2d1f", border: "#2d5a35",
    green: "#5db870", lightGreen: "#a8e6b4", muted: "#7aab82",
    dim: "#4a6b50", text: "#c8deca",
  };

  const Badge = ({ label, color }) => (
    <span style={{ background: color+"22", borderRadius:5, padding:"2px 7px", fontSize:9, color, letterSpacing:2 }}>{label}</span>
  );

  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(160deg,${c.bg} 0%,#0f1923 50%,#0f1208 100%)`, fontFamily:"Georgia,serif", color:"#e8f0e9" }}>

      {/* Header */}
      <div style={{ background:"linear-gradient(180deg,#1e3a24,#0f1923)", borderBottom:`1px solid ${c.border}`, padding:"26px 20px 16px", textAlign:"center" }}>
        <div style={{ fontSize:10, letterSpacing:6, color:c.green, textTransform:"uppercase", marginBottom:6 }}>Vegetarian · Jowar Plan</div>
        <h1 style={{ margin:0, fontSize:25, fontWeight:700, background:"linear-gradient(90deg,#5db870,#a8e6b4)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
          Weight Loss Tracker
        </h1>
        <div style={{ fontSize:11, color:c.muted, marginTop:5 }}>
          🌾 No Egg · No Wheat · Gym Mon–Sat · {weekend ? "🍽 Lunch Day!" : "📵 No Lunch Today"}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:1, background:c.border }}>
        {[
          { label:"Current",  value:`${currentWeight} kg`, sub:`−${weightLost.toFixed(1)} kg` },
          { label:"To Goal",  value:`${weightToGo.toFixed(1)} kg`, sub:"Goal: 100 kg" },
          { label:"Days Left",value:daysLeft, sub:"Until Jul 17" },
        ].map((s,i)=>(
          <div key={i} style={{ background:c.bg, padding:"13px 8px", textAlign:"center" }}>
            <div style={{ fontSize:9, letterSpacing:3, color:c.green, textTransform:"uppercase", marginBottom:3 }}>{s.label}</div>
            <div style={{ fontSize:20, fontWeight:700, color:c.lightGreen }}>{s.value}</div>
            <div style={{ fontSize:9, color:c.dim, marginTop:2 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div style={{ padding:"12px 16px 0", background:c.bg }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
          <span style={{ fontSize:9, color:c.muted, letterSpacing:3 }}>OVERALL PROGRESS</span>
          <span style={{ fontSize:9, color:c.green, fontWeight:700 }}>{progressPct}%</span>
        </div>
        <div style={{ background:"#1a2d1f", borderRadius:99, height:7, overflow:"hidden" }}>
          <div style={{ width:`${progressPct}%`, height:"100%", borderRadius:99, background:"linear-gradient(90deg,#2d7a3a,#5db870,#a8e6b4)", transition:"width 0.6s" }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:3 }}>
          <span style={{ fontSize:9, color:c.border }}>150 kg</span>
          <span style={{ fontSize:9, color:c.border }}>100 kg</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", background:c.bg, borderBottom:`1px solid #1e3a24`, padding:"8px 14px 0", gap:4 }}>
        {[{id:"today",label:"Today"},{id:"meals",label:"Meals"},{id:"gym",label:"Gym"},{id:"progress",label:"Progress"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{
            background:"none", border:"none", cursor:"pointer", padding:"7px 11px", fontSize:12,
            fontFamily:"Georgia,serif", color:tab===t.id?c.green:c.dim,
            borderBottom:tab===t.id?`2px solid ${c.green}`:"2px solid transparent", marginBottom:-1,
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding:"16px 12px 50px" }}>

        {/* ── TODAY ── */}
        {tab==="today" && <>

          {/* Day type banner */}
          <div style={{
            borderRadius:12, padding:"12px 16px", marginBottom:14,
            background: weekend ? "#162b1a" : "#1a1f1a",
            border: `1px solid ${weekend ? c.green+"66" : "#2d3a2d"}`,
            display:"flex", alignItems:"center", gap:12,
          }}>
            <div style={{ fontSize:28 }}>{weekend ? "🍽" : "📵"}</div>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color: weekend ? c.green : c.muted }}>
                {weekend ? "Weekend — Lunch Included!" : `Weekday — No Lunch (${todayDay})`}
              </div>
              <div style={{ fontSize:11, color:c.dim, marginTop:3 }}>
                {weekend
                  ? `Target: ${todayTargetKcal} kcal · Enjoy your full meal plan`
                  : `Target: ${todayTargetKcal} kcal · Lunch skipped Mon–Fri. Stay hydrated!`}
              </div>
            </div>
          </div>

          {/* Today's gym */}
          {todayGym && (
            <div style={{ background:c.card, borderRadius:12, border:`1px solid ${todayGym.day===todayDay?todayGym.color+"66":c.border}`, marginBottom:14, overflow:"hidden" }}>
              <div style={{ padding:"12px 14px", display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ fontSize:26 }}>{todayGym.type==="rest"?"😴":"🏋️"}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:10, color:c.muted, letterSpacing:2 }}>TODAY — {todayDay.toUpperCase()}</div>
                  <div style={{ fontSize:14, fontWeight:700, color:todayGym.color, marginTop:2 }}>{todayGym.label}</div>
                  <div style={{ fontSize:11, color:c.dim, marginTop:3 }}>{todayGym.detail}</div>
                </div>
                {todayGym.type!=="rest" && (
                  <div onClick={toggleGym} style={{ width:36, height:36, borderRadius:"50%", background:gymDone?c.green:"transparent", border:`2px solid ${gymDone?c.green:c.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, color:"#0f1923", cursor:"pointer", transition:"all 0.2s" }}>
                    {gymDone?"✓":""}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Kcal bar */}
          <div style={{ background:c.card, borderRadius:12, border:`1px solid ${c.border}`, marginBottom:14, overflow:"hidden" }}>
            <div style={{ padding:"10px 14px 6px", display:"flex", justifyContent:"space-between" }}>
              <span style={{ fontSize:11, color:c.muted }}>Calories today</span>
              <span style={{ fontSize:12, color:kcalPct>95?"#e07b5a":c.lightGreen, fontWeight:700 }}>{totalKcal} / {todayTargetKcal} kcal</span>
            </div>
            <div style={{ height:5, background:"#0f1923" }}>
              <div style={{ width:`${kcalPct}%`, height:"100%", background:kcalPct>95?"#e05a3a":"linear-gradient(90deg,#2d7a3a,#5db870)", transition:"width 0.4s" }} />
            </div>
            <div style={{ padding:"6px 14px", fontSize:10, color:c.dim }}>{mealsChecked}/{MEALS.length} meals done · {todayTargetKcal-totalKcal} kcal remaining</div>
          </div>

          {/* Meals */}
          <div style={{ fontSize:10, letterSpacing:4, color:c.green, textTransform:"uppercase", marginBottom:10 }}>
            🍽 Meals — {weekend ? "Full Plan (with Lunch)" : "Weekday Plan (No Lunch)"}
          </div>
          <div style={{ background:c.card, borderRadius:12, border:`1px solid ${c.border}`, marginBottom:16, overflow:"hidden" }}>
            {MEALS.map((meal,i)=>{
              const chosen = selectedOpts[meal.id] ?? 0;
              const isExp = expandedMeal===meal.id;
              return (
                <div key={meal.id} style={{ borderBottom:i<MEALS.length-1?`1px solid #1e3a24`:"none" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 12px", background:checkedMeals[meal.id]?"#162b1a":"transparent" }}>
                    <div onClick={()=>toggleMeal(meal.id)} style={{ fontSize:20, cursor:"pointer" }}>{meal.emoji}</div>
                    <div style={{ flex:1, cursor:"pointer" }} onClick={()=>toggleMeal(meal.id)}>
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <span style={{ fontSize:12, fontWeight:600, color:checkedMeals[meal.id]?c.green:c.text }}>{meal.time} · {meal.label}</span>
                        {meal.weekendOnly && <Badge label="SAT/SUN" color="#e0a85a" />}
                      </div>
                      <div style={{ fontSize:11, color:c.muted, marginTop:2, lineHeight:1.3 }}>
                        {meal.options[chosen].length>46 ? meal.options[chosen].slice(0,46)+"…" : meal.options[chosen]}
                      </div>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:7, flexShrink:0 }}>
                      <button onClick={()=>setExpandedMeal(isExp?null:meal.id)} style={{ background:"#1e3a24", border:`1px solid ${c.border}`, borderRadius:6, color:c.green, fontSize:10, padding:"3px 7px", cursor:"pointer", fontFamily:"Georgia,serif" }}>swap</button>
                      <div onClick={()=>toggleMeal(meal.id)} style={{ width:22, height:22, borderRadius:"50%", border:`2px solid ${checkedMeals[meal.id]?c.green:c.border}`, background:checkedMeals[meal.id]?c.green:"transparent", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, color:"#0f1923", cursor:"pointer", transition:"all 0.2s" }}>
                        {checkedMeals[meal.id]?"✓":""}
                      </div>
                    </div>
                  </div>
                  {isExp && (
                    <div style={{ background:"#0f1923", padding:"10px 12px 12px", borderTop:"1px solid #1e3a24" }}>
                      <div style={{ fontSize:10, color:c.green, letterSpacing:2, marginBottom:8 }}>CHOOSE OPTION ({meal.options.length} available):</div>
                      {meal.options.map((opt,idx)=>(
                        <div key={idx} onClick={()=>pickOpt(meal.id,idx)} style={{ padding:"9px 12px", marginBottom:5, borderRadius:8, background:chosen===idx?"#1e3a24":"#131f16", border:`1px solid ${chosen===idx?c.green:c.border}`, fontSize:12, color:chosen===idx?c.lightGreen:c.muted, cursor:"pointer", lineHeight:1.4, display:"flex", gap:8, alignItems:"flex-start" }}>
                          <span style={{ color:chosen===idx?c.green:c.dim, flexShrink:0, fontSize:10, marginTop:2 }}>{chosen===idx?"✓":String(idx+1)+"."}</span>
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Water */}
          <div style={{ fontSize:10, letterSpacing:4, color:c.green, textTransform:"uppercase", marginBottom:10 }}>💧 Water — {water} / 14 glasses</div>
          <div style={{ background:c.card, borderRadius:12, border:`1px solid ${c.border}`, padding:14, marginBottom:16 }}>
            <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:12 }}>
              {Array.from({length:14},(_,i)=>(
                <div key={i} onClick={i<water?remWater:addWater} style={{ width:32, height:32, borderRadius:8, background:i<water?"#162b3a":"#131f16", border:`1px solid ${i<water?"#4aaed4":c.border}`, fontSize:16, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", transition:"all 0.15s" }}>
                  {i<water?"💧":""}
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={remWater} style={{ flex:1, padding:9, borderRadius:8, border:`1px solid ${c.border}`, background:"#0f1923", color:c.muted, fontSize:18, cursor:"pointer" }}>−</button>
              <button onClick={addWater} style={{ flex:3, padding:9, borderRadius:8, border:"1px solid #2d6b8a", background:"#162b3a", color:"#4aaed4", fontSize:13, fontFamily:"Georgia,serif", cursor:"pointer" }}>+ Add Glass</button>
            </div>
          </div>

          {/* Weight */}
          <div style={{ fontSize:10, letterSpacing:4, color:c.green, textTransform:"uppercase", marginBottom:10 }}>⚖️ Log Today's Weight</div>
          <div style={{ background:c.card, borderRadius:12, border:`1px solid ${c.border}`, padding:14 }}>
            <div style={{ display:"flex", gap:10 }}>
              <input type="number" placeholder="e.g. 148.5" value={weightInput} onChange={e=>setWeightInput(e.target.value)}
                style={{ flex:1, background:"#0f1923", border:`1px solid ${c.border}`, borderRadius:8, padding:"10px 12px", color:"#e8f0e9", fontSize:15, fontFamily:"Georgia,serif", outline:"none" }} />
              <button onClick={logWeight} style={{ padding:"10px 16px", borderRadius:8, background:"linear-gradient(135deg,#2d7a3a,#5db870)", border:"none", color:"#0f1923", fontWeight:700, fontSize:13, fontFamily:"Georgia,serif", cursor:"pointer" }}>Save kg</button>
            </div>
          </div>
        </>}

        {/* ── MEALS ── */}
        {tab==="meals" && <>
          {/* Schedule summary */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
            <div style={{ background:"#162b1a", borderRadius:10, padding:"12px 14px", border:`1px solid ${c.border}` }}>
              <div style={{ fontSize:10, color:c.green, fontWeight:700, marginBottom:6 }}>📅 Mon–Fri (Weekdays)</div>
              <div style={{ fontSize:11, color:c.muted, lineHeight:1.6 }}>
                Pre-workout<br/>Breakfast<br/>Snack<br/>Evening Snack<br/>Dinner<br/>Bedtime
              </div>
              <div style={{ fontSize:10, color:c.dim, marginTop:6 }}>~1,600 kcal/day</div>
            </div>
            <div style={{ background:"#1a2b16", borderRadius:10, padding:"12px 14px", border:"1px solid #e0a85a44" }}>
              <div style={{ fontSize:10, color:"#e0a85a", fontWeight:700, marginBottom:6 }}>🍽 Sat–Sun (Weekend)</div>
              <div style={{ fontSize:11, color:c.muted, lineHeight:1.6 }}>
                Pre-workout<br/>Breakfast<br/>Snack<br/><span style={{color:"#e0a85a"}}>+ Lunch ✓</span><br/>Evening Snack<br/>Dinner<br/>Bedtime
              </div>
              <div style={{ fontSize:10, color:c.dim, marginTop:6 }}>~2,150 kcal/day</div>
            </div>
          </div>

          <div style={{ background:"#162b1a", borderRadius:10, padding:"10px 14px", marginBottom:14, border:`1px solid ${c.border}` }}>
            <div style={{ fontSize:11, color:c.green, marginBottom:4, fontWeight:700 }}>🌾 Why Jowar Rotlo?</div>
            <div style={{ fontSize:12, color:c.muted, lineHeight:1.5 }}>High fibre · Gluten-free · Low glycemic index · Keeps you full longer · Better fat loss than wheat!</div>
          </div>

          {ALL_MEALS.map(meal=>(
            <div key={meal.id} style={{ background:c.card, borderRadius:12, border:`1px solid ${meal.weekendOnly?"#e0a85a44":c.border}`, marginBottom:12, overflow:"hidden" }}>
              <div style={{ background:"linear-gradient(90deg,#1e3a24,#162b1a)", padding:"12px 14px", display:"flex", gap:10, alignItems:"center" }}>
                <span style={{ fontSize:22 }}>{meal.emoji}</span>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:13, fontWeight:700, color:c.lightGreen }}>{meal.label}</span>
                    {meal.weekendOnly && <Badge label="SAT & SUN ONLY" color="#e0a85a" />}
                  </div>
                  <div style={{ fontSize:10, color:c.green, marginTop:2 }}>{meal.time} · ~{meal.kcal} kcal · {meal.options.length} options</div>
                </div>
              </div>
              <div style={{ padding:"10px 14px" }}>
                {meal.options.map((opt,idx)=>(
                  <div key={idx} style={{ display:"flex", gap:8, marginBottom:8, alignItems:"flex-start" }}>
                    <span style={{ minWidth:18, height:18, borderRadius:"50%", background:"#1e3a24", border:`1px solid ${c.border}`, fontSize:9, display:"flex", alignItems:"center", justifyContent:"center", color:c.green, flexShrink:0, marginTop:1 }}>{idx+1}</span>
                    <span style={{ fontSize:12, color:c.text, lineHeight:1.4 }}>{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={{ background:c.card, borderRadius:12, border:"1px solid #e07b5a44", overflow:"hidden" }}>
            <div style={{ padding:"12px 14px" }}>
              <div style={{ fontSize:11, color:"#e07b5a", fontWeight:700, marginBottom:10, letterSpacing:2 }}>❌ STRICTLY AVOID</div>
              {["Sugar, sweets, mithai, cold drinks, packaged juices","Maida / white flour (bread, naan, biscuits)","Fried foods — samosa, puri, pakoda","Full-fat dairy in large quantities","Heavy carbs at night (especially rice)","Processed & packaged snack foods"].map((item,i)=>(
                <div key={i} style={{ fontSize:12, color:"#a87060", marginBottom:7, display:"flex", gap:8 }}>
                  <span style={{ flexShrink:0 }}>✕</span><span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </>}

        {/* ── GYM ── */}
        {tab==="gym" && <>
          <div style={{ background:"#162b1a", borderRadius:10, padding:"10px 14px", marginBottom:14, border:`1px solid ${c.border}` }}>
            <div style={{ fontSize:11, color:c.green, marginBottom:4, fontWeight:700 }}>🏋️ Mon–Sat Active · Sunday Rest</div>
            <div style={{ fontSize:12, color:c.muted }}>4 strength + 2 cardio/week = maximum fat burn with muscle preservation</div>
          </div>
          {GYM_SCHEDULE.map(g=>(
            <div key={g.day} style={{ background:c.card, borderRadius:12, border:`1px solid ${g.day===todayDay?g.color+"88":c.border}`, marginBottom:10, overflow:"hidden" }}>
              <div style={{ padding:"14px 14px", display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:42, height:42, borderRadius:10, background:g.type==="rest"?"#1a1a1a":"#1e3a24", border:`2px solid ${g.color}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:g.color, letterSpacing:1, flexShrink:0 }}>
                  {g.day}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:14, fontWeight:600, color:g.color }}>{g.label}</span>
                    {g.day===todayDay && <Badge label="TODAY" color={g.color} />}
                  </div>
                  <div style={{ fontSize:11, color:c.dim, marginTop:4, lineHeight:1.4 }}>{g.detail}</div>
                </div>
              </div>
            </div>
          ))}
          <div style={{ background:c.card, borderRadius:12, border:`1px solid ${c.border}`, overflow:"hidden", marginTop:4 }}>
            <div style={{ padding:"14px 14px" }}>
              <div style={{ fontSize:11, color:c.green, letterSpacing:2, marginBottom:12 }}>💡 GYM TIPS</div>
              {[["⚡","Lift heavy — muscle burns fat even at rest"],["🏃","Do cardio after strength for max fat burn"],["💧","Drink 500ml water before every workout"],["🍌","Always eat pre-workout meal (banana + nuts)"],["😴","Sleep 7–8 hrs — fat loss happens during recovery"],["🛌","Sunday rest is not optional — it's essential!"]].map(([icon,tip],i)=>(
                <div key={i} style={{ display:"flex", gap:10, marginBottom:10, alignItems:"flex-start" }}>
                  <span style={{ fontSize:16 }}>{icon}</span>
                  <span style={{ fontSize:12, color:c.text, lineHeight:1.4 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </>}

        {/* ── PROGRESS ── */}
        {tab==="progress" && <>
          <div style={{ fontSize:10, letterSpacing:4, color:c.green, textTransform:"uppercase", marginBottom:10 }}>⚖️ Weight Log</div>
          {recentWeights.length===0
            ? <div style={{ textAlign:"center", color:c.dim, padding:40, fontSize:13 }}>No weight logged yet.<br/>Start logging from the Today tab!</div>
            : <div style={{ background:c.card, borderRadius:12, border:`1px solid ${c.border}`, marginBottom:18, overflow:"hidden" }}>
                {recentWeights.map(([date,weight],i)=>{
                  const prev = i>0 ? parseFloat(recentWeights[i-1][1]) : START_WEIGHT;
                  const diff = parseFloat(weight)-prev;
                  return (
                    <div key={date} style={{ display:"flex", alignItems:"center", padding:"13px 14px", borderBottom:i<recentWeights.length-1?"1px solid #1e3a24":"none" }}>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:13, color:c.text }}>{date}</div>
                        <div style={{ fontSize:10, color:c.dim, marginTop:2 }}>{(START_WEIGHT-parseFloat(weight)).toFixed(1)} kg lost from start</div>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontSize:18, fontWeight:700, color:c.lightGreen }}>{weight} kg</div>
                        {i>0 && <div style={{ fontSize:11, color:diff<0?c.green:"#e07b5a" }}>{diff<0?"▼":"▲"} {Math.abs(diff).toFixed(1)} kg</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
          }
          <div style={{ fontSize:10, letterSpacing:4, color:c.green, textTransform:"uppercase", marginBottom:10 }}>🎯 Milestones</div>
          <div style={{ background:c.card, borderRadius:12, border:`1px solid ${c.border}`, overflow:"hidden" }}>
            {[{date:"Apr 25, 2026",target:144,week:"Week 4"},{date:"May 23, 2026",target:138,week:"Week 8"},{date:"Jun 20, 2026",target:133,week:"Week 12"},{date:"Jul 17, 2026",target:130,week:"Week 16 🎉"}].map((m,i)=>{
              const reached = currentWeight<=m.target;
              return (
                <div key={i} style={{ display:"flex", alignItems:"center", padding:"13px 14px", borderBottom:i<3?"1px solid #1e3a24":"none", background:reached?"#162b1a":"transparent" }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", marginRight:12, flexShrink:0, background:reached?c.green:"#1e3a24", border:`2px solid ${reached?c.green:c.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, color:"#0f1923" }}>
                    {reached?"✓":""}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, color:reached?c.green:c.text }}>{m.week} · {m.date}</div>
                    <div style={{ fontSize:10, color:c.dim, marginTop:2 }}>Target: ≤ {m.target} kg</div>
                  </div>
                  <div style={{ fontSize:11, color:reached?c.green:c.dim, textAlign:"right" }}>
                    {reached?"Done! 🎉":`${(currentWeight-m.target).toFixed(1)} kg away`}
                  </div>
                </div>
              );
            })}
          </div>
        </>}
      </div>
    </div>
  );
}