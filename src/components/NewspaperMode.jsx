import React from 'react';
import PROFILE from '../data/profile.js';
import CrosswordPuzzle from '../games/CrosswordPuzzle.jsx';
import SudokuPuzzle from '../games/SudokuPuzzle.jsx';
import portraitImg from '/PP.jpg';

// ─── Skills Ticker ────────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  { sym: 'NODE.JS', val: '+4.2%', up: true },
  { sym: 'AWS', val: '+7.1%', up: true },
  { sym: 'GOLANG', val: '+2.3%', up: true },
  { sym: 'REACT', val: '+5.8%', up: true },
  { sym: 'PYTHON', val: '+9.4%', up: true },
  { sym: 'POSTGRESQL', val: '+3.1%', up: true },
  { sym: 'OKTA', val: '+1.9%', up: true },
  { sym: 'TERRAFORM', val: '+6.0%', up: true },
  { sym: 'BEDROCK', val: '+12.3%', up: true },
  { sym: 'KUBERNETES', val: '+4.7%', up: true },
  { sym: 'LEGACY.JAVA', val: '-18.4%', up: false },
  { sym: 'MEETINGS.EXE', val: '-22.1%', up: false },
  { sym: 'MANUAL.DEPLOY', val: '-31.0%', up: false },
  { sym: 'TECH.DEBT', val: '-9.9%', up: false },
  { sym: 'COPY.PASTE', val: '-44.2%', up: false },
];

const SkillsTicker = () => {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]; // duplicate for seamless loop
  return (
    <div className="skills-ticker-wrap">
      <div className="skills-ticker-inner">
        {items.map((item, i) => (
          <span key={i} className={`ticker-item ${item.up ? 'ticker-up' : 'ticker-down'}`}>
            <span className="ticker-sym">{item.sym}</span>
            <span className="ticker-val">{item.up ? '▲' : '▼'} {item.val}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────
export default function NewspaperMode({ onPeelClick }) {
  const D = PROFILE;

  return (
    <div className="newspaper-root">
      <div className="paper-grain" aria-hidden="true" />

      {/* ── MASTHEAD ── */}
      <header className="masthead">
        <div className="masthead-meta top-meta" style={{ justifyContent: 'space-between' }}>
          <span style={{ padding: '0px' }}>Est. Vadodara, 2022</span>
          <span style={{ padding: '0px 0px 0px 84px' }}>Vol. IV · No. 1</span>
          <span style={{ padding: '0px' }}>"All the Code That's Fit to Deploy"</span>
        </div>
        <div className="masthead-title" style={{ padding: '10px' }}>The Happy Patel</div>
        <div className="masthead-meta bottom-meta">
          <span>Wednesday, April 23, 2026</span>
          <span className="rule-divider">✦ happypatel.dev ✦</span>
          <span>Price: Open Source · Free</span>
        </div>
        <div className="masthead-rule double" />
        <nav className="nav-bar">
          {['About', 'Work', 'Projects', 'Skills', 'Contact'].map(s =>
            <span key={s} className="nav-item">{s}</span>
          )}
          <button className="peel-btn" onClick={onPeelClick} title="Switch to Terminal Mode">
            ⌨ Dev-Vault →
          </button>
        </nav>
        <div className="masthead-rule" />
      </header>

      {/* ── BROADSHEET ── */}
      <main className="broadsheet">

        {/* ── LEFT COLUMN ── */}
        <aside className="col col-left">

          {/* Weather */}
          <section className="section-block weather-block">
            <div className="section-kicker">Weather Desk</div>
            <div className="section-rule" />
            <div className="weather-row">
              <div className="weather-city">
                <div className="city-name">Vadodara</div>
                <div className="city-temp">38°C</div>
                <div className="city-desc">☀ Scorching &amp; sunny</div>
              </div>
              <div className="weather-vs">VS</div>
              <div className="weather-city right">
                <div className="city-name">Mississauga</div>
                <div className="city-temp">8°C</div>
                <div className="city-desc">❄ Grey &amp; drizzling</div>
              </div>
            </div>
            <div className="weather-note">Engineer chose correctly.</div>
          </section>

          {/* Classifieds — Skills */}
          <section className="section-block">
            <div className="section-kicker">Classifieds</div>
            <div className="section-rule" />
            <div className="classified-header">Professional Services for Hire</div>
            {Object.entries(D.skills).map(([cat, items]) => (
              <div key={cat} className="classified-group">
                <div className="classified-cat">{cat}</div>
                <div className="classified-tags">
                  {items.map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>
              </div>
            ))}
            <div className="classified-footer">Contact: {D.email}</div>
          </section>

          {/* Interactive Crossword */}
          <section className="section-block puzzle-block">
            <div className="section-kicker">Tech Crossword · Interactive</div>
            <div className="section-rule" />
            <CrosswordPuzzle />
          </section>

          {/* Debug Sudoku */}
          <section className="section-block sudoku-block">
            <div className="section-kicker">Debug Sudoku · Fill the Grid</div>
            <div className="section-rule" />
            <SudokuPuzzle />
          </section>

          {/* Pull Quote */}
          <blockquote className="pullquote">
            "The best engineers don't just solve problems — they build systems that prevent them
            from recurring. Everything else is just fixing symptoms."
            <cite>— Happy Patel, PSE 2, Guidewire Software India</cite>
          </blockquote>

          {/* Geek Horoscope */}
          <section className="section-block">
            <div className="section-kicker">Geek Horoscope · April 2026</div>
            <div className="section-rule" />
            {[
              ['♈ Aries', 'A prod deployment will fail at 4 p.m. on a Friday. The stars have seen your Terraform plan. They are concerned.'],
              ['♊ Gemini', 'Mercury is in retrograde. Avoid merging to main. Your rubber duck will provide better advice than your PR reviewers this week.'],
              ['♏ Scorpio', 'An N+1 query lurks in your codebase. You will not find it until it finds you — in a customer escalation.'],
              ['♐ Sagittarius', 'The AWS bill arrives. The stars suggest you check which EC2 instance you forgot to terminate in 2024.'],
              ['♑ Capricorn', 'Alignment is near. Your EXPLAIN ANALYZE output will finally reveal the truth you have long suspected: it was the index all along.'],
            ].map(([sign, text]) => (
              <div key={sign} className="horo-entry">
                <span className="horo-sign">{sign}</span>
                <span className="horo-text">{text}</span>
              </div>
            ))}
          </section>

        </aside>

        {/* ── CENTER COLUMN ── */}
        <article className="col col-center">

          {/* Hero */}
          <div className="hero-section">
            <div className="breaking-tag">◼ Breaking News</div>
            <h1 className="hero-headline">
              "Code, Curiosity &amp; Cloud: Happy Patel's Relentless Quest to Automate the Future"
            </h1>
            <div className="byline">
              By Our Staff Reporter · AI, Full-Stack &amp; Cloud Infrastructure Desk
            </div>
            <div className="hero-rule" />
          </div>

          {/* Story grid: portrait + copy | experience */}
          <div className="story-grid">
            <div className="story-col">
              <div className="portrait-wrap">
                <img src={portraitImg} alt="Happy Patel" className="portrait-img" />
                <div className="portrait-caption">
                  Happy Patel · Full-Stack Engineer &amp; AI Enthusiast · Vadodara, India
                </div>
              </div>
              <p className="article-body">
                When Happy Patel isn't untangling a gnarly PostgreSQL query plan at 2 a.m., he is
                probably building an AI agent that does it for him. His engineering philosophy is
                simple: if something can be automated, it should be — and if it can be made
                smarter, it will be.
              </p>
              <p className="article-body">
                "I don't just fix problems," Patel says. "I build systems that prevent them from
                recurring." That ethos drove a 40% workload reduction through Python/Node.js
                automation pipelines, a 25% PostgreSQL throughput gain through deep query-plan
                analysis, and — most recently — a suite of agentic workflows powered by AWS Bedrock.
              </p>
            </div>

            <div className="story-col">
              <div className="section-kicker">Experience Ledger</div>
              <div className="section-rule" />
              {D.experience.map((exp, i) => (
                <div key={i} className="exp-entry">
                  <div className="exp-role">{exp.role}</div>
                  <div className="exp-company">{exp.company} · {exp.location}</div>
                  <div className="exp-period">{exp.period}</div>
                  <ul className="exp-details">
                    {exp.details.map((d, j) => <li key={j}>{d}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="col-rule" />

          {/* Op-Ed */}
          <div className="oped-section">
            <div className="section-kicker">AI &amp; The Future Desk</div>
            <div className="section-rule" />
            <h3 className="oped-headline">"The Engineer Who Codes the Automation That Writes the Code"</h3>
            <p className="article-body">
              Happy Patel represents a new breed of software engineer — one who sits at the
              intersection of platform reliability, AI orchestration, and deep-system debugging.
              His work with AWS Bedrock agentic workflows is not a side project; it is a preview
              of how he believes all software will be built within a decade.
            </p>
            <p className="article-body">
              From running local LLMs via Ollama in Project Sidereal, to fine-tuning Hugging Face
              models for financial analysis, Patel's AI interests are hands-on and
              production-focused. "I want to understand the model's reasoning, not just call an
              API," he notes. His LLMOps discipline — tracking inference quality, prompt
              reliability, and output determinism — sets him apart from engineers who treat AI
              as a black box.
            </p>
            <p className="article-body">
              The same problem-solving drive that earned him three promotions in 36 months at
              Guidewire now fuels a daily habit of reading papers, building experiments, and
              asking: <em>"How can I make this system smarter tomorrow than it is today?"</em>
            </p>
          </div>

          <div className="col-rule" />

          {/* Late Edition Tech Briefs */}
          <div className="late-edition">
            <div className="section-kicker">Late Edition · Tech Briefs</div>
            <div className="section-rule" />
            <div className="briefs-grid">
              {[
                ['AWS · Bedrock', 'Amazon Expands Bedrock Agent Capabilities with Multi-Step Reasoning', "AWS Bedrock's latest agent framework now supports multi-hop tool chaining, enabling engineers like Patel to build fully autonomous workflows that plan, act, and self-correct without human intervention."],
                ['PostgreSQL · Perf', 'PostgreSQL 17 Ships Vacuuming Overhaul — 30% I/O Gains Reported', 'The latest major release introduces a redesigned autovacuum scheduler and improved EXPLAIN ANALYZE output — directly relevant to the Aurora-hosted pipelines Patel maintains.'],
                ['GoLang · 1.23', 'Go 1.23 Brings Rangefunc Iterators and Faster Compile Times', 'Go 1.23 formalises range-over-function iterators. Patel, who writes core services in GoLang at Guidewire, notes the compile-time improvements cut local dev cycles measurably.'],
                ['LLMOps · Industry', 'LLMOps Emerges as a Formal Discipline — Demand for Practitioners Surges', 'Industry analysts count LLMOps among the top five engineering skills in demand for 2026. Patel, tracking prompt reliability and inference cost, finds himself ahead of the curve.'],
                ['Okta · Identity', 'Okta Releases Workforce Identity Cloud v3 — Zero-Trust by Default', "Okta v3 ships zero-trust policy enforcement at the session level. Patel's Identity & Security pod at Guidewire India is evaluating it for SOC2 compliance upgrades."],
                ['Terraform · Cloud', "HashiCorp's OpenTofu Fork Gains Momentum Among Enterprise Teams", "The open-source OpenTofu fork has reached feature parity. Patel, who provisions Guidewire's multi-region AWS infrastructure via Terraform, is watching the migration path closely."],
                ['Kubernetes · DevOps', 'K8s 1.30 "Uwubernetes" Rolls Out Gateway API as Stable', "Kubernetes 1.30 graduates the Gateway API to stable. Patel's container orchestration work spans multi-cluster deployments where the new API simplifies traffic management."],
                ['Node.js · Runtime', 'Node.js 22 LTS Ships with Built-in Test Runner and Native ESM', 'Node.js 22 LTS introduces a production-grade built-in test runner and first-class ESM support. Patel calls the built-in test runner "long overdue."'],
                ['React · Frontend', 'React 19 Stable: Server Components and Actions Land in Production', "React 19's stable release brings Server Components and Server Actions. Patel navigates this boundary daily, building full-stack features across Node.js APIs and React UIs."],
              ].map(([tag, headline, body]) => (
                <div key={tag} className="brief-item">
                  <div className="brief-tag">{tag}</div>
                  <div className="brief-headline">{headline}</div>
                  <p className="article-body small">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-rule" />

          {/* Did You Know */}
          <div className="did-you-know">
            <div className="section-kicker">Did You Know? · Happy Patel Edition</div>
            <div className="section-rule" />
            <div className="dyk-grid">
              {[
                ['⚡', 'Fastest Debug', 'Traced a production memory leak to an unclosed stream in under 2 hours — with only CloudTrail logs and a hypothesis.'],
                ['🌐', 'Most-Used AWS Svc', 'Amazon SQS. Message queues, Patel says, are "the unsung heroes of distributed systems."'],
                ['🎯', 'Favourite SQL Clause', 'EXPLAIN ANALYZE. "It never lies. Unlike standup updates."'],
                ['🔐', 'Security Passion', 'Okta IDP federation. Zero-trust isn\'t a buzzword — it\'s a design philosophy he applies from day one.'],
                ['🤖', 'First AI Project', 'A Python script that auto-triaged support tickets using keyword matching. "Embarrassingly simple. Embarrassingly effective."'],
                ['🃏', 'Debugging Style', 'Rubber duck first, Stack Overflow second, AWS docs third. In that exact order, every time.'],
              ].map(([icon, title, fact]) => (
                <div key={title} className="dyk-item">
                  <div className="dyk-icon">{icon}</div>
                  <div>
                    <div className="dyk-title">{title}</div>
                    <div className="dyk-fact">{fact}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-rule" />

        </article>

        {/* ── RIGHT COLUMN ── */}
        <aside className="col col-right">

          {/* Relocation */}
          <section className="section-block relocation-block">
            <div className="section-kicker">World Desk</div>
            <div className="section-rule" />
            <div className="relocation-headline">Mississauga → Vadodara</div>
            <div className="relocation-sub">An 11,600 km career move</div>
            <div className="relocation-route">
              <div className="route-city from">🍁 Mississauga</div>
              <div className="route-line">
                <div className="route-dot" />
                <div className="route-track" />
                <div className="route-dot" />
              </div>
              <div className="route-city to">🇮🇳 Vadodara</div>
            </div>
            <p className="article-body small">
              3 yrs · 3 promotions · AWS Aurora · Okta · GoLang. Armed with cloud expertise,
              he returned home to build AI-augmented systems.
            </p>
          </section>

          {/* Projects */}
          <section className="section-block">
            <div className="section-kicker">Projects Desk</div>
            <div className="section-rule" />
            {D.projects.map((p, i) => (
              <div key={i} className="project-entry">
                <div className="project-name">{p.name}</div>
                <div className="project-desc">{p.desc}</div>
                <div className="project-stack">
                  {p.stack.map(s => <span key={s} className="stack-tag">{s}</span>)}
                </div>
              </div>
            ))}
          </section>

          {/* Contact */}
          <section className="section-block contact-block">
            <div className="section-kicker">Contact</div>
            <div className="section-rule" />
            <div className="contact-line">📍 {D.location} ({D.locationPrev})</div>
            <div className="contact-line">✉ {D.email}</div>
            <div className="contact-line">⌨ {D.github}</div>
            <div className="contact-line">🔗 {D.linkedin}</div>
          </section>

          {/* Education */}
          <section className="section-block">
            <div className="section-kicker">Education</div>
            <div className="section-rule" />
            <div className="edu-degree">{D.education.degree}</div>
            <div className="edu-school">{D.education.institution}</div>
            <div className="edu-year">{D.education.location} · {D.education.year}</div>
          </section>

          {/* Hobbies */}
          <section className="section-block">
            <div className="section-kicker">Off-Duty Correspondent</div>
            <div className="section-rule" />
            <div className="hobby-entry">
              <div className="hobby-head">🏸 Racket Sports</div>
              <p className="article-body small">
                A devoted badminton player since university, Patel has recently developed a strong
                bias toward Pickleball — the fastest-growing sport in North America that followed
                him back to India. "Same reflexes, smaller court, twice the banter."
              </p>
            </div>
            <div className="hobby-entry">
              <div className="hobby-head">🎮 Gaming</div>
              <p className="article-body small">
                When the terminal closes, a different screen opens. Patel gravitates toward
                high-octane <strong>FPS titles</strong> and immersive <strong>story-mode
                  games</strong> — preferably co-op, preferably with friends who communicate
                poorly under pressure.
              </p>
            </div>
            <div className="hobby-entry">
              <div className="hobby-head">✈ Passport Stamps</div>
              <div className="travel-list">
                {[
                  ['🇮🇳', 'India', 'Across multiple states'],
                  ['🇨🇦', 'Canada', '3 years'],
                  ['🇺🇸', 'USA', 'Cross-border adventures'],
                  ['🇬🇧', 'United Kingdom', 'London & beyond'],
                  ['🇦🇪', 'UAE', 'Dubai — city of the future'],
                ].map(([flag, country, note]) => (
                  <div key={country} className="travel-row">
                    <span className="travel-flag">{flag}</span>
                    <div>
                      <div className="travel-country">{country}</div>
                      <div className="travel-note">{note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hobby-entry">
              <div className="hobby-head">🥾 Outdoors</div>
              <p className="article-body small">
                Patel's ideal weekend: a trail that climbs something worth climbing, or a car
                pointed at the horizon with good company and no fixed itinerary. Hiking and long
                road trips with friends and family — the longer, the better.
              </p>
            </div>
          </section>

          {/* AI Interests */}
          <section className="section-block ai-callout">
            <div className="section-kicker">AI Interests</div>
            <div className="section-rule" />
            <div className="ai-interest-list">
              {[
                ['AWS Bedrock', 'Agentic workflow orchestration'],
                ['Ollama / Hugging Face', 'Local LLM inference'],
                ['LLMOps', 'Prompt reliability & output quality'],
                ['PostgreSQL AI', 'Vector search & AI-driven query planning'],
                ['Automation', 'Self-healing systems & CI intelligence'],
              ].map(([title, desc]) => (
                <div key={title} className="ai-interest-item">
                  <div className="ai-interest-title">{title}</div>
                  <div className="ai-interest-desc">{desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Ticker */}
          <section className="section-block">
            <div className="section-kicker">Patel Skills Exchange · Live</div>
            <div className="section-rule" />
            <SkillsTicker />
          </section>

        </aside>
      </main>

      {/* Footer */}
      <footer className="newspaper-footer">
        <span>{D.name} · {D.title}</span>
        <span>{D.website} · {D.location}</span>
        <span>© 2026 The Happy Herald · All Rights Reserved</span>
      </footer>
    </div>
  );
}
