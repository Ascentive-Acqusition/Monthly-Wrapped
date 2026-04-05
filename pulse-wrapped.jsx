import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════════════
   PULSE MONTHLY WRAPPED
   Brand: dark bg, warm amber/gold radial glows, glassy gold-bordered cards,
   rounded modern sans-serif, uppercase spaced labels, monospace stat numbers
   ═══════════════════════════════════════════════════════════════════════ */

// ── Google Font injection ──────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Space+Mono:wght@400;700&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const FONT = "'Plus Jakarta Sans', -apple-system, sans-serif";
const MONO = "'Space Mono', 'SF Mono', monospace";

// ── Colours ────────────────────────────────────────────────────────────
const C = {
  bg: "#0c0a09", card: "rgba(255,255,255,0.03)", cardBorder: "rgba(196,168,130,0.18)",
  cardHover: "rgba(255,255,255,0.06)", amber: "#c4a882", amberBright: "#e8c88a",
  gold: "rgba(196,168,130,0.35)", text: "#fff", textMuted: "rgba(255,255,255,0.45)",
  textDim: "rgba(255,255,255,0.25)", green: "#6ee7a0", red: "#f87171",
  purple: "#c084fc", pink: "#f472b6", orange: "#f59e0b", blue: "#38bdf8",
};

// ── Platform data ──────────────────────────────────────────────────────
const organicPlatforms = ["Instagram", "TikTok", "LinkedIn", "YouTube", "Facebook"];
const paidPlatforms = ["Instagram", "Facebook", "LinkedIn", "YouTube"];
const platformIcons = {
  Instagram: "📸", TikTok: "🎵", LinkedIn: "💼", YouTube: "▶️", Facebook: "👥",
};
const platformColors = {
  Instagram: "#E1306C", TikTok: "#00f2ea", LinkedIn: "#0A66C2",
  YouTube: "#FF0000", Facebook: "#1877F2",
};
const organicReasons = [
  "Highest reach-to-follower ratio this month — reels drove 3x more impressions than any other platform.",
  "Short-form videos under 15s dominated — average watch-through rate hit 78%, your best ever.",
  "Thought leadership posts sparked 4x more meaningful comments than other channels.",
  "Long-form tutorials got 2.8x the watch time — your audience stayed longer than anywhere else.",
  "Community posts and group engagement outpaced every other channel by 45% on saves.",
  "Carousel posts drove the highest save rate across all platforms this month.",
  "Duets and stitches pulled in 62% new audience — the discovery engine was working overtime.",
  "Newsletter-style posts hit 6.2% engagement — your professional audience is locked in.",
  "Shorts algorithm pushed your content to 3x more non-subscribers than last month.",
  "Stories drove 340% more profile visits than any other platform's equivalent format.",
];
const paidReasons = [
  "Lowest CPA at £2.40 — retargeting warm audiences through stories converted 4.2x better.",
  "Broad audience targeting delivered 3.1x ROAS — the algorithm found your buyers faster.",
  "Sponsored content drove highest-quality leads — 67% of demos came from this channel.",
  "Pre-roll ads hit 92% view-through rate — your creative stopped the scroll consistently.",
  "Carousel ads with social proof delivered the strongest CTR across all paid channels.",
  "Lead gen forms converted at 12.8% — the lowest friction path to a booked demo.",
  "Video ads under 10s had the best hook rate — 3.8x cheaper per result than static.",
  "Document ads drove 4x the engagement of single image — your audience wants depth.",
];

// ── Dummy data generator ───────────────────────────────────────────────
const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const monthFull = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const postTypes = ["Reel","Carousel","Story","Post","Video","Short"];
const hookLines = [
  "Client result reveal — how we took them from 0 to 12K reach in 30 days",
  "3 things nobody tells you about scaling on socials",
  "We tested posting at 5am for 30 days — here's what happened",
  "Stop doing this if you want to grow on Instagram",
  "The strategy that doubled our engagement in 2 weeks",
  "Why your content isn't reaching anyone (and how to fix it)",
  "We spent £500 on ads so you don't have to — the results",
  "The Tuesday morning secret that changed everything",
  "How one reel got us 47 leads in 24 hours",
  "Our best-performing post format revealed",
  "Behind the scenes of a 100K reach month",
  "The engagement hack that actually works",
  "What we learned from posting every day for 90 days",
  "This content pillar outperforms everything else 3:1",
  "How we turned 84 link taps into 11 demos",
  "The algorithm shift nobody is talking about",
  "Our content strategy broken down step by step",
  "Why short-form video is still king",
  "The post that broke our analytics dashboard",
  "From 2K to 20K followers: the full playbook",
  "One simple tweak that boosted saves by 340%",
  "The truth about engagement pods and growth hacks",
  "Our content calendar — steal this",
  "How to create scroll-stopping hooks every time",
  "The metric nobody tracks but should",
  "We A/B tested 50 thumbnails — clear winner emerged",
  "Your posting schedule is wrong — here's proof",
];
const days = ["Monday","Tuesday","Wednesday","Thursday","Friday"];
const timeSlots = ["7–9am","9–11am","11am–1pm","1–3pm","3–5pm"];
const campaignNames = ["Spring Awareness","Q2 Launch","Summer Push","Back to School","Autumn Engage","Holiday Blast","New Year Kickoff","Brand Refresh","Product Drop","Community Drive","Winter Warm-up","Year-End Sprint"];
const insightPool = [
  "Reels outperformed carousels by 2.4x this month",
  "Your audience is most active between 9–11am on weekdays",
  "Video content under 15s gets 60% more shares",
  "LinkedIn posts with questions get 3x more comments",
  "Follower growth rate accelerated 22% vs last month",
  "Story polls drove 180% more profile visits",
  "Hashtag reach contributed to 35% of impressions",
  "Saves-to-reach ratio hit an all-time high",
  "Cross-posting to TikTok doubled your video views",
  "Engagement peaks on Tuesdays and Thursdays",
];

function seed(y, m) { return y * 100 + m; }
function rng(s, min, max) { return Math.floor(min + ((s * 9301 + 49297) % 233280) / 233280 * (max - min)); }

function genMonth(y, m) {
  const s = seed(y, m);
  const r = (a, b) => rng(s + a * 7 + b, a, b);
  const base = 80000 + (y - 2024) * 40000 + m * 3000;
  const reach = base + rng(s, 0, 30000);
  const eng = (2.5 + rng(s + 1, 0, 100) / 30).toFixed(1);
  const linkTaps = Math.floor(reach * (0.012 + rng(s + 2, 0, 100) / 5000));
  const leads = Math.floor(linkTaps * (0.018 + rng(s + 3, 0, 100) / 8000));
  const demos = Math.floor(leads * (0.1 + rng(s + 4, 0, 100) / 1000));
  const followers = 4200 + (y - 2024) * 2800 + m * 200 + rng(s + 5, 0, 800);
  const fGrowth = rng(s + 6, 80, 600);
  const posts = rng(s + 7, 18, 42);
  const adSpend = rng(s + 8, 300, 1200);
  const bestDay = days[(s + m) % 5];
  const bestTime = timeSlots[(s + y) % 5];
  const reachLift = rng(s + 9, 20, 55);
  const topPosts = [0,1,2].map(i => ({
    platform: organicPlatforms[(s + i) % 5],
    type: postTypes[(s + i * 3) % 6],
    hook: hookLines[(s + i * 7 + m) % hookLines.length],
    reach: Math.floor(reach * (0.08 - i * 0.015) + rng(s + i * 11, 0, 3000)),
    engagement: (parseFloat(eng) + 1.5 - i * 0.4 + rng(s + i * 13, 0, 100) / 100).toFixed(1),
    saves: rng(s + i * 17, 200, 2400 - i * 500),
  }));
  const c1 = campaignNames[s % 12], c2 = campaignNames[(s + 3) % 12];
  const c1s = Math.floor(adSpend * 0.6), c2s = adSpend - c1s;
  const c1sess = rng(s + 20, 300, 900), c2sess = rng(s + 21, 50, 200);
  const organicApp = organicPlatforms[(s + m * 3) % 5];
  const paidApp = paidPlatforms[(s + m * 2 + 1) % 4];
  // Platform-specific organic stats
  const orgReach = Math.floor(reach * (0.35 + rng(s + 40, 0, 100) / 500));
  const orgEng = (parseFloat(eng) + 0.8 + rng(s + 41, 0, 100) / 80).toFixed(1);
  const orgImpressions = Math.floor(orgReach * (2.2 + rng(s + 42, 0, 100) / 100));
  const orgFollowersGained = rng(s + 43, 40, 380);
  const orgPostCount = rng(s + 44, 6, 18);
  const orgSaves = rng(s + 45, 120, 1800);
  // Platform-specific paid stats
  const paidSpend = Math.floor(adSpend * (0.4 + rng(s + 50, 0, 100) / 400));
  const paidImpressions = Math.floor(paidSpend * (rng(s + 51, 80, 220)));
  const paidClicks = Math.floor(paidImpressions * (0.01 + rng(s + 52, 0, 100) / 4000));
  const paidCPA = (paidSpend / Math.max(1, rng(s + 53, 8, 60))).toFixed(2);
  const paidCTR = (paidClicks / Math.max(1, paidImpressions) * 100).toFixed(2);
  const paidConversions = rng(s + 54, 4, 45);
  const paidROAS = (paidConversions * rng(s + 55, 20, 80) / paidSpend).toFixed(1);
  return {
    year: y, month: m, reach, engagement: parseFloat(eng), linkTaps, leads, demos,
    followers, followerGrowth: fGrowth, totalPosts: posts, adSpend,
    bestDay, bestTime, reachLift, topPosts,
    campaign1: c1, campaign2: c2, c1Spend: c1s, c2Spend: c2s,
    c1Sessions: c1sess, c2Sessions: c2sess,
    c1ROAS: (c1sess / c1s * rng(s + 22, 80, 120) / 100).toFixed(1),
    c2ROAS: (c2sess / c2s * rng(s + 23, 80, 120) / 100).toFixed(1),
    insights: [0,1,2].map(i => insightPool[(s + i * 4 + m) % insightPool.length]),
    reachChange: rng(s + 30, -5, 25),
    organicApp, paidApp,
    organicReason: organicReasons[(s + m) % organicReasons.length],
    paidReason: paidReasons[(s + m + 2) % paidReasons.length],
    organicStats: { reach: orgReach, engagement: orgEng, impressions: orgImpressions, followersGained: orgFollowersGained, posts: orgPostCount, saves: orgSaves },
    paidStats: { spend: paidSpend, impressions: paidImpressions, clicks: paidClicks, cpa: paidCPA, ctr: paidCTR, conversions: paidConversions, roas: paidROAS },
  };
}

const allData = {};
for (let y = 2024; y <= 2026; y++) {
  const mx = y === 2026 ? 3 : 12;
  for (let m = 1; m <= mx; m++) allData[`${y}-${m}`] = genMonth(y, m);
}
const allVals = Object.values(allData);
const allTime = {
  totalReach: allVals.reduce((s, d) => s + d.reach, 0),
  avgEng: (allVals.reduce((s, d) => s + d.engagement, 0) / 27).toFixed(1),
  totalTaps: allVals.reduce((s, d) => s + d.linkTaps, 0),
  totalDemos: allVals.reduce((s, d) => s + d.demos, 0),
  totalPosts: allVals.reduce((s, d) => s + d.totalPosts, 0),
  totalSpend: allVals.reduce((s, d) => s + d.adSpend, 0),
  bestMonth: allVals.reduce((a, b) => a.reach > b.reach ? a : b),
  bestPost: (() => { let b = null; allVals.forEach(d => d.topPosts.forEach(p => { if (!b || p.reach > b.reach) b = { ...p, year: d.year, month: d.month }; })); return b; })(),
};

const fmt = n => { if (n >= 1e6) return (n/1e6).toFixed(1)+"M"; if (n >= 1e4) return Math.round(n/1e3)+"K"; if (n >= 1e3) return (n/1e3).toFixed(1)+"K"; return n.toLocaleString(); };

// ── Subcomponents ──────────────────────────────────────────────────────
function Glow({ color = "rgba(180,120,60,0.25)", x = "50%", y = "40%", size = "60vw" }) {
  return <div style={{ position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0 }}>
    <div style={{ position:"absolute",left:x,top:y,transform:"translate(-50%,-50%)",width:size,height:size,maxWidth:700,maxHeight:700,borderRadius:"50%",background:`radial-gradient(circle,${color} 0%,transparent 70%)`,filter:"blur(50px)" }}/>
  </div>;
}

function Stat({ label, value, accent, small }) {
  return <div style={{ background:C.card,border:`1px solid ${C.cardBorder}`,borderRadius:14,padding:small?"14px 12px":"20px 16px",textAlign:"center",backdropFilter:"blur(20px)",flex:1,minWidth:small?90:120 }}>
    <div style={{ fontSize:small?20:28,fontWeight:700,letterSpacing:"-0.02em",color:accent||C.text,fontFamily:MONO }}>{value}</div>
    <div style={{ fontSize:small?8:10,fontWeight:600,letterSpacing:"0.14em",color:C.textDim,marginTop:6,textTransform:"uppercase",fontFamily:FONT }}>{label}</div>
  </div>;
}

function GlassCard({ children, style, hover, onClick }) {
  const [h, setH] = useState(false);
  return <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{
    background: h && hover ? C.cardHover : C.card,
    border: `1px solid ${h && hover ? "rgba(196,168,130,0.3)" : C.cardBorder}`,
    borderRadius: 16, backdropFilter: "blur(20px)",
    transition: "all 0.25s", cursor: onClick ? "pointer" : "default",
    transform: h && hover ? "translateY(-2px)" : "none",
    ...style,
  }}>{children}</div>;
}

function PlatformBadge({ platform, reason, label, stats }) {
  const color = platformColors[platform] || C.amber;
  const icon = platformIcons[platform] || "📊";
  return <GlassCard style={{ padding: "22px 24px" }}>
    <div style={{ fontSize:9,fontWeight:700,letterSpacing:"0.18em",color:C.textDim,textTransform:"uppercase",marginBottom:14,fontFamily:FONT }}>{label}</div>
    <div style={{ display:"flex",alignItems:"center",gap:14,marginBottom:12 }}>
      <div style={{ width:44,height:44,borderRadius:12,background:`${color}22`,border:`1px solid ${color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22 }}>{icon}</div>
      <div>
        <div style={{ fontSize:22,fontWeight:700,color:C.text,fontFamily:FONT }}>{platform}</div>
      </div>
    </div>
    <div style={{ fontSize:12,color:C.textMuted,lineHeight:1.5,fontFamily:FONT,marginBottom:16 }}>{reason}</div>
    {stats && <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>
      {stats.map((s, i) => <div key={i} style={{
        background:"rgba(255,255,255,0.025)",border:`1px solid ${color}22`,
        borderRadius:8,padding:"8px 10px",textAlign:"center",flex:"1 1 60px",minWidth:60,
      }}>
        <div style={{ fontSize:15,fontWeight:700,color:C.text,fontFamily:MONO,letterSpacing:"-0.02em" }}>{s.value}</div>
        <div style={{ fontSize:7,fontWeight:600,letterSpacing:"0.12em",color:C.textDim,textTransform:"uppercase",marginTop:3,fontFamily:FONT }}>{s.label}</div>
      </div>)}
    </div>}
  </GlassCard>;
}

function PulseIcon({ size = 60 }) {
  return <svg width={size} height={size * 0.35} viewBox="0 0 200 70" fill="none">
    <path d="M5 38 L45 38 L55 14 L68 56 L78 22 L88 42 L98 38 L195 38" stroke="url(#pg)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <defs><linearGradient id="pg" x1="0" y1="0" x2="200" y2="0"><stop offset="0%" stopColor="#c4a882"/><stop offset="50%" stopColor="#e8d5bc"/><stop offset="100%" stopColor="#8a7260"/></linearGradient></defs>
  </svg>;
}

function MiniBar({ data, highlight }) {
  const mx = Math.max(...data.map(d => d.v));
  return <div style={{ display:"flex",alignItems:"flex-end",justifyContent:"center",gap:10,height:70 }}>
    {data.map((d, i) => <div key={i} style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:4 }}>
      <div style={{ width:22,borderRadius:4,height:Math.max(8,(d.v/mx)*55),background:d.l===highlight?"linear-gradient(180deg,#f59e0b,#ea580c)":"rgba(196,168,130,0.18)",transition:"height 0.4s" }}/>
      <span style={{ fontSize:9,color:C.textDim,fontFamily:FONT }}>{d.l}</span>
    </div>)}
  </div>;
}

// ── Story Slide wrapper ────────────────────────────────────────────────
function Slide({ children, glow, idx, total, onPrev, onNext }) {
  return <div style={{ position:"relative",minHeight:"80vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"60px 32px" }}>
    <Glow color={glow || "rgba(180,120,60,0.25)"} />
    <div style={{ position:"relative",zIndex:1,width:"100%",maxWidth:640,textAlign:"center" }}>{children}</div>
    <div style={{ position:"absolute",bottom:32,left:0,right:0,display:"flex",alignItems:"center",justifyContent:"center",gap:16,zIndex:2 }}>
      <button onClick={onPrev} style={{ background:"rgba(255,255,255,0.04)",border:`1px solid ${C.cardBorder}`,color:C.text,padding:"8px 22px",borderRadius:8,cursor:"pointer",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",fontFamily:FONT,opacity:idx===0?0.3:1 }}>Prev</button>
      <div style={{ display:"flex",gap:5 }}>{Array.from({length:total}).map((_,i) => <div key={i} style={{ width:i===idx?18:6,height:5,borderRadius:3,background:i===idx?C.amber:"rgba(196,168,130,0.2)",transition:"all 0.3s" }}/>)}</div>
      <button onClick={onNext} style={{ background:"rgba(255,255,255,0.04)",border:`1px solid ${C.cardBorder}`,color:C.text,padding:"8px 22px",borderRadius:8,cursor:"pointer",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",fontFamily:FONT,opacity:idx===total-1?0.3:1 }}>Next</button>
    </div>
  </div>;
}

// ═══════════════════════════════════════════════════════════════════════
//  MAIN
// ═══════════════════════════════════════════════════════════════════════
export default function PulseWrapped() {
  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [story, setStory] = useState(false);
  const [slide, setSlide] = useState(0);
  const [allTimeView, setAllTimeView] = useState(false);
  const [fade, setFade] = useState(false);

  useEffect(() => { setFade(false); const t = setTimeout(() => setFade(true), 40); return () => clearTimeout(t); }, [year, month, story, allTimeView]);

  const d = year && month ? allData[`${year}-${month}`] : null;
  const months = y => Array.from({ length: y === 2026 ? 3 : 12 }, (_, i) => i + 1);

  const goBack = () => {
    if (story) { setStory(false); setSlide(0); }
    else if (month) setMonth(null);
    else if (year) setYear(null);
    else if (allTimeView) setAllTimeView(false);
  };

  // ── Story slides ────────────────────────────────────────────────────
  const renderStory = (d) => {
    const total = 9;
    const nav = { idx: slide, total, onPrev: () => setSlide(s => Math.max(0, s-1)), onNext: () => setSlide(s => Math.min(total-1, s+1)) };
    const label = { fontSize:10,fontWeight:700,letterSpacing:"0.2em",color:C.textDim,textTransform:"uppercase",marginBottom:18,fontFamily:FONT };
    const slides = [
      // 1 — Hero
      <Slide key={0} glow="rgba(180,120,60,0.3)" {...nav}>
        <div style={label}>{monthFull[d.month-1]} {d.year} — Pulse</div>
        <h1 style={{ fontSize:52,fontWeight:300,color:C.text,lineHeight:1.1,margin:0,fontFamily:FONT }}>Your <span style={{ fontWeight:800 }}>best</span><br/>month <span style={{ fontWeight:800,fontStyle:"italic" }}>yet.</span></h1>
        <p style={{ fontSize:14,color:C.textMuted,marginTop:20,fontFamily:FONT }}>Here is what {monthFull[d.month-1]} looked like across every channel you had connected. Three platforms. Real data. One story.</p>
      </Slide>,
      // 2 — The Number
      <Slide key={1} glow="rgba(160,60,120,0.25)" {...nav}>
        <div style={label}>The number that defined your month</div>
        <div style={{ fontSize:88,fontWeight:700,color:C.text,fontFamily:MONO,letterSpacing:"-0.03em" }}>{fmt(d.reach)}</div>
        <p style={{ fontSize:14,color:C.textMuted,marginTop:8,fontFamily:FONT }}>People reached across all channels. Up <span style={{ color:C.amberBright,fontWeight:700 }}>{d.reachChange}%</span> from last month.</p>
        <div style={{ display:"flex",gap:10,marginTop:28,flexWrap:"wrap" }}>
          <Stat label="Link Taps" value={fmt(d.linkTaps)} small/>
          <Stat label="Avg Engagement" value={d.engagement+"%"} small/>
          <Stat label="Leads" value={d.leads} small/>
          <Stat label="Demos Booked" value={d.demos} small/>
        </div>
      </Slide>,
      // 3 — Post of the Month
      <Slide key={2} glow="rgba(40,110,90,0.25)" {...nav}>
        <div style={label}>Post of the Month</div>
        <GlassCard style={{ padding:28,textAlign:"left" }}>
          <div style={{ fontSize:9,letterSpacing:"0.14em",color:C.textDim,textTransform:"uppercase",marginBottom:10,fontFamily:FONT }}>{d.topPosts[0].platform} {d.topPosts[0].type}</div>
          <div style={{ fontSize:20,fontWeight:700,color:C.text,lineHeight:1.3,fontFamily:FONT }}>"{d.topPosts[0].hook}"</div>
          <p style={{ fontSize:12,color:C.textMuted,marginTop:12,fontFamily:FONT }}>Outcome-first hook. First 2 seconds showed the result. This single post outperformed your next 5 combined.</p>
          <div style={{ display:"flex",gap:10,marginTop:18 }}><Stat label="Reach" value={fmt(d.topPosts[0].reach)} small/><Stat label="Engagement" value={d.topPosts[0].engagement+"%"} small/><Stat label="Saves" value={fmt(d.topPosts[0].saves)} small/></div>
        </GlassCard>
      </Slide>,
      // 4 — Best Time
      <Slide key={3} glow="rgba(90,40,160,0.25)" {...nav}>
        <div style={label}>What your data learned about you</div>
        <h2 style={{ fontSize:24,fontWeight:500,color:C.text,lineHeight:1.45,margin:0,fontFamily:FONT }}>Every time you post between <span style={{ color:C.orange }}>{d.bestTime}</span> on <span style={{ color:C.purple,fontStyle:"italic" }}>{d.bestDay}</span> your reach is <span style={{ color:C.pink }}>{d.reachLift}% higher</span> than any other window.</h2>
        <p style={{ fontSize:12,color:C.textMuted,marginTop:14,fontFamily:FONT }}>{d.bestDay} posts averaged {fmt(Math.floor(d.reach*0.05))} reach. Other days averaged {fmt(Math.floor(d.reach*0.03))}.</p>
        <div style={{ marginTop:20 }}><MiniBar highlight={d.bestDay.substring(0,3)} data={days.map(x => ({ l:x.substring(0,3),v:x===d.bestDay?100:25+((seed(d.year,d.month)+days.indexOf(x)*17)%50) }))}/></div>
      </Slide>,
      // 5 — Paid Advertising
      <Slide key={4} glow="rgba(180,100,20,0.25)" {...nav}>
        <div style={label}>Paid Advertising — {monthFull[d.month-1]}</div>
        <h2 style={{ fontSize:22,fontWeight:500,color:C.text,lineHeight:1.4,margin:0,fontFamily:FONT }}>Your <span style={{ color:C.green }}>{d.campaign1}</span> campaign delivered <span style={{ fontWeight:700 }}>{d.c1ROAS}x more sessions per pound</span> than {d.campaign2}.</h2>
        <p style={{ fontSize:12,color:C.textMuted,marginTop:14,fontFamily:FONT }}>{d.campaign1} spent GBP{d.c1Spend} → {d.c1Sessions} sessions. {d.campaign2} spent GBP{d.c2Spend} → {d.c2Sessions} sessions.</p>
        <div style={{ display:"flex",gap:10,marginTop:24 }}><Stat label={`${d.campaign1} ROAS`} value={d.c1ROAS+"x"} accent={C.green} small/><Stat label={`${d.campaign2} ROAS`} value={d.c2ROAS+"x"} accent={C.orange} small/><Stat label="Total Spend" value={`£${d.adSpend}`} small/></div>
      </Slide>,
      // 6 — Organic App of the Month
      <Slide key={5} glow={`${platformColors[d.organicApp]}33`} {...nav}>
        <div style={label}>Organic App of the Month</div>
        <div style={{ display:"flex",justifyContent:"center",marginBottom:20 }}>
          <div style={{ width:72,height:72,borderRadius:18,background:`${platformColors[d.organicApp]}22`,border:`2px solid ${platformColors[d.organicApp]}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36 }}>{platformIcons[d.organicApp]}</div>
        </div>
        <h2 style={{ fontSize:36,fontWeight:800,color:C.text,margin:0,fontFamily:FONT }}>{d.organicApp}</h2>
        <p style={{ fontSize:14,color:C.textMuted,marginTop:16,fontFamily:FONT,lineHeight:1.6,maxWidth:500,marginLeft:"auto",marginRight:"auto" }}>{d.organicReason}</p>
        <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginTop:24,justifyContent:"center" }}>
          {[{v:fmt(d.organicStats.reach),l:"Reach"},{v:d.organicStats.engagement+"%",l:"Engagement"},{v:fmt(d.organicStats.impressions),l:"Impressions"},{v:"+"+d.organicStats.followersGained,l:"Followers"},{v:d.organicStats.posts,l:"Posts"},{v:fmt(d.organicStats.saves),l:"Saves"}].map((s,i) =>
            <div key={i} style={{ background:"rgba(255,255,255,0.025)",border:`1px solid ${platformColors[d.organicApp]}22`,borderRadius:8,padding:"8px 10px",textAlign:"center",minWidth:65 }}>
              <div style={{ fontSize:16,fontWeight:700,color:C.text,fontFamily:MONO }}>{s.v}</div>
              <div style={{ fontSize:7,fontWeight:600,letterSpacing:"0.12em",color:C.textDim,textTransform:"uppercase",marginTop:3,fontFamily:FONT }}>{s.l}</div>
            </div>
          )}
        </div>
      </Slide>,
      // 7 — Paid App of the Month
      <Slide key={6} glow={`${platformColors[d.paidApp]}33`} {...nav}>
        <div style={label}>Paid App of the Month</div>
        <div style={{ display:"flex",justifyContent:"center",marginBottom:20 }}>
          <div style={{ width:72,height:72,borderRadius:18,background:`${platformColors[d.paidApp]}22`,border:`2px solid ${platformColors[d.paidApp]}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36 }}>{platformIcons[d.paidApp]}</div>
        </div>
        <h2 style={{ fontSize:36,fontWeight:800,color:C.text,margin:0,fontFamily:FONT }}>{d.paidApp}</h2>
        <p style={{ fontSize:14,color:C.textMuted,marginTop:16,fontFamily:FONT,lineHeight:1.6,maxWidth:500,marginLeft:"auto",marginRight:"auto" }}>{d.paidReason}</p>
        <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginTop:24,justifyContent:"center" }}>
          {[{v:"£"+fmt(d.paidStats.spend),l:"Spend"},{v:d.paidStats.roas+"x",l:"ROAS"},{v:"£"+d.paidStats.cpa,l:"CPA"},{v:d.paidStats.ctr+"%",l:"CTR"},{v:fmt(d.paidStats.impressions),l:"Impressions"},{v:d.paidStats.conversions,l:"Conversions"}].map((s,i) =>
            <div key={i} style={{ background:"rgba(255,255,255,0.025)",border:`1px solid ${platformColors[d.paidApp]}22`,borderRadius:8,padding:"8px 10px",textAlign:"center",minWidth:65 }}>
              <div style={{ fontSize:16,fontWeight:700,color:C.text,fontFamily:MONO }}>{s.v}</div>
              <div style={{ fontSize:7,fontWeight:600,letterSpacing:"0.12em",color:C.textDim,textTransform:"uppercase",marginTop:3,fontFamily:FONT }}>{s.l}</div>
            </div>
          )}
        </div>
      </Slide>,
      // 8 — Recommendation
      <Slide key={7} glow="rgba(20,100,80,0.25)" {...nav}>
        <div style={label}>One Focus for Next Month</div>
        <h2 style={{ fontSize:34,fontWeight:800,color:C.text,margin:0,fontFamily:FONT }}>Post more.</h2>
        <h2 style={{ fontSize:34,fontWeight:400,color:C.textDim,margin:"4px 0 24px",fontFamily:FONT }}>Same quality.</h2>
        <GlassCard style={{ padding:24,textAlign:"left" }}>
          <div style={{ fontSize:9,letterSpacing:"0.14em",color:C.textDim,textTransform:"uppercase",marginBottom:10,fontFamily:FONT }}>Recommendation</div>
          <div style={{ fontSize:15,fontWeight:600,color:C.text,lineHeight:1.45,fontFamily:FONT }}>Increase TikTok to 4 posts per week. Keep videos under 30 seconds. Reserve {d.bestDay} {d.bestTime} for your highest-value Instagram posts.</div>
          <p style={{ fontSize:12,color:C.textMuted,marginTop:10,fontFamily:FONT }}>Based on {monthFull[d.month-1]} data, this projects reach above {fmt(Math.floor(d.reach*1.2))} next month.</p>
        </GlassCard>
      </Slide>,
      // 9 — Share
      <Slide key={8} glow="rgba(180,120,60,0.3)" {...nav}>
        <div style={label}>{monthFull[d.month-1]} {d.year} — Pulse</div>
        <h1 style={{ fontSize:48,fontWeight:800,color:C.text,margin:0,fontFamily:FONT }}>Share your<br/>month.</h1>
        <div style={{ fontSize:10,letterSpacing:"0.14em",color:C.textDim,marginTop:8,textTransform:"uppercase",fontFamily:FONT }}>Powered by Pulse</div>
        <GlassCard style={{ padding:24,marginTop:28 }}>
          <div style={{ fontSize:9,letterSpacing:"0.14em",color:C.textDim,textTransform:"uppercase",marginBottom:14,textAlign:"center",fontFamily:FONT }}>Pulse Wrapped — {monthFull[d.month-1]} {d.year}</div>
          <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}><Stat label="Total Reach" value={fmt(d.reach)} small/><Stat label="Engagement" value={d.engagement+"%"} small/><Stat label="Link Taps" value={fmt(d.linkTaps)} small/><Stat label="Demos" value={d.demos} small/></div>
        </GlassCard>
        <div style={{ display:"flex",gap:10,marginTop:20,flexWrap:"wrap",justifyContent:"center" }}>
          {["Download Card","Share to LinkedIn","Share to X","Copy Summary"].map(t => <button key={t} style={{ padding:"12px 20px",borderRadius:10,cursor:"pointer",background:t.includes("LinkedIn")?"linear-gradient(135deg,rgba(196,168,130,0.3),rgba(196,168,130,0.08))":C.card,border:`1px solid ${t.includes("LinkedIn")?C.gold:C.cardBorder}`,color:C.text,fontSize:10,letterSpacing:"0.12em",textTransform:"uppercase",fontFamily:FONT }}>{t}</button>)}
        </div>
      </Slide>,
    ];
    return slides[slide] || slides[0];
  };

  // ═══ RENDER ═══════════════════════════════════════════════════════════
  return <div style={{ minHeight:"100vh",background:`linear-gradient(180deg,${C.bg} 0%,#111 50%,${C.bg} 100%)`,color:C.text,fontFamily:FONT,position:"relative" }}>

    {/* ── Top Bar ──────────────────────────────────── */}
    <div style={{ position:"sticky",top:0,zIndex:100,background:"rgba(12,10,9,0.88)",backdropFilter:"blur(24px)",borderBottom:`1px solid ${C.cardBorder}`,padding:"12px 28px",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
      <div style={{ display:"flex",alignItems:"center",gap:14 }}>
        {(year || allTimeView) && <button onClick={goBack} style={{ background:"none",border:"none",color:C.textMuted,cursor:"pointer",fontSize:13,fontFamily:FONT }}>← Back</button>}
        <PulseIcon size={64}/>
        <span style={{ fontSize:11,fontWeight:700,letterSpacing:"0.18em",color:C.amber,textTransform:"uppercase",fontFamily:FONT }}>
          {story ? `${monthFull[month-1]} ${year} Story` : month ? `${monthFull[month-1]} ${year}` : year ? `${year}` : allTimeView ? "All Time" : "Monthly Wrapped"}
        </span>
      </div>
      {story && <button onClick={() => { setStory(false); setSlide(0); }} style={{ background:"none",border:`1px solid ${C.cardBorder}`,color:C.textMuted,padding:"6px 16px",borderRadius:8,cursor:"pointer",fontSize:10,letterSpacing:"0.1em",fontFamily:FONT }}>× Close</button>}
    </div>

    <div style={{ opacity:fade?1:0,transform:fade?"translateY(0)":"translateY(10px)",transition:"opacity 0.35s,transform 0.35s" }}>

      {/* ═══ YEAR PICKER ═══════════════════════════════ */}
      {!year && !allTimeView && <div style={{ position:"relative",minHeight:"88vh",padding:"60px 40px",display:"flex",alignItems:"center" }}>
        <Glow color="rgba(180,120,60,0.18)" y="45%"/>
        <div style={{ position:"relative",zIndex:1,width:"100%",maxWidth:1000,margin:"0 auto" }}>
          <div style={{ marginBottom:48 }}>
            <div style={{ fontSize:10,fontWeight:700,letterSpacing:"0.2em",color:C.textDim,textTransform:"uppercase",marginBottom:12 }}>Pulse Monthly Wrapped</div>
            <h1 style={{ fontSize:28,fontWeight:300,color:C.text,margin:0,lineHeight:1.4 }}>Your growth story,<br/><span style={{ fontWeight:800,color:C.amberBright }}>month by month.</span></h1>
          </div>

          {/* Year cards */}
          <div style={{ display:"flex",gap:16,flexWrap:"wrap",marginBottom:24 }}>
            <GlassCard hover onClick={() => setAllTimeView(true)} style={{ padding:"32px 36px",flex:"1 1 200px" }}>
              <div style={{ fontSize:10,fontWeight:700,letterSpacing:"0.18em",color:C.amber,textTransform:"uppercase",marginBottom:8 }}>All Time</div>
              <div style={{ fontSize:36,fontWeight:800,color:C.text,fontFamily:MONO }}>{fmt(allTime.totalReach)}</div>
              <div style={{ fontSize:12,color:C.textMuted,marginTop:6 }}>total reach across 27 months</div>
            </GlassCard>
          </div>

          <div style={{ display:"flex",gap:16,flexWrap:"wrap" }}>
            {[2026,2025,2024].map(y => {
              const yMonths = months(y);
              const yReach = yMonths.reduce((s,m) => s + allData[`${y}-${m}`].reach, 0);
              const yDemos = yMonths.reduce((s,m) => s + allData[`${y}-${m}`].demos, 0);
              return <GlassCard key={y} hover onClick={() => setYear(y)} style={{ padding:"28px 32px",flex:"1 1 280px" }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16 }}>
                  <div>
                    <div style={{ fontSize:32,fontWeight:800,color:C.text,fontFamily:FONT }}>{y}</div>
                    <div style={{ fontSize:11,color:C.textMuted,marginTop:2 }}>{yMonths.length} month{yMonths.length>1?"s":""}</div>
                  </div>
                  <div style={{ fontSize:11,color:C.amber,fontWeight:600,background:"rgba(196,168,130,0.12)",padding:"4px 10px",borderRadius:6 }}>{fmt(yReach)} reach</div>
                </div>
                <div style={{ display:"flex",gap:6 }}>
                  {yMonths.map(m => <div key={m} style={{ flex:1,height:4,borderRadius:2,background:`rgba(196,168,130,${0.15 + (allData[`${y}-${m}`].reach / 200000) * 0.6})` }}/>)}
                </div>
                <div style={{ display:"flex",gap:20,marginTop:14 }}>
                  <div><div style={{ fontSize:16,fontWeight:700,color:C.text,fontFamily:MONO }}>{yDemos}</div><div style={{ fontSize:9,color:C.textDim,letterSpacing:"0.1em",textTransform:"uppercase" }}>Demos</div></div>
                  <div><div style={{ fontSize:16,fontWeight:700,color:C.text,fontFamily:MONO }}>{yMonths.reduce((s,m)=>s+allData[`${y}-${m}`].totalPosts,0)}</div><div style={{ fontSize:9,color:C.textDim,letterSpacing:"0.1em",textTransform:"uppercase" }}>Posts</div></div>
                </div>
              </GlassCard>;
            })}
          </div>
        </div>
      </div>}

      {/* ═══ ALL TIME ══════════════════════════════════ */}
      {allTimeView && <div style={{ position:"relative",padding:"50px 32px",minHeight:"85vh" }}>
        <Glow color="rgba(200,80,120,0.18)"/>
        <div style={{ position:"relative",zIndex:1,maxWidth:800,margin:"0 auto" }}>
          <div style={{ textAlign:"center",marginBottom:44 }}>
            <div style={{ fontSize:10,fontWeight:700,letterSpacing:"0.2em",color:C.textDim,textTransform:"uppercase",marginBottom:14 }}>All Time — 27 Months</div>
            <div style={{ fontSize:72,fontWeight:700,color:C.text,fontFamily:MONO,letterSpacing:"-0.03em" }}>{fmt(allTime.totalReach)}</div>
            <div style={{ fontSize:14,color:C.textMuted,marginTop:8 }}>Total people reached since January 2024</div>
          </div>
          <div style={{ display:"flex",gap:10,flexWrap:"wrap",marginBottom:36 }}>
            <Stat label="Total Posts" value={allTime.totalPosts}/><Stat label="Avg Engagement" value={allTime.avgEng+"%"}/><Stat label="Link Taps" value={fmt(allTime.totalTaps)}/><Stat label="Demos" value={allTime.totalDemos}/><Stat label="Ad Spend" value={`£${fmt(allTime.totalSpend)}`}/>
          </div>
          <GlassCard style={{ padding:28,marginBottom:16 }}>
            <div style={{ fontSize:9,fontWeight:700,letterSpacing:"0.15em",color:C.textDim,textTransform:"uppercase",marginBottom:10 }}>Best Month Ever</div>
            <div style={{ fontSize:24,fontWeight:800,color:C.text }}>{monthFull[allTime.bestMonth.month-1]} {allTime.bestMonth.year}</div>
            <div style={{ fontSize:13,color:C.textMuted,marginTop:8 }}>{fmt(allTime.bestMonth.reach)} reach · {allTime.bestMonth.engagement}% engagement · {allTime.bestMonth.demos} demos</div>
          </GlassCard>
          <GlassCard style={{ padding:28,marginBottom:36 }}>
            <div style={{ fontSize:9,fontWeight:700,letterSpacing:"0.15em",color:C.textDim,textTransform:"uppercase",marginBottom:10 }}>Best Post Ever</div>
            <div style={{ fontSize:17,fontWeight:600,color:C.text,lineHeight:1.35 }}>"{allTime.bestPost.hook}"</div>
            <div style={{ fontSize:12,color:C.textMuted,marginTop:10 }}>{allTime.bestPost.platform} {allTime.bestPost.type} — {monthFull[allTime.bestPost.month-1]} {allTime.bestPost.year} — {fmt(allTime.bestPost.reach)} reach</div>
          </GlassCard>
          <div style={{ display:"flex",gap:10,justifyContent:"center" }}>
            {["Share All-Time Stats","Download Summary"].map(t => <button key={t} style={{ padding:"14px 24px",borderRadius:10,cursor:"pointer",background:t.includes("Share")?"linear-gradient(135deg,rgba(196,168,130,0.3),rgba(196,168,130,0.08))":C.card,border:`1px solid ${t.includes("Share")?C.gold:C.cardBorder}`,color:C.text,fontSize:10,letterSpacing:"0.12em",textTransform:"uppercase",fontFamily:FONT }}>{t}</button>)}
          </div>
        </div>
      </div>}

      {/* ═══ MONTH PICKER ══════════════════════════════ */}
      {year && !month && <div style={{ position:"relative",padding:"36px 32px",minHeight:"85vh" }}>
        <Glow color={year===2026?"rgba(100,160,200,0.12)":year===2025?"rgba(160,120,200,0.12)":"rgba(200,140,80,0.12)"}/>
        <div style={{ position:"relative",zIndex:1,maxWidth:940,margin:"0 auto" }}>
          {/* Year tabs */}
          <div style={{ display:"flex",gap:6,marginBottom:36 }}>
            {[2024,2025,2026].map(y => <button key={y} onClick={() => setYear(y)} style={{
              background:y===year?"rgba(196,168,130,0.15)":"transparent",
              border:`1px solid ${y===year?C.gold:"transparent"}`,
              borderRadius:8,padding:"8px 18px",cursor:"pointer",
              fontSize:14,fontWeight:y===year?700:400,color:y===year?C.amberBright:C.textDim,
              fontFamily:FONT,transition:"all 0.2s",letterSpacing:"0.02em"
            }}>{y}</button>)}
          </div>

          {/* Month grid */}
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:14 }}>
            {months(year).map(m => {
              const md = allData[`${year}-${m}`];
              return <GlassCard key={m} hover onClick={() => setMonth(m)} style={{ padding:24 }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14 }}>
                  <div>
                    <div style={{ fontSize:18,fontWeight:800,color:C.text }}>{monthFull[m-1]}</div>
                    <div style={{ fontSize:28,fontWeight:700,color:C.amberBright,fontFamily:MONO,marginTop:4 }}>{fmt(md.reach)}</div>
                  </div>
                  {md.reachChange > 0 && <div style={{ fontSize:11,color:C.green,fontWeight:600,background:"rgba(110,231,160,0.1)",padding:"3px 8px",borderRadius:5 }}>+{md.reachChange}%</div>}
                </div>
                <div style={{ display:"flex",gap:16,marginBottom:16 }}>
                  <div><div style={{ fontSize:14,fontWeight:700,color:"rgba(255,255,255,0.8)",fontFamily:MONO }}>{md.engagement}%</div><div style={{ fontSize:8,color:C.textDim,letterSpacing:"0.1em",textTransform:"uppercase" }}>Engagement</div></div>
                  <div><div style={{ fontSize:14,fontWeight:700,color:"rgba(255,255,255,0.8)",fontFamily:MONO }}>{fmt(md.linkTaps)}</div><div style={{ fontSize:8,color:C.textDim,letterSpacing:"0.1em",textTransform:"uppercase" }}>Link Taps</div></div>
                  <div><div style={{ fontSize:14,fontWeight:700,color:"rgba(255,255,255,0.8)",fontFamily:MONO }}>{md.demos}</div><div style={{ fontSize:8,color:C.textDim,letterSpacing:"0.1em",textTransform:"uppercase" }}>Demos</div></div>
                </div>
                {/* Platform badges */}
                <div style={{ display:"flex",gap:8 }}>
                  <div style={{ display:"flex",alignItems:"center",gap:5,background:"rgba(255,255,255,0.03)",border:`1px solid ${platformColors[md.organicApp]}33`,borderRadius:6,padding:"4px 8px" }}>
                    <span style={{ fontSize:12 }}>{platformIcons[md.organicApp]}</span>
                    <span style={{ fontSize:9,color:C.textMuted,letterSpacing:"0.05em" }}>Organic</span>
                  </div>
                  <div style={{ display:"flex",alignItems:"center",gap:5,background:"rgba(255,255,255,0.03)",border:`1px solid ${platformColors[md.paidApp]}33`,borderRadius:6,padding:"4px 8px" }}>
                    <span style={{ fontSize:12 }}>{platformIcons[md.paidApp]}</span>
                    <span style={{ fontSize:9,color:C.textMuted,letterSpacing:"0.05em" }}>Paid</span>
                  </div>
                </div>
              </GlassCard>;
            })}
          </div>
        </div>
      </div>}

      {/* ═══ MONTH DASHBOARD ═══════════════════════════ */}
      {year && month && !story && d && <div style={{ position:"relative",padding:"36px 32px" }}>
        <Glow color="rgba(140,100,200,0.12)" y="20%"/>
        <div style={{ position:"relative",zIndex:1,maxWidth:900,margin:"0 auto" }}>
          {/* Month pills */}
          <div style={{ display:"flex",gap:4,marginBottom:32,overflowX:"auto",paddingBottom:4 }}>
            {months(year).map(m => <button key={m} onClick={() => { setMonth(m); setSlide(0); }} style={{
              background:m===month?C.amber:"transparent",border:"none",borderRadius:20,
              color:m===month?"#0c0a09":C.textDim,padding:"7px 16px",cursor:"pointer",
              fontSize:13,fontWeight:m===month?700:400,fontFamily:FONT,transition:"all 0.2s",whiteSpace:"nowrap"
            }}>{monthNames[m-1]}</button>)}
          </div>

          {/* Hero */}
          <div style={{ textAlign:"center",marginBottom:36 }}>
            <div style={{ fontSize:13,color:C.textMuted,fontFamily:FONT }}>You reached</div>
            <div style={{ fontSize:56,fontWeight:700,color:C.amberBright,fontFamily:MONO,letterSpacing:"-0.02em" }}>{fmt(d.reach)}</div>
            <div style={{ fontSize:14,color:C.textMuted,fontFamily:FONT }}>people in {monthFull[month-1]}{d.reachChange>0 && <span style={{ color:C.green }}> ↑{d.reachChange}%</span>}</div>
          </div>

          {/* Key metrics */}
          <div style={{ display:"flex",gap:10,marginBottom:28,flexWrap:"wrap" }}>
            <Stat label="Total Reach" value={fmt(d.reach)} accent={C.amberBright}/><Stat label="Engagement" value={d.engagement+"%"} accent={C.purple}/><Stat label="Link Taps" value={fmt(d.linkTaps)} accent={C.blue}/><Stat label="Demos" value={d.demos} accent={C.green}/><Stat label="Posts" value={d.totalPosts}/>
          </div>

          {/* Tell the Story */}
          <button onClick={() => { setStory(true); setSlide(0); }} style={{
            width:"100%",padding:"22px 28px",borderRadius:16,cursor:"pointer",fontFamily:FONT,
            background:"linear-gradient(135deg,rgba(196,168,130,0.18),rgba(196,168,130,0.04))",
            border:`1px solid ${C.gold}`,color:C.text,fontSize:16,fontWeight:700,letterSpacing:"0.02em",
            marginBottom:36,transition:"all 0.2s",display:"flex",alignItems:"center",justifyContent:"center",gap:10,
          }} onMouseEnter={e => e.currentTarget.style.background="linear-gradient(135deg,rgba(196,168,130,0.3),rgba(196,168,130,0.08))"} onMouseLeave={e => e.currentTarget.style.background="linear-gradient(135deg,rgba(196,168,130,0.18),rgba(196,168,130,0.04))"}>
            ▶ Tell the Story
          </button>

          {/* ── Platform of the Month ─────────────── */}
          <div style={{ display:"flex",gap:14,marginBottom:28,flexWrap:"wrap" }}>
            <div style={{ flex:"1 1 260px" }}><PlatformBadge platform={d.organicApp} reason={d.organicReason} label="Organic App of the Month" stats={[
              { value: fmt(d.organicStats.reach), label: "Reach" },
              { value: d.organicStats.engagement + "%", label: "Engagement" },
              { value: fmt(d.organicStats.impressions), label: "Impressions" },
              { value: "+" + d.organicStats.followersGained, label: "Followers" },
              { value: d.organicStats.posts, label: "Posts" },
              { value: fmt(d.organicStats.saves), label: "Saves" },
            ]}/></div>
            <div style={{ flex:"1 1 260px" }}><PlatformBadge platform={d.paidApp} reason={d.paidReason} label="Paid App of the Month" stats={[
              { value: "£" + fmt(d.paidStats.spend), label: "Spend" },
              { value: d.paidStats.roas + "x", label: "ROAS" },
              { value: "£" + d.paidStats.cpa, label: "CPA" },
              { value: d.paidStats.ctr + "%", label: "CTR" },
              { value: fmt(d.paidStats.impressions), label: "Impressions" },
              { value: d.paidStats.conversions, label: "Conversions" },
            ]}/></div>
          </div>

          {/* ── Top 3 Posts ───────────────────────── */}
          <div style={{ marginBottom:28 }}>
            <div style={{ fontSize:10,fontWeight:700,letterSpacing:"0.18em",color:C.textDim,textTransform:"uppercase",marginBottom:14 }}>Top 3 Posts</div>
            <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
              {d.topPosts.map((p, i) => <GlassCard key={i} style={{ padding:"18px 22px",display:"flex",gap:18,alignItems:"center" }}>
                <div style={{ fontSize:26,fontWeight:800,color:"rgba(196,168,130,0.25)",minWidth:28,fontFamily:MONO }}>{i+1}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:9,letterSpacing:"0.12em",color:C.textDim,textTransform:"uppercase",marginBottom:5 }}>{p.platform} {p.type}</div>
                  <div style={{ fontSize:14,fontWeight:600,color:C.text,lineHeight:1.3 }}>"{p.hook}"</div>
                </div>
                <div style={{ display:"flex",gap:14,flexShrink:0 }}>
                  <div style={{ textAlign:"center" }}><div style={{ fontSize:15,fontWeight:700,color:C.text,fontFamily:MONO }}>{fmt(p.reach)}</div><div style={{ fontSize:8,color:C.textDim,letterSpacing:"0.1em" }}>REACH</div></div>
                  <div style={{ textAlign:"center" }}><div style={{ fontSize:15,fontWeight:700,color:C.text,fontFamily:MONO }}>{p.engagement}%</div><div style={{ fontSize:8,color:C.textDim,letterSpacing:"0.1em" }}>ENG</div></div>
                  <div style={{ textAlign:"center" }}><div style={{ fontSize:15,fontWeight:700,color:C.text,fontFamily:MONO }}>{fmt(p.saves)}</div><div style={{ fontSize:8,color:C.textDim,letterSpacing:"0.1em" }}>SAVES</div></div>
                </div>
              </GlassCard>)}
            </div>
          </div>

          {/* ── Quick Insights ────────────────────── */}
          <div style={{ marginBottom:28 }}>
            <div style={{ fontSize:10,fontWeight:700,letterSpacing:"0.18em",color:C.textDim,textTransform:"uppercase",marginBottom:14 }}>Quick Insights</div>
            {d.insights.map((ins, i) => <div key={i} style={{
              background:C.card,border:`1px solid ${C.cardBorder}`,borderRadius:12,padding:"14px 18px",marginBottom:8,
              fontSize:13,color:"rgba(255,255,255,0.65)",lineHeight:1.45,fontFamily:FONT
            }}><span style={{ color:C.amber,fontWeight:700,marginRight:8 }}>●</span>{ins}</div>)}
          </div>

          {/* ── Timing + Ads row ──────────────────── */}
          <div style={{ display:"flex",gap:14,marginBottom:28,flexWrap:"wrap" }}>
            <GlassCard style={{ flex:"1 1 260px",padding:22 }}>
              <div style={{ fontSize:9,fontWeight:700,letterSpacing:"0.15em",color:C.textDim,textTransform:"uppercase",marginBottom:12 }}>Best Posting Window</div>
              <div style={{ fontSize:20,fontWeight:700,color:C.text }}>{d.bestDay}, {d.bestTime}</div>
              <div style={{ fontSize:12,color:C.textMuted,marginTop:6 }}>{d.reachLift}% higher reach than other windows</div>
            </GlassCard>
            <GlassCard style={{ flex:"1 1 260px",padding:22 }}>
              <div style={{ fontSize:9,fontWeight:700,letterSpacing:"0.15em",color:C.textDim,textTransform:"uppercase",marginBottom:12 }}>Ad Performance</div>
              <div style={{ fontSize:20,fontWeight:700,color:C.text }}>£{d.adSpend} <span style={{ fontSize:13,color:C.textMuted }}>total</span></div>
              <div style={{ fontSize:12,color:C.textMuted,marginTop:6 }}>{d.campaign1}: {d.c1ROAS}x · {d.campaign2}: {d.c2ROAS}x</div>
            </GlassCard>
          </div>

          {/* ── Share ─────────────────────────────── */}
          <GlassCard style={{ padding:24,textAlign:"center" }}>
            <div style={{ fontSize:9,fontWeight:700,letterSpacing:"0.15em",color:C.textDim,textTransform:"uppercase",marginBottom:14 }}>Share {monthFull[month-1]}'s Results</div>
            <div style={{ display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap" }}>
              {["Share to LinkedIn","Share to X","Download Card","Copy Summary"].map(t => <button key={t} style={{ padding:"12px 20px",borderRadius:10,cursor:"pointer",background:t.includes("LinkedIn")?"linear-gradient(135deg,rgba(196,168,130,0.25),rgba(196,168,130,0.06))":C.card,border:`1px solid ${t.includes("LinkedIn")?C.gold:C.cardBorder}`,color:C.text,fontSize:10,letterSpacing:"0.12em",textTransform:"uppercase",fontFamily:FONT }}>{t}</button>)}
            </div>
          </GlassCard>
        </div>
      </div>}

      {/* ═══ STORY MODE ════════════════════════════════ */}
      {story && d && renderStory(d)}

    </div>
  </div>;
}
