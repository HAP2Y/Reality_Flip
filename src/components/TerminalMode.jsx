import React from 'react';
import PROFILE from '../data/profile.js';

// ─── Matrix Rain ──────────────────────────────────────────────────────────────
const MatrixRain = ({ onDone }) => {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    const cols  = Math.floor(canvas.width / 16);
    const drops = Array(cols).fill(1);
    const chars = 'アイウエオカキクケコサシスセソタチツテトABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const draw = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = y === 1 ? '#afffaf' : '#00ff41';
        ctx.font = '15px monospace';
        ctx.fillText(char, i * 16, y * 16);
        if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };
    const id   = setInterval(draw, 50);
    const stop = setTimeout(() => { clearInterval(id); onDone?.(); }, 4000);
    return () => { clearInterval(id); clearTimeout(stop); };
  }, [onDone]);

  return (
    <div style={{ position:'fixed', inset:0, zIndex:100, background:'#000' }}>
      <canvas ref={canvasRef} style={{ display:'block' }} />
      <div style={{ position:'absolute', bottom:40, left:0, right:0, textAlign:'center', color:'#00ff41', fontFamily:'monospace', fontSize:14, letterSpacing:2 }}>
        [ MATRIX PROTOCOL ACTIVE — press any key to exit ]
      </div>
    </div>
  );
};

// ─── ASCII art for the relocate command ───────────────────────────────────────
const RELOCATE_ART = `
  ┌─────────────────────────────────────────────────────────┐
  │          TRAJECTORY: MISSISSAUGA → VADODARA             │
  ├─────────────────────────────────────────────────────────┤
  │                                                         │
  │  🍁 MISSISSAUGA, ON                                     │
  │    ● Software Engineer · Guidewire HQ                   │
  │    | Aug 2022 – Aug 2025 (3 years)                      │
  │    |                                                     │
  │    |  ✈  11,600 km journey                              │
  │    |  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~>               │
  │    |                                                     │
  │    ▼                                                     │
  │  🇮🇳 VADODARA, GUJARAT, INDIA                            │
  │    ● PSE 2 · Guidewire India · Aug 2025 – Present       │
  │    | Building AI agentic workflows                       │
  │    | PostgreSQL SME · Okta Identity Pod                  │
  │                                                         │
  │  STATUS: RELOCATION SUCCESSFUL ✓                        │
  │  MISSION: Build the future from home.                   │
  └─────────────────────────────────────────────────────────┘`;

// ─── Command definitions ──────────────────────────────────────────────────────
// Each command returns an array of line objects: { t: type, v: text }
// Types: sys | out | entry | sub | warn | amber | map | gap
const COMMANDS = {
  help: () => [
    { t:'sys', v:'Available commands:' },
    { t:'out', v:'  about      — who is Happy Patel' },
    { t:'out', v:'  work       — experience timeline' },
    { t:'out', v:'  skills     — technical expertise' },
    { t:'out', v:'  projects   — side projects & builds' },
    { t:'out', v:'  education  — academic background' },
    { t:'out', v:'  contact    — get in touch' },
    { t:'out', v:'  clear      — clear terminal' },
    { t:'gap' },
    { t:'sys', v:'Fun commands:' },
    { t:'out', v:'  sudo             — try your luck' },
    { t:'out', v:'  matrix           — enter the matrix' },
    { t:'out', v:'  relocate         — trace the journey' },
    { t:'out', v:'  guess-code       — mini-game: win a secret' },
    { t:'out', v:'  ask-ai [query]   — consult Happy-GPT' },
  ],

  about: () => [
    { t:'sys', v:`IDENTITY: ${PROFILE.name}` },
    { t:'out', v:`ROLE:     ${PROFILE.title}` },
    { t:'out', v:`LOCATION: ${PROFILE.location} (${PROFILE.locationPrev})` },
    { t:'gap' },
    { t:'out', v: PROFILE.summary },
  ],

  work: () => [
    { t:'sys', v:`EXPERIENCE LOG — ${PROFILE.experience.length} entries` },
    { t:'gap' },
    ...PROFILE.experience.flatMap((e, i) => [
      { t:'entry', v:`[${i+1}] ${e.company} · ${e.location}` },
      { t:'out',   v:`    ${e.role} · ${e.period}` },
      ...e.details.map(d => ({ t:'sub', v:`    ↳ ${d}` })),
      { t:'gap' },
    ]),
  ],

  skills: () => [
    { t:'sys', v:'SKILL MATRIX' },
    { t:'gap' },
    ...Object.entries(PROFILE.skills).flatMap(([cat, items]) => [
      { t:'entry', v:`▸ ${cat}` },
      { t:'out',   v:`  ${items.join(' · ')}` },
      { t:'gap' },
    ]),
  ],

  projects: () => [
    { t:'sys', v:'PROJECT REGISTRY' },
    { t:'gap' },
    ...PROFILE.projects.flatMap(p => [
      { t:'entry', v:`◆ ${p.name}` },
      { t:'out',   v:`  ${p.desc}` },
      { t:'sub',   v:`  Stack: ${p.stack.join(', ')}` },
      { t:'gap' },
    ]),
  ],

  education: () => [
    { t:'sys', v:'EDUCATION' },
    { t:'gap' },
    { t:'entry', v: PROFILE.education.degree },
    { t:'out',   v: PROFILE.education.institution },
    { t:'sub',   v:`${PROFILE.education.location} · Class of ${PROFILE.education.year}` },
  ],

  contact: () => [
    { t:'sys', v:'CONTACT ENDPOINTS' },
    { t:'gap' },
    { t:'out', v:`EMAIL    : ${PROFILE.email}` },
    { t:'out', v:`GITHUB   : ${PROFILE.github}` },
    { t:'out', v:`LINKEDIN : ${PROFILE.linkedin}` },
    { t:'out', v:`LOCATION : ${PROFILE.location}` },
  ],

  sudo: () => [
    { t:'warn',  v:'[sudo] password for happy: ' },
    { t:'warn',  v:'Sorry, user happy is not in the sudoers file.' },
    { t:'warn',  v:'This incident will be reported to AWS CloudTrail.' },
    { t:'gap' },
    { t:'amber', v:'...just kidding. Accessing restricted Patel-Files...' },
    { t:'amber', v:'TOP SECRET: Favorite DB = PostgreSQL. Optimization via EXPLAIN ANALYZE.' },
    { t:'amber', v:'CLEARANCE LEVEL: PSE 2 / Okta-Verified / AWS-Certified.' },
  ],

  relocate: () => [
    { t:'sys', v:'LOADING TRAJECTORY DATA...' },
    { t:'map', v: RELOCATE_ART },
  ],
};

// ─── ask-ai mock responses ────────────────────────────────────────────────────
const askAiResponse = (query) => {
  if (!query.trim()) return [{ t:'warn', v:'Usage: ask-ai [your question]' }];
  const q = query.toLowerCase();
  const map = [
    { k:['database','db','postgres','sql'],   v:"Happy-GPT: Analyzing logs... Happy is a PostgreSQL SME with deep focus on Aurora optimization, query planning via EXPLAIN ANALYZE, and connection pooling strategies. 25% throughput boost documented." },
    { k:['stack','language','tech'],           v:"Happy-GPT: Primary stack fingerprint → Node.js + Express backend, React frontends, GoLang for core services, Python for automation & AI pipelines. AWS is the cloud layer of choice." },
    { k:['ai','ml','bedrock','llm'],           v:"Happy-GPT: Accessing AI module... Happy built agentic workflows via AWS Bedrock, runs local inference with Ollama, and deployed Project Sidereal using Hugging Face models. LLMOps practitioner." },
    { k:['canada','toronto','mississauga'],    v:"Happy-GPT: Cross-referencing location logs... 3 years at Guidewire Mississauga. 3 promotions (TSE→PSE→PSE2) in 36 months. Expert in AWS incident resolution and enterprise SaaS reliability." },
    { k:['aws','cloud','infrastructure'],      v:"Happy-GPT: Cloud inventory scan... AWS services deployed: RDS, Aurora, DynamoDB, SQS, S3, EC2, CloudTrail. Terraform for IaC. Kubernetes + Docker for container orchestration." },
    { k:['security','okta','auth'],            v:"Happy-GPT: Security clearance check... Happy is an Okta Identity SME, SOC2 & ISO 27001 aware, and leads the Identity & Security pod at Guidewire India." },
    { k:['project','sidereal','fraud'],        v:"Happy-GPT: Project registry accessed... Notable: Project Sidereal (AI/financial engine), FraudShield-Lite (real-time PostgreSQL fraud detection), AI Automation Suite (Node.js financial pipelines)." },
  ];
  for (const { k, v } of map) {
    if (k.some(kw => q.includes(kw))) return [{ t:'amber', v }];
  }
  return [
    { t:'amber', v:`Happy-GPT: Analyzing query "${query}"...` },
    { t:'amber', v:`Best match: Full-stack engineer with AWS + AI expertise. Try asking about: database, stack, ai, security, projects, canada.` },
  ];
};

// ─── guess-code game ──────────────────────────────────────────────────────────
const GAME_ANSWERS = ['explain analyze','explain','index','indexes','connection pool','vacuum','partitioning','caching','query plan','autovacuum'];

// ─── Terminal Component ───────────────────────────────────────────────────────
export default function TerminalMode({ onPeelClick }) {
  const [history, setHistory] = React.useState([
    { t:'sys', v:'HAPPY-VAULT v2.0 — SECURE SHELL INITIALISED' },
    { t:'out', v:`IDENTITY: ${PROFILE.name} · ${PROFILE.title}` },
    { t:'out', v:`LOCATION: ${PROFILE.location}` },
    { t:'sys', v:'Type "help" to list commands.' },
    { t:'gap' },
  ]);
  const [input,      setInput]      = React.useState('');
  const [cmdHistory, setCmdHistory] = React.useState([]);
  const [histIdx,    setHistIdx]    = React.useState(-1);
  const [showMatrix, setShowMatrix] = React.useState(false);
  const [gameMode,   setGameMode]   = React.useState(false);
  const [attempts,   setAttempts]   = React.useState(0);
  const bottomRef = React.useRef(null);
  const inputRef  = React.useRef(null);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ block:'nearest' });
  }, [history]);

  const pushLines = (lines) => setHistory(h => [...h, ...lines]);

  const handleGuess = (guess) => {
    const g   = guess.toLowerCase().trim();
    const ok  = GAME_ANSWERS.some(a => g.includes(a));
    const att = attempts + 1;
    setAttempts(att);
    if (ok) {
      pushLines([
        { t:'entry', v:`> ${guess}` },
        { t:'sys',   v:'◆◆◆ CORRECT! ◆◆◆' },
        { t:'amber', v:'SECRET UNLOCKED: The key to 25% PostgreSQL throughput gain?' },
        { t:'amber', v:'Answer: EXPLAIN ANALYZE + index tuning + connection pooling (PgBouncer).' },
        { t:'amber', v:'Happy cracked it. Now you know too.' },
        { t:'gap' },
      ]);
      setGameMode(false); setAttempts(0);
    } else if (att >= 3) {
      pushLines([
        { t:'entry', v:`> ${guess}` },
        { t:'warn',  v:'GAME OVER. The answer was: EXPLAIN ANALYZE + index optimization.' },
        { t:'warn',  v:`You had ${att} attempts. PostgreSQL demands respect.` },
        { t:'gap' },
      ]);
      setGameMode(false); setAttempts(0);
    } else {
      pushLines([
        { t:'entry', v:`> ${guess}` },
        { t:'warn',  v:`Incorrect. ${3 - att} attempt(s) remaining.` },
        { t:'sub',   v:'Hint: Think about how PostgreSQL PLANS queries before executing them...' },
        { t:'gap' },
      ]);
    }
  };

  const handleCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setCmdHistory(h => [trimmed, ...h]);
    setHistIdx(-1);

    if (gameMode) { handleGuess(trimmed); return; }

    // ask-ai [query]
    if (trimmed.toLowerCase().startsWith('ask-ai')) {
      const query = trimmed.slice(6).trim();
      pushLines([
        { t:'entry', v:`$ ${trimmed}` },
        { t:'sys',   v:'HAPPY-GPT: Processing query...' },
        ...askAiResponse(query),
        { t:'gap' },
      ]);
      return;
    }

    const cmd = trimmed.toLowerCase();

    // guess-code mini-game
    if (cmd === 'guess-code') {
      pushLines([
        { t:'entry', v:`$ ${trimmed}` },
        { t:'sys',   v:'MINI-GAME: GUESS THE POSTGRESQL OPTIMIZATION TRICK' },
        { t:'out',   v:'Challenge: What technique did Happy use to boost throughput by 25%?' },
        { t:'sub',   v:'Hint: It involves understanding how the query PLANS execution...' },
        { t:'sub',   v:'You have 3 attempts. Enter your answer:' },
        { t:'gap' },
      ]);
      setGameMode(true); setAttempts(0); return;
    }

    if (cmd === 'matrix') {
      pushLines([{ t:'entry', v:`$ ${trimmed}` }, { t:'sys', v:'INITIATING MATRIX PROTOCOL...' }]);
      setShowMatrix(true); return;
    }

    if (cmd === 'clear') {
      setHistory([{ t:'sys', v:'Terminal cleared. Type "help" for commands.' }, { t:'gap' }]); return;
    }

    const fn = COMMANDS[cmd];
    if (fn) {
      pushLines([{ t:'entry', v:`$ ${trimmed}` }, ...fn(), { t:'gap' }]);
    } else {
      pushLines([
        { t:'entry', v:`$ ${trimmed}` },
        { t:'warn',  v:`Command not found: ${trimmed}. Type "help" for available commands.` },
        { t:'gap' },
      ]);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input); setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = Math.min(histIdx + 1, cmdHistory.length - 1);
      setHistIdx(idx); setInput(cmdHistory[idx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = Math.max(histIdx - 1, -1);
      setHistIdx(idx); setInput(idx === -1 ? '' : cmdHistory[idx]);
    }
  };

  const COLOR_MAP = { sys:'term-sys', out:'term-out', entry:'term-entry', sub:'term-sub', warn:'term-warn', amber:'term-amber', map:'term-map' };

  return (
    <div className="terminal-root" onClick={() => inputRef.current?.focus()}>
      {showMatrix && (
        <MatrixRain onDone={() => {
          setShowMatrix(false);
          pushLines([{ t:'sys', v:'MATRIX PROTOCOL TERMINATED. Reality restored.' }, { t:'gap' }]);
        }} />
      )}

      <div className="scanlines"  aria-hidden="true" />
      <div className="flicker"    aria-hidden="true" />

      {/* Title bar */}
      <div className="term-titlebar">
        <div className="term-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="term-title">HAPPY-VAULT // SECURE SHELL // happy@patel:~$</div>
        <button className="term-peel-btn" onClick={onPeelClick} title="Switch to Newspaper Mode">
          📰 Herald →
        </button>
      </div>

      {/* Output */}
      <div className="term-body">
        {history.map((line, i) => {
          if (line.t === 'gap') return <div key={i} className="term-gap" />;
          if (line.t === 'map') return <pre key={i} className="term-map">{line.v}</pre>;
          return <div key={i} className={`term-line ${COLOR_MAP[line.t] || 'term-out'}`}>{line.v}</div>;
        })}

        {/* Input prompt */}
        <div className="term-input-row">
          <span className="term-prompt">{gameMode ? '  guess> ' : '$ '}</span>
          <span className="term-cursor">█</span>
          <input
            ref={inputRef}
            className="term-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Status bar */}
      <div className="term-statusbar">
        <span>NORMAL</span>
        <span>Node.js · React · GoLang · Python · AWS · PostgreSQL</span>
        <span>UTF-8 · LF · happy@patel</span>
      </div>
    </div>
  );
}
