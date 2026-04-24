import React from 'react';
import NewspaperMode from './components/NewspaperMode.jsx';
import TerminalMode from './components/TerminalMode.jsx';
import TweaksPanel from './components/TweaksPanel.jsx';

// ─── Default tweak values — edit these to change the initial look ─────────────
const TWEAK_DEFAULTS = {
  terminalColor: 'green',   // 'green' | 'amber' | 'cyan'
  paperTone:     'sepia',   // 'sepia' | 'ivory' | 'dusk'
  flipSpeed:      900,      // ms — how long the 3D page flip takes
  showScanlines:  true,     // CRT scanline overlay on terminal
};

// ─── CSS variable maps ────────────────────────────────────────────────────────
const TERM_COLORS = {
  green: { '--term-primary': '#33ff66', '--term-dim': '#1a7a3a', '--term-amber': '#ffb347', '--term-bg': '#0a140a' },
  amber: { '--term-primary': '#ffb74d', '--term-dim': '#8a6020', '--term-amber': '#ffe082', '--term-bg': '#0f0c06' },
  cyan:  { '--term-primary': '#4dd0e1', '--term-dim': '#006064', '--term-amber': '#ffcc02', '--term-bg': '#030d10' },
};
const PAPER_TONES = {
  sepia: { '--paper-bg': '#f5edda', '--paper-ink': '#1a1208', '--paper-mid': '#6b5030', '--paper-rule': '#4a3728', '--paper-accent': '#8b0000' },
  ivory: { '--paper-bg': '#fafaf5', '--paper-ink': '#111111', '--paper-mid': '#555555', '--paper-rule': '#222222', '--paper-accent': '#003580' },
  dusk:  { '--paper-bg': '#ede8f5', '--paper-ink': '#1a1230', '--paper-mid': '#5a4878', '--paper-rule': '#3a2860', '--paper-accent': '#7b0062' },
};

export default function App() {
  const [tweaks, setTweaks] = React.useState(() => {
    try { return { ...TWEAK_DEFAULTS, ...JSON.parse(localStorage.getItem('rf-tweaks') || '{}') }; }
    catch { return TWEAK_DEFAULTS; }
  });

  const [mode, setMode] = React.useState(
    () => localStorage.getItem('rf-mode') || 'newspaper'
  );

  const [showTweaks, setShowTweaks] = React.useState(false);

  // Listen for edit-mode messages from parent (Claude artifact host)
  React.useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode')   setShowTweaks(true);
      if (e.data?.type === '__deactivate_edit_mode') setShowTweaks(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const saveTweaks = (updates) => {
    const next = { ...tweaks, ...updates };
    setTweaks(next);
    localStorage.setItem('rf-tweaks', JSON.stringify(next));
  };

  const flip = () => {
    const next = mode === 'newspaper' ? 'terminal' : 'newspaper';
    setMode(next);
    localStorage.setItem('rf-mode', next);
  };

  // Build CSS variable object from current tweaks
  const cssVars = {
    ...(TERM_COLORS[tweaks.terminalColor] || TERM_COLORS.green),
    ...(PAPER_TONES[tweaks.paperTone]     || PAPER_TONES.sepia),
    '--flip-speed': `${tweaks.flipSpeed}ms`,
    '--scanlines':  tweaks.showScanlines ? '1' : '0',
  };

  return (
    <div className="app-root" style={cssVars}>
      <div className="flip-container">
        <div
          className={`flip-card ${mode === 'terminal' ? 'flipped' : ''}`}
          style={{ transition: `transform ${tweaks.flipSpeed}ms cubic-bezier(0.645,0.045,0.355,1.000)` }}
        >
          {/* Front face — Newspaper */}
          <div className="flip-face flip-face-front">
            <NewspaperMode onPeelClick={flip} />
          </div>

          {/* Back face — Terminal */}
          <div className="flip-face flip-face-back">
            <TerminalMode onPeelClick={flip} />
          </div>
        </div>
      </div>

      {showTweaks && (
        <TweaksPanel tweaks={tweaks} onSave={saveTweaks} />
      )}
    </div>
  );
}
