import React, { useState, useEffect } from "react";
import "./App.css";
import Board from "./components/Board";
import StatusBar from "./components/StatusBar";

// Ocean Professional theme color vars
const THEME_VARS = {
  "--ttt-primary": "#2563EB",
  "--ttt-secondary": "#F59E0B",
  "--ttt-success": "#F59E0B",
  "--ttt-error": "#EF4444",
  "--ttt-bg": "#f9fafb",
  "--ttt-surface": "#ffffff",
  "--ttt-text": "#111827",
  "--ttt-muted": "#6B7280",
  "--ttt-gradient-from": "#3b82f6",
  "--ttt-gradient-to": "#f3f4f6",
};

function calculateWinner(squares) {
  // Returns {winner, line: [i,j,k]}, or null
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let line of lines) {
    const [a, b, c] = line;
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return { winner: squares[a], line };
    }
  }
  return null;
}

// PUBLIC_INTERFACE
function App() {
  // Game state
  const [history, setHistory] = useState([
    { squares: Array(9).fill(null), move: null, turn: "X", winner: null },
  ]);
  const [step, setStep] = useState(0);
  const current = history[step];

  // UI state
  const [theme, setTheme] = useState("light");
  const [mode, setMode] = useState("pvp"); // Only "pvp" for now, "pve" stub
  const [currentFocus, setCurrentFocus] = useState(0); // Keyboard navigation

  // Win/draw detection
  const winnerObj = calculateWinner(current.squares);
  const isDraw =
    !winnerObj &&
    current.squares.every((s) => s !== null);

  // Theme variables effect
  useEffect(() => {
    for (const [k, v] of Object.entries(THEME_VARS)) {
      document.documentElement.style.setProperty(k, v);
    }
    document.body.style.background = "linear-gradient(120deg, #3b82f61A 0%, #f3f4f6FF 100%)";
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // PUBLIC_INTERFACE
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const handleClickSquare = (i) => {
    if (winnerObj || current.squares[i]) return;
    const nextSquares = current.squares.slice();
    nextSquares[i] = current.turn;
    const winResult = calculateWinner(nextSquares);

    const nextHistory = history
      .slice(0, step + 1)
      .concat([
        {
          squares: nextSquares,
          move: `(${1 + Math.floor(i / 3)}, ${1 + (i % 3)})`,
          turn: current.turn === "X" ? "O" : "X",
          winner: winResult ? winResult.winner : null,
        },
      ]);
    setHistory(nextHistory);
    setStep(nextHistory.length - 1);
    setCurrentFocus(i); // For focus after keyboard move
  };

  // PUBLIC_INTERFACE
  const handleRestart = () => {
    setHistory([
      { squares: Array(9).fill(null), move: null, turn: "X", winner: null },
    ]);
    setStep(0);
    setCurrentFocus(0);
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    handleRestart();
  };

  // Trivial time travel/jump-to
  const handleJumpTo = (moveIdx) => {
    setStep(moveIdx);
    setCurrentFocus(0);
  };

  // Status text
  let statusText = "";
  if (winnerObj) {
    statusText = `Winner: ${winnerObj.winner} 🎉`;
  } else if (isDraw) {
    statusText = "Draw! 🤝";
  } else {
    statusText = `Next turn: ${current.turn}`;
  }

  return (
    <div className="App">
      <header className="ttt-header">
        <h1 className="ttt-title">Tic Tac Toe</h1>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </header>
      <main>
        <div className="ttt-board-container">
          <Board
            squares={current.squares}
            onClick={handleClickSquare}
            winningLine={winnerObj?.line}
            disabled={!!winnerObj || isDraw}
            currentFocus={currentFocus}
            setCurrentFocus={setCurrentFocus}
          />
        </div>
        <StatusBar
          statusText={statusText}
          onRestart={handleRestart}
          mode={mode}
          onModeChange={handleModeChange}
          history={history}
          onJumpTo={handleJumpTo}
          currentStep={step}
        />
        <footer className="ttt-footer">
          <span>
            Ocean Professional theme &middot;{' '}
            <a
              href="https://reactjs.org/"
              className="App-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              React
            </a>
            {' '}| Kavia Tic Tac Toe © {new Date().getFullYear()}
          </span>
        </footer>
      </main>
    </div>
  );
}

export default App;
