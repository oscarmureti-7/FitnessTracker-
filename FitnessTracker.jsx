import { useState, useEffect, useRef } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from "recharts";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;600&display=swap');`;

const CSS = `
  ${FONTS}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #07070f;
    --surface: #0f0f1c;
    --surface2: #171728;
    --border: #1e1e36;
    --accent: #ff5c28;
    --accent2: #00e5ff;
    --accent3: #b8ff57;
    --text: #f0eff8;
    --muted: #6b6a85;
    --danger: #ff3860;
  }
  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; }
  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* NAV */
  nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(7,7,15,0.85); backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    padding: 0 24px;
    display: flex; align-items: center; justify-content: space-between;
    height: 64px;
  }
  .nav-logo { font-family: 'Bebas Neue', sans-serif; font-size: 28px; letter-spacing: 3px; color: var(--accent); cursor: pointer; }
  .nav-logo span { color: var(--accent2); }
  .nav-links { display: flex; gap: 4px; }
  .nav-btn {
    background: none; border: none; cursor: pointer;
    padding: 8px 16px; border-radius: 8px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
    color: var(--muted); transition: all .2s;
  }
  .nav-btn:hover { color: var(--text); background: var(--surface2); }
  .nav-btn.active { color: var(--accent); background: rgba(255,92,40,0.1); }
  .nav-right { display: flex; gap: 10px; align-items: center; }
  .btn { padding: 9px 20px; border-radius: 10px; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 14px; transition: all .2s; }
  .btn-primary { background: var(--accent); color: white; }
  .btn-primary:hover { background: #ff7040; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(255,92,40,0.35); }
  .btn-ghost { background: var(--surface2); color: var(--text); border: 1px solid var(--border); }
  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
  .btn-cyan { background: var(--accent2); color: #07070f; }
  .btn-cyan:hover { background: #33eaff; transform: translateY(-1px); }
  .btn-green { background: var(--accent3); color: #07070f; }
  .btn-green:hover { background: #caff6e; transform: translateY(-1px); }
  .btn-outline { background: transparent; color: var(--accent); border: 1.5px solid var(--accent); }
  .btn-outline:hover { background: rgba(255,92,40,0.1); }
  .btn-lg { padding: 14px 32px; font-size: 16px; border-radius: 12px; }
  .btn-sm { padding: 6px 14px; font-size: 12px; border-radius: 8px; }
  .btn-danger { background: var(--danger); color: white; }

  /* PAGE */
  .page { flex: 1; padding: 32px 24px; max-width: 1100px; margin: 0 auto; width: 100%; }

  /* HOME */
  .hero {
    min-height: calc(100vh - 64px);
    display: flex; flex-direction: column; justify-content: center; align-items: center;
    text-align: center; padding: 60px 24px;
    position: relative; overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0; z-index: 0;
    background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(255,92,40,0.08) 0%, transparent 70%),
                radial-gradient(ellipse 50% 40% at 80% 80%, rgba(0,229,255,0.06) 0%, transparent 60%);
  }
  .hero-grid {
    position: absolute; inset: 0; z-index: 0; opacity: 0.04;
    background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,92,40,0.1); border: 1px solid rgba(255,92,40,0.3);
    border-radius: 100px; padding: 6px 16px; font-size: 13px; color: var(--accent);
    font-weight: 600; letter-spacing: 1px; margin-bottom: 28px; z-index: 1;
  }
  .hero h1 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(56px, 10vw, 110px);
    letter-spacing: 4px; line-height: 0.95;
    z-index: 1; margin-bottom: 24px;
  }
  .hero h1 .line2 { color: var(--accent); display: block; }
  .hero p { font-size: 18px; color: var(--muted); max-width: 520px; line-height: 1.7; z-index: 1; margin-bottom: 40px; }
  .hero-btns { display: flex; gap: 14px; z-index: 1; flex-wrap: wrap; justify-content: center; }
  .hero-stats { display: flex; gap: 48px; margin-top: 80px; z-index: 1; flex-wrap: wrap; justify-content: center; }
  .hero-stat { text-align: center; }
  .hero-stat .num { font-family: 'Bebas Neue', sans-serif; font-size: 48px; color: var(--accent2); letter-spacing: 2px; }
  .hero-stat .lbl { font-size: 13px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }
  .features { padding: 80px 24px; max-width: 1100px; margin: 0 auto; }
  .section-title { font-family: 'Bebas Neue', sans-serif; font-size: 48px; letter-spacing: 3px; margin-bottom: 8px; }
  .section-sub { color: var(--muted); margin-bottom: 48px; font-size: 16px; }
  .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
  .feature-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 28px;
    transition: all .3s;
  }
  .feature-card:hover { border-color: var(--accent); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(255,92,40,0.1); }
  .feature-icon { font-size: 36px; margin-bottom: 16px; }
  .feature-card h3 { font-size: 18px; font-weight: 600; margin-bottom: 10px; }
  .feature-card p { color: var(--muted); font-size: 14px; line-height: 1.6; }

  /* DASHBOARD */
  .dash-header { margin-bottom: 32px; }
  .dash-header h2 { font-family: 'Bebas Neue', sans-serif; font-size: 42px; letter-spacing: 3px; }
  .dash-header p { color: var(--muted); font-size: 15px; margin-top: 4px; }
  .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 28px; }
  .stat-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; padding: 22px;
    position: relative; overflow: hidden;
  }
  .stat-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  }
  .stat-card.orange::before { background: var(--accent); }
  .stat-card.cyan::before { background: var(--accent2); }
  .stat-card.green::before { background: var(--accent3); }
  .stat-card.purple::before { background: #a259ff; }
  .stat-label { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
  .stat-value { font-family: 'Bebas Neue', sans-serif; font-size: 44px; letter-spacing: 2px; line-height: 1; }
  .stat-value.orange { color: var(--accent); }
  .stat-value.cyan { color: var(--accent2); }
  .stat-value.green { color: var(--accent3); }
  .stat-value.purple { color: #a259ff; }
  .stat-sub { font-size: 12px; color: var(--muted); margin-top: 6px; }
  .chart-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; margin-bottom: 28px; }
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 24px; }
  .card-title { font-size: 13px; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; }
  .add-workout-section { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 28px; }
  .input { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 10px 16px; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none; transition: border .2s; }
  .input:focus { border-color: var(--accent); }
  .workout-log { display: flex; flex-direction: column; gap: 10px; }
  .workout-item {
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 12px; padding: 14px 18px;
    display: flex; justify-content: space-between; align-items: center;
  }
  .workout-item .w-name { font-weight: 600; font-size: 15px; }
  .workout-item .w-meta { font-size: 13px; color: var(--muted); margin-top: 2px; }
  .workout-item .w-cal { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--accent3); font-weight: 600; }
  .streak-display { text-align: center; padding: 20px 0; }
  .streak-num { font-family: 'Bebas Neue', sans-serif; font-size: 72px; color: var(--accent); }
  .streak-lbl { font-size: 14px; color: var(--muted); }
  .streak-fire { font-size: 36px; }

  /* EXERCISES */
  .ex-filters { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 28px; }
  .filter-btn { padding: 7px 16px; border-radius: 100px; border: 1.5px solid var(--border); background: none; color: var(--muted); font-family: 'DM Sans', sans-serif; font-size: 13px; cursor: pointer; transition: all .2s; }
  .filter-btn:hover { border-color: var(--accent); color: var(--accent); }
  .filter-btn.active { background: var(--accent); border-color: var(--accent); color: white; }
  .ex-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
  .ex-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; overflow: hidden; transition: all .3s;
    cursor: pointer;
  }
  .ex-card:hover { border-color: var(--accent2); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,229,255,0.08); }
  .ex-img { height: 160px; display: flex; align-items: center; justify-content: center; font-size: 72px; }
  .ex-body { padding: 18px; }
  .ex-name { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
  .ex-meta { display: flex; gap: 10px; align-items: center; margin-bottom: 12px; flex-wrap: wrap; }
  .badge { display: inline-flex; padding: 3px 10px; border-radius: 6px; font-size: 11px; font-weight: 600; letter-spacing: 0.5px; }
  .badge-easy { background: rgba(184,255,87,0.15); color: var(--accent3); }
  .badge-medium { background: rgba(0,229,255,0.15); color: var(--accent2); }
  .badge-hard { background: rgba(255,92,40,0.15); color: var(--accent); }
  .badge-group { background: rgba(162,89,255,0.15); color: #a259ff; }
  .ex-reps { font-size: 13px; color: var(--muted); }
  .ex-desc { font-size: 13px; color: var(--muted); line-height: 1.5; }
  .modal-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(0,0,0,0.8); backdrop-filter: blur(10px);
    display: flex; align-items: center; justify-content: center; padding: 20px;
  }
  .modal {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 20px; padding: 36px; max-width: 480px; width: 100%;
    animation: slideUp .3s ease;
  }
  @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal h3 { font-family: 'Bebas Neue', sans-serif; font-size: 32px; letter-spacing: 2px; margin-bottom: 16px; }
  .modal-icon { font-size: 64px; text-align: center; margin-bottom: 20px; }
  .modal-close { position: absolute; top: 20px; right: 20px; background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 6px 12px; color: var(--muted); cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 13px; }
  .modal-close:hover { color: var(--text); }

  /* MEALS */
  .meals-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 28px; }
  .meal-section h3 { font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--muted); margin-bottom: 14px; }
  .meal-item { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 12px 16px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }
  .meal-name { font-weight: 600; font-size: 14px; }
  .meal-cal { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--accent); }
  .calorie-ring { text-align: center; padding: 10px 0; }
  .ring-num { font-family: 'Bebas Neue', sans-serif; font-size: 52px; color: var(--accent3); }
  .ring-lbl { font-size: 13px; color: var(--muted); }
  .add-meal-form { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 20px; }
  .macros-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .macro-card { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 16px; text-align: center; }
  .macro-val { font-family: 'Bebas Neue', sans-serif; font-size: 36px; }
  .macro-lbl { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }

  /* LOGIN */
  .login-wrap { display: flex; align-items: center; justify-content: center; min-height: calc(100vh - 64px); padding: 40px 24px; }
  .login-card { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 48px; width: 100%; max-width: 440px; }
  .login-logo { font-family: 'Bebas Neue', sans-serif; font-size: 36px; letter-spacing: 3px; color: var(--accent); text-align: center; margin-bottom: 8px; }
  .login-sub { text-align: center; color: var(--muted); font-size: 14px; margin-bottom: 36px; }
  .form-group { margin-bottom: 18px; }
  .form-label { font-size: 13px; font-weight: 600; color: var(--muted); margin-bottom: 8px; display: block; text-transform: uppercase; letter-spacing: 0.5px; }
  .form-input { width: 100%; background: var(--surface2); border: 1.5px solid var(--border); border-radius: 10px; padding: 12px 16px; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 15px; outline: none; transition: border .2s; }
  .form-input:focus { border-color: var(--accent); }
  .form-submit { width: 100%; padding: 14px; background: var(--accent); border: none; border-radius: 12px; color: white; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; cursor: pointer; transition: all .2s; margin-top: 8px; }
  .form-submit:hover { background: #ff7040; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(255,92,40,0.35); }
  .divider { text-align: center; color: var(--muted); font-size: 13px; margin: 20px 0; position: relative; }
  .divider::before, .divider::after { content: ''; position: absolute; top: 50%; width: 40%; height: 1px; background: var(--border); }
  .divider::before { left: 0; } .divider::after { right: 0; }
  .social-btn { width: 100%; padding: 12px; background: var(--surface2); border: 1.5px solid var(--border); border-radius: 10px; color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; transition: all .2s; }
  .social-btn:hover { border-color: var(--accent2); }
  .toggle-form { text-align: center; margin-top: 24px; font-size: 14px; color: var(--muted); }
  .toggle-form span { color: var(--accent); cursor: pointer; font-weight: 600; }
  .toggle-form span:hover { text-decoration: underline; }

  /* BMI */
  .bmi-section { margin-top: 40px; }
  .bmi-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 28px; }
  .bmi-form { display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 12px; align-items: end; margin-bottom: 24px; }
  .bmi-result { display: flex; gap: 24px; align-items: center; flex-wrap: wrap; }
  .bmi-num { font-family: 'Bebas Neue', sans-serif; font-size: 72px; letter-spacing: 2px; }
  .bmi-scale { flex: 1; min-width: 200px; }
  .bmi-bar { height: 12px; border-radius: 100px; background: linear-gradient(90deg, #00e5ff 0%, #b8ff57 30%, #ff5c28 65%, #ff3860 100%); position: relative; margin: 16px 0 8px; }
  .bmi-indicator { position: absolute; top: 50%; transform: translate(-50%, -50%); width: 20px; height: 20px; background: white; border-radius: 50%; border: 3px solid #07070f; transition: left .5s; }
  .bmi-labels { display: flex; justify-content: space-between; font-size: 11px; color: var(--muted); }
  .bmi-cat { font-weight: 700; font-size: 18px; margin-bottom: 4px; }

  /* TOAST */
  .toast {
    position: fixed; bottom: 24px; right: 24px; z-index: 500;
    background: var(--surface2); border: 1px solid var(--accent3);
    border-radius: 12px; padding: 14px 20px;
    font-size: 14px; font-weight: 600; color: var(--accent3);
    animation: toastIn .3s ease;
    display: flex; align-items: center; gap: 10px;
  }
  @keyframes toastIn { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

  /* WEIGHT LOG */
  .weight-section { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 28px; }
  .weight-add { display: flex; gap: 10px; margin-bottom: 16px; flex-wrap: wrap; }
  .weight-list { display: flex; flex-direction: column; gap: 8px; max-height: 200px; overflow-y: auto; }
  .weight-item { background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 10px 14px; display: flex; justify-content: space-between; font-size: 14px; }
  .weight-item .w-date { color: var(--muted); font-size: 12px; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 100px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--muted); }

  /* RESPONSIVE */
  @media (max-width: 700px) {
    .chart-grid, .meals-grid, .weight-section, .bmi-form { grid-template-columns: 1fr; }
    nav .nav-links .nav-btn span { display: none; }
    .hero h1 { font-size: 56px; }
  }
`;

// ── Data ───────────────────────────────────────────────────────────────────────
const EXERCISES = [
  { id:1, name:"Push-Ups", emoji:"💪", muscle:"Chest", group:"Upper Body", reps:"3×15", difficulty:"easy", desc:"Classic upper-body compound. Keep core tight, elbows at 45°." },
  { id:2, name:"Squats", emoji:"🦵", muscle:"Quads", group:"Lower Body", reps:"4×12", difficulty:"medium", desc:"King of leg exercises. Drive through heels, chest tall." },
  { id:3, name:"Plank", emoji:"🧘", muscle:"Core", group:"Core", reps:"3×60s", difficulty:"medium", desc:"Isometric core builder. Engage glutes and brace the abs hard." },
  { id:4, name:"Lunges", emoji:"🚶", muscle:"Glutes", group:"Lower Body", reps:"3×10/leg", difficulty:"easy", desc:"Unilateral lower-body movement improving balance and strength." },
  { id:5, name:"Pull-Ups", emoji:"🏋️", muscle:"Back", group:"Upper Body", reps:"3×8", difficulty:"hard", desc:"Best back width exercise. Full hang to chin over bar." },
  { id:6, name:"Burpees", emoji:"⚡", muscle:"Full Body", group:"Cardio", reps:"4×10", difficulty:"hard", desc:"High-intensity full-body conditioning. Explosive jump at top." },
  { id:7, name:"Deadlift", emoji:"🏗️", muscle:"Hamstrings", group:"Lower Body", reps:"4×6", difficulty:"hard", desc:"Posterior chain king. Neutral spine, hinge from hips." },
  { id:8, name:"Mountain Climbers", emoji:"🧗", muscle:"Core", group:"Cardio", reps:"3×30s", difficulty:"medium", desc:"Dynamic core and cardio combo. Keep hips level throughout." },
  { id:9, name:"Dips", emoji:"🤸", muscle:"Triceps", group:"Upper Body", reps:"3×12", difficulty:"medium", desc:"Excellent tricep and chest isolation. Control the descent." },
  { id:10, name:"Jump Rope", emoji:"🪢", muscle:"Cardio", group:"Cardio", reps:"5min", difficulty:"easy", desc:"Underrated cardio tool. Great for warm-up and conditioning." },
  { id:11, name:"Sit-Ups", emoji:"🎯", muscle:"Abs", group:"Core", reps:"3×20", difficulty:"easy", desc:"Classic ab builder. Control the movement, no neck pull." },
  { id:12, name:"Glute Bridge", emoji:"🌉", muscle:"Glutes", group:"Lower Body", reps:"3×15", difficulty:"easy", desc:"Activates glutes and hamstrings. Squeeze hard at the top." },
];

const WEEK_DATA = [
  { day:"Mon", cals:420, workouts:1 }, { day:"Tue", cals:0, workouts:0 },
  { day:"Wed", cals:650, workouts:2 }, { day:"Thu", cals:310, workouts:1 },
  { day:"Fri", cals:720, workouts:2 }, { day:"Sat", cals:180, workouts:1 }, { day:"Sun", cals:0, workouts:0 }
];

const WEIGHT_HISTORY = [
  { date:"Jan 1", w:78 }, { date:"Jan 15", w:77.2 }, { date:"Feb 1", w:76.5 },
  { date:"Feb 15", w:75.8 }, { date:"Mar 1", w:75.1 }, { date:"Mar 15", w:74.4 }, { date:"Apr 1", w:73.9 }
];

// ── Toast ──────────────────────────────────────────────────────────────────────
function Toast({ msg, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2800); return () => clearTimeout(t); }, []);
  return <div className="toast">✅ {msg}</div>;
}

// ── Nav ────────────────────────────────────────────────────────────────────────
function Nav({ page, setPage, loggedIn, setLoggedIn }) {
  return (
    <nav>
      <div className="nav-logo" onClick={() => setPage("home")}>FIT<span>TRACK</span></div>
      <div className="nav-links">
        {["home","dashboard","exercises","meals"].map(p => (
          <button key={p} className={`nav-btn ${page===p?"active":""}`} onClick={() => setPage(p)}>
            <span style={{textTransform:"capitalize"}}>{p}</span>
          </button>
        ))}
      </div>
      <div className="nav-right">
        {loggedIn
          ? <button className="btn btn-ghost btn-sm" onClick={() => setLoggedIn(false)}>Log Out</button>
          : <button className="btn btn-primary btn-sm" onClick={() => setPage("login")}>Login</button>
        }
      </div>
    </nav>
  );
}

// ── Home ───────────────────────────────────────────────────────────────────────
function Home({ setPage }) {
  return (
    <>
      <div className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-badge">🔥 #1 FITNESS TRACKER</div>
        <h1>TRACK YOUR<span className="line2">PROGRESS</span></h1>
        <p>Log workouts, count calories, and monitor your body transformation — all in one powerful dashboard.</p>
        <div className="hero-btns">
          <button className="btn btn-primary btn-lg" onClick={() => setPage("dashboard")}>Start Training →</button>
          <button className="btn btn-ghost btn-lg" onClick={() => setPage("exercises")}>Browse Exercises</button>
        </div>
        <div className="hero-stats">
          {[["12K+","Active Users"],["500+","Exercises"],["98%","Success Rate"],["24/7","Tracking"]].map(([n,l]) => (
            <div key={l} className="hero-stat"><div className="num">{n}</div><div className="lbl">{l}</div></div>
          ))}
        </div>
      </div>
      <div className="features">
        <div className="section-title">EVERYTHING YOU NEED</div>
        <div className="section-sub">Built for athletes who demand results</div>
        <div className="features-grid">
          {[
            ["🏋️","Workout Logger","Log every set, rep, and exercise. Build streaks that keep you accountable."],
            ["🍽️","Meal Tracker","Count macros and calories effortlessly. Stay in your daily targets."],
            ["📊","Progress Charts","Visualize your transformation week by week with beautiful data charts."],
            ["⚖️","BMI Calculator","Track your BMI and body metrics with real-time feedback."],
            ["🔥","Streak System","Build daily streaks that motivate you to show up every single day."],
            ["💡","Exercise Library","12+ exercises with instructions, reps, difficulty, and muscle groups."],
          ].map(([icon,title,desc]) => (
            <div key={title} className="feature-card">
              <div className="feature-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ── Dashboard ──────────────────────────────────────────────────────────────────
function Dashboard({ toast }) {
  const [workouts, setWorkouts] = useState([
    { id:1, name:"Morning Run", duration:30, cals:310 },
    { id:2, name:"Push-Up Circuit", duration:20, cals:185 },
  ]);
  const [wName, setWName] = useState("");
  const [wDur, setWDur] = useState("");
  const [weights, setWeights] = useState(WEIGHT_HISTORY);
  const [newWeight, setNewWeight] = useState("");
  const streak = 7;
  const totalCals = workouts.reduce((s, w) => s + w.cals, 0);

  function addWorkout() {
    if (!wName.trim()) return;
    const cals = Math.round((parseInt(wDur)||20) * 8.5);
    setWorkouts(prev => [...prev, { id: Date.now(), name: wName, duration: parseInt(wDur)||20, cals }]);
    toast("Workout added!");
    setWName(""); setWDur("");
  }
  function removeWorkout(id) { setWorkouts(prev => prev.filter(w => w.id !== id)); }
  function addWeight() {
    if (!newWeight) return;
    const today = new Date().toLocaleDateString("en-US",{month:"short",day:"numeric"});
    setWeights(prev => [...prev, { date: today, w: parseFloat(newWeight) }]);
    toast("Weight logged!");
    setNewWeight("");
  }

  return (
    <div className="page">
      <div className="dash-header">
        <h2>YOUR DASHBOARD</h2>
        <p>Keep pushing. Every rep counts.</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card orange"><div className="stat-label">Calories Burned</div><div className="stat-value orange">{totalCals}</div><div className="stat-sub">This week</div></div>
        <div className="stat-card cyan"><div className="stat-label">Workouts</div><div className="stat-value cyan">{workouts.length}</div><div className="stat-sub">This week</div></div>
        <div className="stat-card green"><div className="stat-label">Current Weight</div><div className="stat-value green">{weights[weights.length-1]?.w}</div><div className="stat-sub">kg — keep going</div></div>
        <div className="stat-card purple"><div className="stat-label">Streak</div><div className="stat-value purple">{streak}</div><div className="stat-sub">Days 🔥</div></div>
      </div>
      <div className="chart-grid">
        <div className="card">
          <div className="card-title">Calories Burned This Week</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={WEEK_DATA} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e36" />
              <XAxis dataKey="day" tick={{ fill:"#6b6a85", fontSize:12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:"#6b6a85", fontSize:12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:"#0f0f1c", border:"1px solid #1e1e36", borderRadius:10, color:"#f0eff8" }} />
              <Bar dataKey="cals" fill="#ff5c28" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Current Streak</div>
          <div className="streak-display">
            <div className="streak-fire">🔥</div>
            <div className="streak-num">{streak}</div>
            <div className="streak-lbl">DAYS IN A ROW</div>
          </div>
        </div>
      </div>
      <div className="weight-section">
        <div className="card">
          <div className="card-title">Weight Progress (kg)</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={weights}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e36" />
              <XAxis dataKey="date" tick={{ fill:"#6b6a85", fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis domain={["auto","auto"]} tick={{ fill:"#6b6a85", fontSize:11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:"#0f0f1c", border:"1px solid #1e1e36", borderRadius:10, color:"#f0eff8" }} />
              <Line type="monotone" dataKey="w" stroke="#00e5ff" strokeWidth={2.5} dot={{ r:4, fill:"#00e5ff" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Log Weight</div>
          <div className="weight-add">
            <input className="input" placeholder="e.g. 74.5" type="number" value={newWeight} onChange={e => setNewWeight(e.target.value)} style={{width:120}} />
            <span style={{color:"var(--muted)",alignSelf:"center",fontSize:14}}>kg</span>
            <button className="btn btn-cyan btn-sm" onClick={addWeight}>Add</button>
          </div>
          <div className="weight-list">
            {[...weights].reverse().map((w,i) => (
              <div key={i} className="weight-item"><span>{w.w} kg</span><span className="w-date">{w.date}</span></div>
            ))}
          </div>
        </div>
      </div>
      <div style={{marginBottom:16}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,letterSpacing:2,marginBottom:14}}>LOG A WORKOUT</div>
        <div className="add-workout-section">
          <input className="input" placeholder="Workout name…" value={wName} onChange={e => setWName(e.target.value)} style={{flex:1,minWidth:160}} />
          <input className="input" placeholder="Duration (min)" type="number" value={wDur} onChange={e => setWDur(e.target.value)} style={{width:140}} />
          <button className="btn btn-primary" onClick={addWorkout}>+ Add Workout</button>
        </div>
      </div>
      <div className="workout-log">
        {workouts.map(w => (
          <div key={w.id} className="workout-item">
            <div>
              <div className="w-name">{w.name}</div>
              <div className="w-meta">⏱ {w.duration} min</div>
            </div>
            <div style={{display:"flex",gap:12,alignItems:"center"}}>
              <div className="w-cal">🔥 {w.cals} cal</div>
              <button className="btn btn-sm" style={{background:"rgba(255,56,96,0.15)",color:"var(--danger)",border:"1px solid rgba(255,56,96,0.3)"}} onClick={() => removeWorkout(w.id)}>✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Exercises ──────────────────────────────────────────────────────────────────
function Exercises({ toast }) {
  const groups = ["All","Upper Body","Lower Body","Core","Cardio"];
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const filtered = filter === "All" ? EXERCISES : EXERCISES.filter(e => e.group === filter);
  return (
    <div className="page">
      <div className="dash-header"><h2>EXERCISE LIBRARY</h2><p>Master your form. Own your reps.</p></div>
      <div className="ex-filters">
        {groups.map(g => (
          <button key={g} className={`filter-btn ${filter===g?"active":""}`} onClick={() => setFilter(g)}>{g}</button>
        ))}
      </div>
      <div className="ex-grid">
        {filtered.map(ex => (
          <div key={ex.id} className="ex-card" onClick={() => setSelected(ex)}>
            <div className="ex-img" style={{background:`linear-gradient(135deg, var(--surface2), var(--surface))`}}>{ex.emoji}</div>
            <div className="ex-body">
              <div className="ex-name">{ex.name}</div>
              <div className="ex-meta">
                <span className={`badge badge-${ex.difficulty}`}>{ex.difficulty.toUpperCase()}</span>
                <span className="badge badge-group">{ex.muscle}</span>
              </div>
              <div className="ex-reps">📍 {ex.reps}</div>
            </div>
          </div>
        ))}
      </div>
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" style={{position:"relative"}} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕ Close</button>
            <div className="modal-icon">{selected.emoji}</div>
            <h3>{selected.name}</h3>
            <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
              <span className={`badge badge-${selected.difficulty}`}>{selected.difficulty.toUpperCase()}</span>
              <span className="badge badge-group">{selected.muscle}</span>
              <span style={{fontSize:13,color:"var(--muted)"}}>Group: {selected.group}</span>
            </div>
            <p style={{color:"var(--muted)",lineHeight:1.7,marginBottom:20}}>{selected.desc}</p>
            <div style={{background:"var(--surface2)",borderRadius:12,padding:"16px 20px",marginBottom:20}}>
              <div style={{fontSize:13,color:"var(--muted)",marginBottom:4,textTransform:"uppercase",letterSpacing:1}}>Recommended Sets × Reps</div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:22,color:"var(--accent3)"}}>{selected.reps}</div>
            </div>
            <button className="btn btn-primary" style={{width:"100%"}} onClick={() => { toast(`${selected.name} added to today's workout!`); setSelected(null); }}>
              + Add to Today's Workout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Meals ──────────────────────────────────────────────────────────────────────
function Meals({ toast }) {
  const [meals, setMeals] = useState([
    { id:1, name:"Oatmeal + Banana", time:"Breakfast", cal:380, protein:12, carbs:68, fat:6 },
    { id:2, name:"Grilled Chicken Rice", time:"Lunch", cal:520, protein:42, carbs:55, fat:9 },
    { id:3, name:"Protein Shake", time:"Snack", cal:180, protein:30, carbs:12, fat:3 },
  ]);
  const [mName, setMName] = useState("");
  const [mCal, setMCal] = useState("");
  const [mTime, setMTime] = useState("Breakfast");
  const [mProtein, setMProtein] = useState("");
  const goal = 2200;
  const totalCal = meals.reduce((s,m) => s+m.cal, 0);
  const totalProtein = meals.reduce((s,m) => s+m.protein, 0);
  const totalCarbs = meals.reduce((s,m) => s+m.carbs, 0);
  const totalFat = meals.reduce((s,m) => s+m.fat, 0);
  const pct = Math.min(100, Math.round(totalCal/goal*100));

  function addMeal() {
    if (!mName.trim() || !mCal) return;
    setMeals(prev => [...prev, { id: Date.now(), name: mName, time: mTime, cal: parseInt(mCal), protein: parseInt(mProtein)||0, carbs:0, fat:0 }]);
    toast("Meal logged!");
    setMName(""); setMCal(""); setMProtein("");
  }
  function removeMeal(id) { setMeals(prev => prev.filter(m => m.id !== id)); }

  const times = ["Breakfast","Lunch","Dinner","Snack"];

  return (
    <div className="page">
      <div className="dash-header"><h2>NUTRITION TRACKER</h2><p>Fuel your gains right.</p></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:28,flexWrap:"wrap"}}>
        <div className="stat-card orange"><div className="stat-label">Calories Today</div><div className="stat-value orange">{totalCal}</div><div className="stat-sub">Goal: {goal} kcal ({pct}%)</div></div>
        <div className="stat-card cyan"><div className="stat-label">Remaining</div><div className="stat-value cyan">{Math.max(0,goal-totalCal)}</div><div className="stat-sub">kcal to goal</div></div>
        <div className="stat-card green"><div className="stat-label">Protein</div><div className="stat-value green">{totalProtein}g</div><div className="stat-sub">Daily intake</div></div>
      </div>
      <div className="card" style={{marginBottom:20}}>
        <div className="card-title">Calorie Progress</div>
        <div style={{height:12,background:"var(--surface2)",borderRadius:100,overflow:"hidden",margin:"8px 0"}}>
          <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg, var(--accent2), var(--accent3))`,borderRadius:100,transition:"width .5s"}} />
        </div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"var(--muted)"}}>
          <span>{totalCal} eaten</span><span>{goal} goal</span>
        </div>
      </div>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:2,marginBottom:14}}>LOG A MEAL</div>
      <div className="add-meal-form">
        <input className="input" placeholder="Meal name…" value={mName} onChange={e=>setMName(e.target.value)} style={{flex:1,minWidth:140}} />
        <input className="input" placeholder="Calories" type="number" value={mCal} onChange={e=>setMCal(e.target.value)} style={{width:110}} />
        <input className="input" placeholder="Protein (g)" type="number" value={mProtein} onChange={e=>setMProtein(e.target.value)} style={{width:120}} />
        <select className="input" value={mTime} onChange={e=>setMTime(e.target.value)} style={{width:130}}>
          {times.map(t => <option key={t}>{t}</option>)}
        </select>
        <button className="btn btn-green" onClick={addMeal}>+ Add</button>
      </div>
      <div className="meals-grid">
        {times.map(t => (
          <div key={t}>
            <div className="meal-section">
              <h3>{t}</h3>
              {meals.filter(m => m.time === t).length === 0
                ? <div style={{color:"var(--muted)",fontSize:13,padding:"10px 0"}}>No meals logged</div>
                : meals.filter(m => m.time === t).map(m => (
                  <div key={m.id} className="meal-item">
                    <div>
                      <div className="meal-name">{m.name}</div>
                      {m.protein > 0 && <div style={{fontSize:12,color:"var(--muted)"}}>{m.protein}g protein</div>}
                    </div>
                    <div style={{display:"flex",gap:10,alignItems:"center"}}>
                      <div className="meal-cal">{m.cal} cal</div>
                      <button className="btn btn-sm" style={{background:"rgba(255,56,96,0.1)",color:"var(--danger)",border:"none",padding:"4px 8px"}} onClick={() => removeMeal(m.id)}>✕</button>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        ))}
      </div>
      <div className="macros-grid">
        {[["Protein",totalProtein+"g","var(--accent2)"],["Carbs",totalCarbs+"g","var(--accent3)"],["Fat",totalFat+"g","var(--accent)"]].map(([l,v,c]) => (
          <div key={l} className="macro-card">
            <div className="macro-val" style={{color:c}}>{v}</div>
            <div className="macro-lbl">{l}</div>
          </div>
        ))}
      </div>
      <div className="bmi-section">
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,letterSpacing:3,marginBottom:20}}>BMI CALCULATOR</div>
        <BMICalc />
      </div>
    </div>
  );
}

// ── BMI ────────────────────────────────────────────────────────────────────────
function BMICalc() {
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const [age, setAge] = useState("");
  const [bmi, setBmi] = useState(null);
  function calc() {
    const hm = parseFloat(h)/100;
    const wkg = parseFloat(w);
    if (!hm || !wkg) return;
    setBmi((wkg/(hm*hm)).toFixed(1));
  }
  const cat = bmi ? (bmi<18.5?"Underweight":bmi<25?"Normal Weight":bmi<30?"Overweight":"Obese") : null;
  const catColor = bmi ? (bmi<18.5?"var(--accent2)":bmi<25?"var(--accent3)":bmi<30?"var(--accent)":"var(--danger)") : null;
  const indLeft = bmi ? `${Math.min(95,Math.max(2,(bmi-10)/30*100))}%` : "0%";
  return (
    <div className="bmi-card">
      <div className="bmi-form">
        <div className="form-group" style={{marginBottom:0}}>
          <label className="form-label">Height (cm)</label>
          <input className="form-input" type="number" placeholder="175" value={h} onChange={e=>setH(e.target.value)} />
        </div>
        <div className="form-group" style={{marginBottom:0}}>
          <label className="form-label">Weight (kg)</label>
          <input className="form-input" type="number" placeholder="70" value={w} onChange={e=>setW(e.target.value)} />
        </div>
        <div className="form-group" style={{marginBottom:0}}>
          <label className="form-label">Age (optional)</label>
          <input className="form-input" type="number" placeholder="25" value={age} onChange={e=>setAge(e.target.value)} />
        </div>
        <button className="btn btn-primary" style={{alignSelf:"end",padding:"12px 24px"}} onClick={calc}>Calculate</button>
      </div>
      {bmi && (
        <div className="bmi-result">
          <div>
            <div style={{fontSize:13,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Your BMI</div>
            <div className="bmi-num" style={{color:catColor}}>{bmi}</div>
          </div>
          <div className="bmi-scale" style={{flex:1}}>
            <div className="bmi-cat" style={{color:catColor}}>{cat}</div>
            <div style={{fontSize:13,color:"var(--muted)",marginBottom:8}}>Based on WHO standards</div>
            <div className="bmi-bar">
              <div className="bmi-indicator" style={{left:indLeft}} />
            </div>
            <div className="bmi-labels">
              <span>Underweight</span><span>Normal</span><span>Overweight</span><span>Obese</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Login ──────────────────────────────────────────────────────────────────────
function Login({ setPage, setLoggedIn }) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");
  function submit() {
    if (!email || !pass) return;
    setLoggedIn(true);
    setPage("dashboard");
  }
  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-logo">FITTRACK</div>
        <div className="login-sub">{isSignup ? "Create your account" : "Welcome back, athlete"}</div>
        {isSignup && (
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" placeholder="John Doe" value={name} onChange={e=>setName(e.target.value)} />
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" placeholder="athlete@example.com" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} />
        </div>
        <button className="form-submit" onClick={submit}>{isSignup ? "Create Account" : "Sign In"}</button>
        <div className="divider">or</div>
        <button className="social-btn">🌐 Continue with Google</button>
        <div className="toggle-form">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <span onClick={() => setIsSignup(!isSignup)}>{isSignup ? "Sign In" : "Sign Up"}</span>
        </div>
      </div>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [loggedIn, setLoggedIn] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  function toast(msg) { setToastMsg(msg); }

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <Nav page={page} setPage={setPage} loggedIn={loggedIn} setLoggedIn={setLoggedIn} />
        {page === "home"       && <Home setPage={setPage} />}
        {page === "dashboard"  && <Dashboard toast={toast} />}
        {page === "exercises"  && <Exercises toast={toast} />}
        {page === "meals"      && <Meals toast={toast} />}
        {page === "login"      && <Login setPage={setPage} setLoggedIn={setLoggedIn} />}
        {toastMsg && <Toast msg={toastMsg} onDone={() => setToastMsg(null)} />}
      </div>
    </>
  );
}
