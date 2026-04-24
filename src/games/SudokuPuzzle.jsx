import React from 'react';

const SDK_PUZZLE = [
  [5,3,0,0,7,0,0,0,0],
  [6,0,0,1,9,5,0,0,0],
  [0,9,8,0,0,0,0,6,0],
  [8,0,0,0,6,0,0,0,3],
  [4,0,0,8,0,3,0,0,1],
  [7,0,0,0,2,0,0,0,6],
  [0,6,0,0,0,0,2,8,0],
  [0,0,0,4,1,9,0,0,5],
  [0,0,0,0,8,0,0,7,9],
];

const SDK_SOLUTION = [
  [5,3,4,6,7,8,9,1,2],
  [6,7,2,1,9,5,3,4,8],
  [1,9,8,3,4,2,5,6,7],
  [8,5,9,7,6,1,4,2,3],
  [4,2,6,8,5,3,7,9,1],
  [7,1,3,9,2,4,8,5,6],
  [9,6,1,5,3,7,2,8,4],
  [2,8,7,4,1,9,6,3,5],
  [3,4,5,2,8,6,1,7,9],
];

export default function SudokuPuzzle() {
  const initGrid = () => SDK_PUZZLE.map(row => [...row]);

  const [grid, setGrid] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('sdk-grid') || 'null') || initGrid(); }
    catch { return initGrid(); }
  });
  const [selected,  setSelected]  = React.useState(null);
  const [errors,    setErrors]    = React.useState({});
  const [solved,    setSolved]    = React.useState(false);
  const containerRef = React.useRef(null);

  const saveGrid = (g) => { setGrid(g); localStorage.setItem('sdk-grid', JSON.stringify(g)); };
  const isGiven  = (r, c) => SDK_PUZZLE[r][c] !== 0;

  const getConflicts = (g) => {
    const errs = {};
    for (let r=0;r<9;r++) for (let c=0;c<9;c++) {
      const v=g[r][c]; if(!v) continue;
      for (let cc=0;cc<9;cc++) if(cc!==c&&g[r][cc]===v){errs[`${r},${c}`]=true;errs[`${r},${cc}`]=true;}
      for (let rr=0;rr<9;rr++) if(rr!==r&&g[rr][c]===v){errs[`${r},${c}`]=true;errs[`${rr},${c}`]=true;}
      const br=Math.floor(r/3)*3, bc=Math.floor(c/3)*3;
      for (let dr=0;dr<3;dr++) for (let dc=0;dc<3;dc++) {
        const nr=br+dr,nc=bc+dc;
        if((nr!==r||nc!==c)&&g[nr][nc]===v){errs[`${r},${c}`]=true;errs[`${nr},${nc}`]=true;}
      }
    }
    return errs;
  };

  const handleKeyDown = (e) => {
    if (!selected) return;
    const [r,c]=selected;
    if (!isGiven(r,c)) {
      if (e.key>='1'&&e.key<='9') {
        const ng=grid.map(row=>[...row]); ng[r][c]=parseInt(e.key);
        setErrors(getConflicts(ng)); saveGrid(ng);
        setSolved(ng.every((row,rr)=>row.every((v,cc)=>v===SDK_SOLUTION[rr][cc])));
        return;
      }
      if (e.key==='Backspace'||e.key==='Delete'||e.key==='0') {
        const ng=grid.map(row=>[...row]); ng[r][c]=0;
        setErrors(getConflicts(ng)); saveGrid(ng); return;
      }
    }
    const moves={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]};
    if (moves[e.key]) {
      e.preventDefault();
      const [dr,dc]=moves[e.key];
      setSelected([Math.max(0,Math.min(8,r+dr)),Math.max(0,Math.min(8,c+dc))]);
    }
  };

  const isHighlighted = (r,c) => {
    if (!selected) return false;
    const [sr,sc]=selected;
    return r===sr||c===sc||(Math.floor(r/3)===Math.floor(sr/3)&&Math.floor(c/3)===Math.floor(sc/3));
  };

  const isSameNumber = (r,c) => {
    if (!selected) return false;
    const [sr,sc]=selected, sv=grid[sr][sc];
    return sv && sv===grid[r][c];
  };

  const enterDigit = (n) => {
    if (!selected) return;
    const [r,c]=selected; if(isGiven(r,c)) return;
    const ng=grid.map(row=>[...row]); ng[r][c]=n;
    setErrors(getConflicts(ng)); saveGrid(ng);
    setSolved(ng.every((row,rr)=>row.every((v,cc)=>v===SDK_SOLUTION[rr][cc])));
  };

  const reveal = () => { saveGrid(SDK_SOLUTION.map(r=>[...r])); setErrors({}); setSolved(true); };
  const reset  = () => { saveGrid(initGrid()); setErrors({}); setSolved(false); setSelected(null); };

  return (
    <div className="sdk-container" ref={containerRef} tabIndex={0} onKeyDown={handleKeyDown} style={{outline:'none'}}>
      {solved && <div className="sdk-solved">✓ Solved! Debug mode: COMPLETE.</div>}
      <div className="sdk-grid">
        {grid.map((row,r)=>(
          <div key={r} className={`sdk-row ${r%3===2&&r<8?'sdk-box-border-b':''}`}>
            {row.map((val,c)=>(
              <div key={c}
                className={['sdk-cell', isGiven(r,c)?'sdk-given':'sdk-input',
                  selected?.[0]===r&&selected?.[1]===c?'sdk-selected':'',
                  isHighlighted(r,c)&&!(selected?.[0]===r&&selected?.[1]===c)?'sdk-highlight':'',
                  isSameNumber(r,c)&&!(selected?.[0]===r&&selected?.[1]===c)?'sdk-same-num':'',
                  errors[`${r},${c}`]?'sdk-error':'',
                  c%3===2&&c<8?'sdk-box-border-r':'',
                ].filter(Boolean).join(' ')}
                onClick={()=>setSelected([r,c])}
              >
                {val!==0?val:''}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="sdk-numpad">
        {[1,2,3,4,5,6,7,8,9].map(n=><button key={n} className="sdk-num-btn" onClick={()=>enterDigit(n)}>{n}</button>)}
        <button className="sdk-num-btn sdk-erase" onClick={()=>enterDigit(0)}>✕</button>
      </div>
      <div className="sdk-actions">
        <button className="sdk-btn" onClick={reveal}>Reveal</button>
        <button className="sdk-btn" onClick={reset}>Reset</button>
      </div>
      <div className="sdk-hint">Click a cell, then type 1–9 or use the numpad above</div>
    </div>
  );
}
