// Nav, Hero, CommandPalette

function Nav({ theme, setTheme, openCmd }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const items = [
    { l: "About", h: "#about" },
    { l: "Projects", h: "#projects" },
    { l: "Stack", h: "#skills" },
    { l: "Contact", h: "#contact" },
  ];
  return (
    <nav className="nav" style={{ borderBottomColor: scrolled ? "var(--border-standard)" : "var(--border-subtle)" }}>
      <div className="container nav-inner">
        <a className="nav-logo" href="#top">
          <span className="nav-logo-mark" />
          <span className="nav-logo-name">aayush <span className="dim">/ bhadbhade</span></span>
        </a>
        <div className="nav-links">
          {items.map(it => <a key={it.l} href={it.h}>{it.l}</a>)}
        </div>
        <div className="nav-actions">
          <button className="icon-btn" onClick={openCmd} title="Search (⌘K)" aria-label="Open command palette">
            <Icon d={IconPaths.search} size={14} />
          </button>
          <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="Toggle theme" aria-label="Toggle theme">
            <Icon d={theme === "dark" ? IconPaths.sun : IconPaths.moon} size={14} />
          </button>
          <a className="btn btn-primary" href="#contact" style={{ padding: "8px 14px", fontSize: 13 }}>
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero({ openCmd }) {
  return (
    <section id="top" className="hero">
      <div className="hero-canvas" style={{ position: "absolute", inset: "-40px 0 0", height: "100%", zIndex: 0 }}>
        <HeroCanvas />
      </div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <span className="pill hero-pill">
            <span className="dot">✦</span>
            AI Engineer · Multimodal systems · Open to internships
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="hero-headline">
            Building the <em>infrastructure</em> behind serious AI products.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="hero-sub">
            Aayush Bhadbhade. Full-stack engineer working on multimodal generation, async backends, and the systems that make models actually usable. Currently studying IT at VIT Pune.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              See selected work <Icon d={IconPaths.arrow} size={14} />
            </a>
            <button className="btn btn-ghost" onClick={openCmd}>
              <Icon d={IconPaths.command} size={13} /> Quick nav <kbd>⌘</kbd><kbd>K</kbd>
            </button>
          </div>
        </Reveal>
        <Reveal delay={300}>
          <div className="hero-meta">
            <span className="hero-meta-item"><span className="dot" /> Available · Summer 2026</span>
            <span style={{ color: "var(--fg-4)" }}>·</span>
            <span className="hero-meta-item">Pune, India · IST</span>
            <span style={{ color: "var(--fg-4)" }}>·</span>
            <span className="hero-meta-item">B.Tech IT @ VIT · CGPA 8.50</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CommandPalette({ open, onClose }) {
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(0);
  const inputRef = React.useRef(null);

  const items = React.useMemo(() => [
    { section: "Navigate", label: "Home", icon: IconPaths.arrow, action: () => { window.scrollTo({ top: 0, behavior: "smooth" }); }, kb: "G H" },
    { section: "Navigate", label: "About", icon: IconPaths.arrow, action: () => { document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); }, kb: "G A" },
    { section: "Navigate", label: "Projects", icon: IconPaths.arrow, action: () => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }, kb: "G P" },
    { section: "Navigate", label: "Stack", icon: IconPaths.arrow, action: () => { document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }); }, kb: "G S" },
    { section: "Navigate", label: "Contact", icon: IconPaths.arrow, action: () => { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }, kb: "G C" },
    { section: "Links", label: "Email · aayushjb14@gmail.com", icon: IconPaths.mail, action: () => { window.location.href = "mailto:aayushjb14@gmail.com"; } },
    { section: "Links", label: "LinkedIn · /in/aayush-bhadbhade", icon: IconPaths.linkedin, action: () => { window.open("https://linkedin.com/in/aayush-bhadbhade-a1015a287/", "_blank"); } },
    { section: "Links", label: "GitHub", icon: IconPaths.github, action: () => { window.open("https://github.com", "_blank"); } },
    { section: "Actions", label: "Print / save résumé as PDF", icon: IconPaths.external, action: () => { window.print(); } },
  ], []);

  const filtered = items.filter(it => it.label.toLowerCase().includes(q.toLowerCase()));

  React.useEffect(() => {
    if (open) {
      setQ(""); setActive(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => Math.min(a + 1, filtered.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
      else if (e.key === "Enter") {
        e.preventDefault();
        const item = filtered[active]; if (item) { item.action(); onClose(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, active, onClose]);

  if (!open) return null;
  // Group by section
  const grouped = filtered.reduce((acc, it) => { (acc[it.section] = acc[it.section] || []).push(it); return acc; }, {});
  let i = -1;
  return (
    <div className="cmdk-overlay" onClick={onClose}>
      <div className="cmdk" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className="cmdk-input"
          placeholder="Type a command or search…"
          value={q}
          onChange={(e) => { setQ(e.target.value); setActive(0); }}
        />
        <div className="cmdk-list">
          {Object.entries(grouped).map(([section, list]) => (
            <div key={section}>
              <div className="cmdk-section">{section}</div>
              {list.map((it) => {
                i++;
                const idx = i;
                return (
                  <div
                    key={it.label}
                    className={`cmdk-item ${idx === active ? "active" : ""}`}
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => { it.action(); onClose(); }}
                  >
                    <span className="ic"><Icon d={it.icon} size={14} /></span>
                    <span>{it.label}</span>
                    {it.kb && <span className="kb">{it.kb}</span>}
                  </div>
                );
              })}
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: 18, textAlign: "center", color: "var(--fg-3)", fontSize: 13 }}>No results.</div>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderTop: "1px solid var(--border-subtle)", fontSize: 11, color: "var(--fg-4)" }}>
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate · <kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}

window.Nav = Nav;
window.Hero = Hero;
window.CommandPalette = CommandPalette;
