import React from 'react';

// ─── TweaksPanel ──────────────────────────────────────────────────────────────
// Shown only when the Claude edit-mode message is received (or you add a toggle).
// All state lives in App.jsx; this component just fires onSave callbacks.

export default function TweaksPanel({ tweaks, onSave }) {
  return (
    <div className="tweaks-panel">
      <div className="tweaks-title">Tweaks</div>

      <label className="tweak-label">Terminal color</label>
      <div className="tweak-options">
        {['green', 'amber', 'cyan'].map(c => (
          <button
            key={c}
            className={`tweak-opt ${tweaks.terminalColor === c ? 'selected' : ''}`}
            onClick={() => onSave({ terminalColor: c })}
          >
            {c}
          </button>
        ))}
      </div>

      <label className="tweak-label">Paper tone</label>
      <div className="tweak-options">
        {['sepia', 'ivory', 'dusk'].map(p => (
          <button
            key={p}
            className={`tweak-opt ${tweaks.paperTone === p ? 'selected' : ''}`}
            onClick={() => onSave({ paperTone: p })}
          >
            {p}
          </button>
        ))}
      </div>

      <label className="tweak-label">Flip speed: {tweaks.flipSpeed}ms</label>
      <input
        type="range"
        min="300"
        max="2000"
        step="100"
        value={tweaks.flipSpeed}
        onChange={e => onSave({ flipSpeed: +e.target.value })}
        className="tweak-slider"
      />

      <label className="tweak-label">
        <input
          type="checkbox"
          checked={tweaks.showScanlines}
          onChange={e => onSave({ showScanlines: e.target.checked })}
          style={{ marginRight: 6 }}
        />
        Scanlines
      </label>
    </div>
  );
}
