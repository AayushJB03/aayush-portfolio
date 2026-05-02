// Sections — About, Skills, Projects, Contact

const Icon = ({ d, size = 16, sw = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);

const I = {
  python: <><path d="M9 4h6a3 3 0 0 1 3 3v3H8a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h2"/><path d="M15 20H9a3 3 0 0 1-3-3v-3h10a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3h-2"/><circle cx="9" cy="7" r=".5" fill="currentColor"/><circle cx="15" cy="17" r=".5" fill="currentColor"/></>,
  code: <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><circle cx="7" cy="7.5" r=".5" fill="currentColor"/><circle cx="7" cy="16.5" r=".5" fill="currentColor"/></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></>,
  cloud: <><path d="M17.5 18a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.5 1.5A4 4 0 0 0 7 18z"/></>,
  cpu: <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></>,
  layers: <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
  zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
  github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 7 12 13 2 7"/></>,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
  external: <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>,
  arrow: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
  search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
  command: <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></>,
  moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>,
  sparkle: <><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></>,
};

function About({ photo }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <div className="section-eyebrow">02 · About</div>
          <h2 className="section-title">Engineer building at the intersection of language, vision, and infrastructure.</h2>
        </Reveal>
        <div style={{ height: 56 }} />
        <Reveal>
          <div className="about-grid">
            <div>
              <div className="about-photo">
                <img src={photo} alt="Aayush Bhadbhade" />
              </div>
              <div className="about-stats">
                <div className="about-stat"><div className="num">8.50</div><div className="lbl">CGPA</div></div>
                <div className="about-stat"><div className="num">200+</div><div className="lbl">DSA solved</div></div>
                <div className="about-stat"><div className="num">4</div><div className="lbl">Languages</div></div>
              </div>
            </div>
            <div className="about-body">
              <p>I'm Aayush — a third-year IT undergrad at Vishwakarma Institute of Technology, Pune, building production-grade AI systems with the patience of a backend engineer and the curiosity of a researcher.</p>
              <p>My focus is multimodal generation — orchestrating LLMs, diffusion models, and asynchronous Python services into platforms that ship. I care about end-to-end performance, clean schemas, and pipelines that don't break under real load.</p>
              <p>Comfortable working independently, identifying blockers early, and iterating quickly toward something that works.</p>
              <dl className="about-info">
                <dt>Based</dt><dd>Pune, India</dd>
                <dt>Education</dt><dd>B.Tech IT · VIT Pune · 2023–Present</dd>
                <dt>Certifications</dt><dd>Deep Learning Specialization (Coursera)</dd>
                <dt>Languages</dt><dd>English · Marathi · Hindi · Kannada</dd>
                <dt>Status</dt><dd><span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--status-emerald)", boxShadow: "0 0 8px var(--status-emerald)" }}/>Open to internships · Summer 2026</span></dd>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      no: "01",
      cover: <StoryVisionCover />,
      tag: "AI · Multimodal",
      title: "Story Vision",
      sub: "AI Story & Image Generator",
      desc: "Full-stack AI content platform that orchestrates Gemini and Stable Diffusion to generate synchronized text + image pipelines.",
      stack: ["React 18", "FastAPI", "Pydantic v2", "Gemini API", "Stable Diffusion", "Docker", "GitHub Actions"],
      results: [
        "Async FastAPI backend with Pydantic v2 validation across all RESTful endpoints",
        "Multimodal pipeline synchronizing text generation (Gemini) with image generation (SD)",
        "Containerized with Docker, CI/CD via GitHub Actions for automated test + deploy",
        "Optimized API call patterns to improve end-to-end platform performance",
      ],
    },
    {
      no: "02",
      cover: <QPaperCover />,
      tag: "AI · Backend",
      title: "AI Question Paper Generator",
      sub: "Prompt-engineered structured content",
      desc: "Backend system for AI-driven question generation with controlled output, multi-user auth, and PDF export.",
      stack: ["Flask", "MySQL", "Gemini API", "REST", "PDF Export"],
      results: [
        "Prompt engineering for controlled, schema-conformant Gemini outputs",
        "RESTful Flask APIs over PostgreSQL-compatible schema, optimized MySQL queries",
        "Multi-user authentication with row-level data access control",
        "Scalable architecture supporting dynamic generation and PDF export",
      ],
    },
  ];
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-eyebrow">03 · Projects</div>
          <h2 className="section-title">Selected work.</h2>
          <p className="section-sub">Two production builds — both AI-first, both shipped end-to-end. The kind of systems where the model is half the work and the plumbing is the other half.</p>
        </Reveal>
        <div style={{ height: 56 }} />
        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.no} delay={i * 80}>
              <article className="card project-card">
                <div className="project-cover">
                  {p.cover}
                  <div className="project-meta-row">
                    <span className="project-tag"><span className="dot" />{p.tag}</span>
                    <span style={{ font: "510 11px/1 var(--font-mono)", color: "var(--fg-3)", padding: "5px 9px", background: "rgba(8,9,10,0.6)", border: "1px solid var(--border-standard)", borderRadius: 6, backdropFilter: "blur(8px)" }}>{p.no}</span>
                  </div>
                </div>
                <div className="project-body">
                  <div style={{ font: "510 11px/1 var(--font-mono)", color: "var(--fg-3)", marginBottom: 8, letterSpacing: 0.5 }}>{p.sub.toUpperCase()}</div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-stack">
                    {p.stack.map(s => <span key={s} className="stack-chip">{s}</span>)}
                  </div>
                  <ul className="project-results">
                    {p.results.map((r, j) => <li key={j}>{r}</li>)}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    { icon: I.code, name: "Languages", items: ["Python 3", "TypeScript", "JavaScript", "C++", "Java"] },
    { icon: I.layers, name: "Frontend", items: ["React 18", "Vite", "Modern CSS"] },
    { icon: I.server, name: "Backend", items: ["FastAPI", "Uvicorn", "Pydantic v2", "Flask", "Async Python", "REST APIs"] },
    { icon: I.database, name: "Databases", items: ["PostgreSQL (Supabase)", "MySQL", "MongoDB"] },
    { icon: I.cloud, name: "DevOps & Cloud", items: ["Docker", "GitHub Actions CI/CD", "GCP Cloud Run", "Cloud Storage", "Vertex AI"] },
    { icon: I.sparkle, name: "AI Tools", items: ["Gemini API", "Vision & Image gen", "Stable Diffusion", "Prompt engineering"] },
    { icon: I.cpu, name: "Core CS", items: ["Data Structures & Algorithms", "OOP", "DBMS", "System Design"] },
    { icon: I.zap, name: "Problem solving", items: ["200+ on LeetCode & Codeforces", "Graphs · DP · Recursion"] },
  ];
  React.useEffect(() => {
    document.querySelectorAll(".skill-card").forEach(trackPointer);
  }, []);
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <div className="section-eyebrow">04 · Stack</div>
          <h2 className="section-title">The toolkit.</h2>
          <p className="section-sub">From the model layer to the load balancer — what I reach for when shipping.</p>
        </Reveal>
        <div style={{ height: 56 }} />
        <div className="skills-grid">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={i * 40}>
              <div className="card skill-card">
                <div className="skill-icon"><Icon d={s.icon} size={16} /></div>
                <div className="skill-name">{s.name}</div>
                <div className="skill-list">{s.items.join(" · ")}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="contact-card">
            <div className="grid-bg" />
            <div className="contact-content">
              <div className="section-eyebrow">05 · Contact</div>
              <h2 className="section-title" style={{ marginBottom: 14 }}>Let's build something serious.</h2>
              <p className="section-sub" style={{ maxWidth: 540 }}>Always interested in AI infrastructure, multimodal systems, and roles where the work compounds. Fastest reply over email.</p>
              <div className="contact-channels">
                <a className="contact-channel" href="mailto:aayushjb14@gmail.com">
                  <span className="ic"><Icon d={I.mail} size={14} /></span>
                  <div><div className="lbl">Email</div><div className="val">aayushjb14@gmail.com</div></div>
                </a>
                <a className="contact-channel" href="https://linkedin.com/in/aayush-bhadbhade-a1015a287/" target="_blank" rel="noreferrer">
                  <span className="ic"><Icon d={I.linkedin} size={14} /></span>
                  <div><div className="lbl">LinkedIn</div><div className="val">/in/aayush-bhadbhade</div></div>
                </a>
                <a className="contact-channel" href="https://github.com" target="_blank" rel="noreferrer">
                  <span className="ic"><Icon d={I.github} size={14} /></span>
                  <div><div className="lbl">GitHub</div><div className="val">github.com</div></div>
                </a>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 32, flexWrap: "wrap" }}>
                <a className="btn btn-primary" href="mailto:aayushjb14@gmail.com">
                  Get in touch <Icon d={I.arrow} size={14} />
                </a>
                <a className="btn btn-ghost" href="#" onClick={(e) => { e.preventDefault(); window.print(); }}>
                  Download résumé
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

window.About = About;
window.Projects = Projects;
window.Skills = Skills;
window.Contact = Contact;
window.Icon = Icon;
window.IconPaths = I;
