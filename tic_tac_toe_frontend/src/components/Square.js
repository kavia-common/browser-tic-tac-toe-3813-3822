import React from "react";

/**
 * Renders a clickable Tic Tac Toe cell.
 * @param {object} props
 * @param {string|null} props.value - 'X', 'O', or null.
 * @param {bool} props.isWinning - Is this a winning cell.
 * @param {function} props.onClick - Click handler.
 * @param {bool} props.disabled - Disabled state.
 * @param {string} props.id - Cell id.
 * @param {string} props.ariaLabel - Aria label for cell position.
 * @param {int} props.tabIndex - Keyboard tabIndex.
 * @param {function} props.onKeyDown - Keyboard handler.
 */
function Square({
  value,
  isWinning,
  onClick,
  disabled,
  id,
  ariaLabel,
  tabIndex,
  onKeyDown
}) {
  const handleClick = () => {
    if (!disabled) onClick();
  };

  return (
    <button
      id={id}
      className={`ttt-square${isWinning ? " ttt-win" : ""}`}
      onClick={handleClick}
      aria-label={ariaLabel + (isWinning ? " - part of winning line" : "")}
      aria-disabled={disabled}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      type="button"
      data-testid={id}
    >
      {value}
    </button>
  );
}

export default Square;
