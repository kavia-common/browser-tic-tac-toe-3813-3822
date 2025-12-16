import React from "react";
import Square from "./Square";

/**
 * Renders a 3x3 Tic Tac Toe Board.
 * @param {object} props
 * @param {Array} props.squares - Array of 'X' | 'O' | null for each cell.
 * @param {function} props.onClick - Handler for square click (index) => void.
 * @param {Array} props.winningLine - Indices of the winning line.
 * @param {boolean} props.disabled - Whether moves are disabled.
 */
function Board({ squares, onClick, winningLine, disabled, currentFocus, setCurrentFocus }) {
  // Keyboard navigation handler
  const handleKeyDown = (e, idx) => {
    const row = Math.floor(idx / 3);
    const col = idx % 3;
    let next = idx;
    if (e.key === "ArrowRight") next = row * 3 + ((col + 1) % 3);
    else if (e.key === "ArrowLeft") next = row * 3 + ((col + 2) % 3);
    else if (e.key === "ArrowUp") next = ((row + 2) % 3) * 3 + col;
    else if (e.key === "ArrowDown") next = ((row + 1) % 3) * 3 + col;
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick(idx);
      return;
    } else return;
    e.preventDefault();
    setCurrentFocus(next);
  };

  React.useEffect(() => {
    if (currentFocus != null) {
      document.getElementById(`cell-${currentFocus}`)?.focus();
    }
  }, [currentFocus]);

  return (
    <div
      className="ttt-board"
      role="grid"
      aria-label="Tic Tac Toe board"
      tabIndex={0}
    >
      {Array(3)
        .fill(null)
        .map((_, row) => (
          <div className="ttt-row" role="row" key={row}>
            {Array(3)
              .fill(null)
              .map((_, col) => {
                const idx = row * 3 + col;
                return (
                  <Square
                    key={idx}
                    id={`cell-${idx}`}
                    value={squares[idx]}
                    onClick={() => onClick(idx)}
                    isWinning={winningLine?.includes(idx)}
                    disabled={disabled || !!squares[idx]}
                    ariaLabel={`Row ${row + 1}, Column ${col + 1}`}
                    tabIndex={currentFocus === idx ? 0 : -1}
                    onKeyDown={e => handleKeyDown(e, idx)}
                  />
                );
              })}
          </div>
        ))}
    </div>
  );
}

export default Board;
