// Project showcase covers — pure SVG/CSS visuals (no external images)

function StoryVisionCover() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0a0e1a 0%, #1a1330 100%)" }}>
      {/* grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(77,140,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(77,140,255,0.08) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />
      {/* glow */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 50% 60% at 70% 50%, rgba(120,90,255,0.35), transparent 60%)",
      }} />
      {/* mock text panel */}
      <div style={{
        position: "absolute", left: "8%", top: "16%", width: "44%",
        padding: 14, borderRadius: 8,
        background: "rgba(8,9,10,0.7)", border: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(8px)", boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
      }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
        </div>
        {[100, 92, 78, 88].map((w, i) => (
          <div key={i} style={{ height: 5, borderRadius: 3, background: i === 0 ? "rgba(220,230,255,0.7)" : "rgba(220,230,255,0.18)", width: `${w}%`, marginBottom: 6 }} />
        ))}
      </div>
      {/* mock image panel */}
      <div style={{
        position: "absolute", right: "8%", top: "20%", width: "36%", aspectRatio: "1/1",
        borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)",
        background: "linear-gradient(135deg, #4d8cff22, #b070ff22), radial-gradient(circle at 30% 30%, #ffffff22, transparent 50%)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)", overflow: "hidden",
      }}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.7 }}>
          <defs>
            <linearGradient id="sv-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4d8cff" />
              <stop offset="100%" stopColor="#b070ff" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="55" r="22" fill="url(#sv-g)" opacity="0.5" />
          <path d="M20,80 Q35,40 50,55 T80,40" stroke="#ffffff60" strokeWidth="0.6" fill="none" />
        </svg>
      </div>
      {/* connector */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <path d="M 52% 38% Q 50% 60% 60% 50%" stroke="#4d8cff" strokeWidth="1" fill="none" strokeDasharray="3 3" opacity="0.6" />
      </svg>
    </div>
  );
}

function QPaperCover() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #08120e 0%, #0a1322 100%)" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(77,140,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(77,140,255,0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 60% 50% at 30% 60%, rgba(77,140,255,0.3), transparent 60%)",
      }} />
      {/* document mock */}
      <div style={{
        position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%) rotate(-4deg)",
        width: "55%", aspectRatio: "0.78",
        background: "linear-gradient(180deg, #15181d, #0f1216)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 6,
        boxShadow: "0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)",
        padding: "16px 18px",
      }}>
        <div style={{ font: "590 9px/1 var(--font-mono)", color: "#4d8cff", marginBottom: 8, letterSpacing: 1 }}>EXAM · CSE / SEM 5</div>
        <div style={{ height: 7, width: "85%", background: "rgba(255,255,255,0.7)", borderRadius: 2, marginBottom: 14 }} />
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{ marginBottom: 9 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
              <span style={{ font: "510 6px/1 var(--font-mono)", color: "#4d8cff" }}>Q{i}.</span>
              <div style={{ height: 3, flex: 1, background: "rgba(255,255,255,0.18)", borderRadius: 2 }} />
              <div style={{ height: 3, width: 20, background: "rgba(255,255,255,0.08)", borderRadius: 2 }} />
            </div>
            <div style={{ height: 2, width: `${60 + (i * 7) % 35}%`, background: "rgba(255,255,255,0.08)", borderRadius: 2, marginLeft: 14 }} />
          </div>
        ))}
      </div>
      {/* second doc behind */}
      <div style={{
        position: "absolute", left: "52%", top: "48%", transform: "translate(-50%, -50%) rotate(2deg)",
        width: "55%", aspectRatio: "0.78",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 6,
        zIndex: -1,
      }} />
    </div>
  );
}

window.StoryVisionCover = StoryVisionCover;
window.QPaperCover = QPaperCover;
