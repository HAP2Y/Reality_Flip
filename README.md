# Happy Patel — Portfolio (Reality Flip)

A "Reality-Bending" developer portfolio that flips between two worlds:
- **The Happy Herald** — a vintage broadsheet newspaper
- **The Dev-Vault** — a CRT terminal with live commands

---

## Project Structure

```
happy-patel-portfolio/
│
├── index.html                  # HTML entry point (fonts loaded here)
├── vite.config.js              # Vite build config
├── package.json
│
├── public/
│   └── PP.jpg                  # Portrait photo (served as a static asset)
│
└── src/
    ├── main.jsx                # React entry — mounts App, imports all CSS
    ├── App.jsx                 # Root: 3D flip logic + tweaks state
    │
    ├── data/
    │   └── profile.js          # ★ EDIT THIS to update your CV everywhere
    │
    ├── components/
    │   ├── NewspaperMode.jsx   # The Happy Herald (newspaper view)
    │   ├── TerminalMode.jsx    # The Dev-Vault (terminal view + all commands)
    │   └── TweaksPanel.jsx     # Floating tweaks UI (color/speed/scanlines)
    │
    ├── games/
    │   ├── CrosswordPuzzle.jsx # Interactive tech crossword
    │   └── SudokuPuzzle.jsx    # Interactive sudoku puzzle
    │
    └── styles/
        ├── reset.css           # Global reset + 3D flip mechanics
        ├── newspaper.css       # All newspaper / broadsheet styles
        ├── terminal.css        # CRT terminal styles (scanlines, flicker)
        ├── games.css           # Crossword + Sudoku styles
        └── tweaks.css          # Tweaks panel styles
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node)

### Install & run locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (hot-reload)
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to any static host (Vercel, Netlify, GitHub Pages, S3).

---

## How to update your CV

**All portfolio data lives in one file:**

```
src/data/profile.js
```

Edit the exported `PROFILE` object — name, experience entries, projects, skills, education, contact links. Both the newspaper and terminal modes read from this single source of truth, so one edit updates everything.

---

## Customising the look

Open **`src/App.jsx`** and edit `TWEAK_DEFAULTS` at the top:

```js
const TWEAK_DEFAULTS = {
  terminalColor: 'green',   // 'green' | 'amber' | 'cyan'
  paperTone:     'sepia',   // 'sepia' | 'ivory' | 'dusk'
  flipSpeed:      900,      // ms — 3D flip animation duration
  showScanlines:  true,     // CRT scanline overlay
};
```

---

## Terminal Commands

| Command | Description |
|---|---|
| `help` | List all commands |
| `about` | Who is Happy Patel |
| `work` | Full experience timeline |
| `skills` | Tech skill matrix |
| `projects` | Side projects & builds |
| `education` | Academic background |
| `contact` | Contact endpoints |
| `clear` | Clear the screen |
| `sudo` | Try your luck |
| `matrix` | Enter the Matrix |
| `relocate` | ASCII map: Mississauga → Vadodara |
| `guess-code` | Mini-game: guess the PostgreSQL trick |
| `ask-ai [query]` | Consult Happy-GPT |

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 |
| Build Tool | Vite 5 |
| Fonts | Playfair Display, Crimson Text, VT323, Space Mono |
| Styling | Plain CSS with CSS custom properties |
| State | React `useState` + `localStorage` persistence |
| Deployment | Any static host |
