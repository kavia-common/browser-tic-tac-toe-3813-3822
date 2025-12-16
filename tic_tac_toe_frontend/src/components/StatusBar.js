import React from "react";

/**
 * Renders game status, restart button, mode selector, and optionally move history.
 * @param {object} props
 * @param {string} props.statusText - Current status message.
 * @param {function} props.onRestart - Restart game.
 * @param {string} props.mode - Current mode.
 * @param {function} props.onModeChange - Handler for mode change.
 * @param {Array} props.history - Array of {squares, move, turn, winner} objects.
 * @param {function} props.onJumpTo - Handler to jump to a move.
 * @param {number} props.currentStep - The current history step.
 */
function StatusBar({
  statusText,
  onRestart,
  mode,
  onModeChange,
  history,
  onJumpTo,
  currentStep,
}) {
  return (
    <div className="ttt-controls">
      <div className="ttt-status" aria-live="polite">{statusText}</div>
      <div className="ttt-action-row">
        <button className="ttt-btn" onClick={onRestart}>Restart</button>
        <label className="ttt-label">
          Mode:&nbsp;
          <select
            value={mode}
            onChange={(e) => onModeChange(e.target.value)}
            className="ttt-select"
            aria-label="Game mode"
            disabled
          >
            <option value="pvp">Player vs Player</option>
            <option value="pve" disabled>
              Player vs Computer
            </option>
          </select>
        </label>
      </div>
      {history && history.length > 1 && (
        <details className="ttt-history-details">
          <summary className="ttt-history-summary">Move History</summary>
          <ol className="ttt-history-list">
            {history.map((h, idx) => (
              <li key={idx}>
                <button
                  className={
                    "ttt-btn ttt-history-btn" +
                    (idx === currentStep ? " ttt-btn-active" : "")
                  }
                  onClick={() => onJumpTo(idx)}
                  disabled={idx === currentStep}
                >
                  {idx === 0
                    ? "Go to game start"
                    : `Go to move #${idx} (${h.move})`}
                </button>
              </li>
            ))}
          </ol>
        </details>
      )}
      <div className="ttt-hint">
        <span style={{ fontSize: "0.9em", color: "var(--ttt-muted)" }}>
          Tip: Use Tab/Arrow keys for board navigation.
        </span>
      </div>
    </div>
  );
}

export default StatusBar;
