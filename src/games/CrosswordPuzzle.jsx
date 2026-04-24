import React from 'react';

// ─── Grid definition ──────────────────────────────────────────────────────────
// l = correct letter | g = 1 means pre-filled (grey) | b = 1 means black square
const CW_GRID = [
  [{ l:'A',g:0 },{ l:'W',g:1 },{ l:'S',g:0 },{ b:1 },      { l:'G',g:0 },{ b:1 },      { b:1 }     ],
  [{ l:'P',g:1 },{ l:'Y',g:0 },{ l:'T',g:1 },{ l:'H',g:0 },{ l:'O',g:1 },{ l:'N',g:0 },{ b:1 }     ],
  [{ l:'O',g:0 },{ l:'K',g:1 },{ l:'T',g:0 },{ l:'A',g:0 },{ l:'L',g:1 },{ b:1 },      { b:1 }     ],
  [{ b:1 },      { b:1 },      { l:'R',g:0 },{ l:'E',g:1 },{ l:'A',g:1 },{ l:'C',g:0 },{ l:'T',g:1 }],
  [{ b:1 },      { b:1 },      { b:1 },      { b:1 },      { l:'N',g:0 },{ b:1 },      { b:1 }     ],
  [{ b:1 },      { b:1 },      { b:1 },      { b:1 },      { l:'G',g:0 },{ b:1 },      { b:1 }     ],
];

const CW_NUMBERS = { '0,0':1, '0,4':2, '1,0':3, '2,0':4, '3,2':5 };

const CW_CLUES = {
  across: [
    [1, "Happy's cloud platform (3 letters)"],
    [3, "Snake-charming scripting language (6)"],
    [4, "Identity provider — Happy's SME area (4)"],
    [5, "Facebook's UI library — Happy's frontend (5)"],
  ],
  down: [
    [2, "Google's compiled language. Rhymes with 'so-lang' (6)"],
  ],
};

const CW_WORDS = [
  { id:'1A', cells:[[0,0],[0,1],[0,2]] },
  { id:'2D', cells:[[0,4],[1,4],[2,4],[3,4],[4,4],[5,4]] },
  { id:'3A', cells:[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5]] },
  { id:'4A', cells:[[2,0],[2,1],[2,2],[2,3]] },
  { id:'5A', cells:[[3,2],[3,3],[3,4],[3,5],[3,6]] },
];

const ROWS = 6, COLS = 7;

export default function CrosswordPuzzle() {
  const initVals = () => {
    const v = {};
    CW_GRID.forEach((row, r) => row.forEach((cell, c) => {
      if (!cell.b && !cell.g) v[`${r},${c}`] = '';
    }));
    return v;
  };

  const [vals, setVals] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('cw-vals') || 'null') || initVals(); }
    catch { return initVals(); }
  });
  const [selected,   setSelected]   = React.useState(null);
  const [activeWord, setActiveWord] = React.useState(null);
  const [solved,     setSolved]     = React.useState(false);
  const [checked,    setChecked]    = React.useState({});
  const inputRefs = React.useRef({});

  const saveVals = (v) => { setVals(v); localStorage.setItem('cw-vals', JSON.stringify(v)); };
  const getCell        = (r, c) => CW_GRID[r]?.[c];
  const getWordForCell = (r, c) => CW_WORDS.find(w => w.cells.some(([wr,wc]) => wr===r && wc===c));

  const selectCell = (r, c) => {
    setSelected([r,c]);
    setActiveWord(getWordForCell(r,c)?.id || null);
    setTimeout(() => inputRefs.current[`${r},${c}`]?.focus(), 0);
  };

  const handleKey = (e, r, c) => {
    const word = getWordForCell(r, c);
    if (!word) return;
    const idx = word.cells.findIndex(([wr,wc]) => wr===r && wc===c);
    if (e.key === 'Backspace') {
      if (!getCell(r,c).g) {
        if (vals[`${r},${c}`]) { saveVals({ ...vals, [`${r},${c}`]:'' }); }
        else if (idx > 0) { const [pr,pc] = word.cells[idx-1]; if (!getCell(pr,pc).g) selectCell(pr,pc); }
      }
      e.preventDefault(); return;
    }
    const dirs = { ArrowRight:[0,1], ArrowLeft:[0,-1], ArrowUp:[-1,0], ArrowDown:[1,0] };
    if (dirs[e.key]) {
      e.preventDefault();
      const [dr,dc] = dirs[e.key];
      let nr=r+dr, nc=c+dc;
      while (nr>=0&&nr<ROWS&&nc>=0&&nc<COLS) {
        const cell=getCell(nr,nc); if(cell&&!cell.b){selectCell(nr,nc);break;} nr+=dr;nc+=dc;
      }
    }
  };

  const handleInput = (e, r, c) => {
    const ch = e.target.value.replace(/[^a-zA-Z]/g,'').toUpperCase().slice(-1);
    const nv = { ...vals, [`${r},${c}`]: ch };
    saveVals(nv);
    const allCorrect = CW_GRID.every((row,rr) => row.every((cell,cc) => cell.b||cell.g||(nv[`${rr},${cc}`]||'')===cell.l));
    setSolved(allCorrect);
    const word = getWordForCell(r,c);
    if (word && ch) {
      const idx = word.cells.findIndex(([wr,wc])=>wr===r&&wc===c);
      if (idx<word.cells.length-1) { const [nr,nc]=word.cells[idx+1]; if(!getCell(nr,nc).g) selectCell(nr,nc); }
    }
  };

  const checkAnswers = () => {
    const errs = {};
    CW_GRID.forEach((row,r)=>row.forEach((cell,c)=>{
      const key=`${r},${c}`; if(!cell.b&&!cell.g&&vals[key]&&vals[key]!==cell.l) errs[key]=true;
    }));
    setChecked(errs); setTimeout(()=>setChecked({}),1500);
  };

  const reveal = () => {
    const nv={...vals}; CW_GRID.forEach((row,r)=>row.forEach((cell,c)=>{ if(!cell.b&&!cell.g) nv[`${r},${c}`]=cell.l; }));
    saveVals(nv); setSolved(true);
  };

  const reset = () => { saveVals(initVals()); setSolved(false); setChecked({}); };
  const isInActiveWord = (r,c) => activeWord && CW_WORDS.find(w=>w.id===activeWord)?.cells.some(([wr,wc])=>wr===r&&wc===c);

  return (
    <div className="cw-container">
      {solved && <div className="cw-solved">✓ Solved! Happy approves.</div>}
      <div className="cw-grid">
        {CW_GRID.map((row,r)=>(
          <div key={r} className="cw-row">
            {row.map((cell,c)=>{
              const key=`${r},${c}`, num=CW_NUMBERS[key];
              const isSelected=selected?.[0]===r&&selected?.[1]===c;
              if(cell.b) return <div key={c} className="cw-black"/>;
              if(cell.g) return (
                <div key={c} className={`cw-cell given ${isInActiveWord(r,c)?'in-word':''}`}>
                  {num&&<span className="cw-num">{num}</span>}
                  <span className="cw-letter">{cell.l}</span>
                </div>
              );
              return (
                <div key={c} className={`cw-cell input-cell ${isSelected?'selected':''} ${isInActiveWord(r,c)?'in-word':''} ${checked[key]?'error':''}`} onClick={()=>selectCell(r,c)}>
                  {num&&<span className="cw-num">{num}</span>}
                  <input ref={el=>inputRefs.current[key]=el} className="cw-input" value={vals[key]||''} onChange={e=>handleInput(e,r,c)} onKeyDown={e=>handleKey(e,r,c)} onFocus={()=>selectCell(r,c)} maxLength={1}/>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="cw-clues">
        <div className="cw-clue-col">
          <div className="cw-clue-head">Across</div>
          {CW_CLUES.across.map(([n,clue])=><div key={n} className="cw-clue-item"><span className="cw-clue-num">{n}.</span> {clue}</div>)}
        </div>
        <div className="cw-clue-col">
          <div className="cw-clue-head">Down</div>
          {CW_CLUES.down.map(([n,clue])=><div key={n} className="cw-clue-item"><span className="cw-clue-num">{n}.</span> {clue}</div>)}
        </div>
      </div>
      <div className="cw-actions">
        <button className="cw-btn" onClick={checkAnswers}>Check</button>
        <button className="cw-btn" onClick={reveal}>Reveal</button>
        <button className="cw-btn" onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
