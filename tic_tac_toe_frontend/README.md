# Tic Tac Toe React Frontend

A modern, browser-based Tic Tac Toe game implemented with React and styled in the Ocean Professional theme.

---

## 🎮 Features

- **Modern & Responsive UI**: Clean, mobile-friendly design with smooth transitions and subtle gradients.
- **Ocean Professional Theme**: Blue and amber accents, subtle gradients, minimal design.
- **3x3 Grid Board**: Centered, accessible board with keyboard navigation (Tab/Arrows), ARIA roles.
- **Game Logic**: Tracks X/O turns, win and draw detection, highlights the winning line.
- **Controls**: 
  - Restart button (game reset)
  - Mode selector (Player vs Player enabled, Player vs Computer coming soon)
  - Move history with time-travel (navigate previous board states)
- **Accessibility**: ARIA support, keyboard-friendly, focus visible on cells and controls.
- **No Backend Required**: Fully standalone, operates entirely in the browser.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or newer recommended)
- [npm](https://www.npmjs.com/)

### Development

1. **Install dependencies:**
    ```bash
    npm install
    ```
2. **Start the Dev Server:**
    ```bash
    npm start
    ```
    This will open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**
    ```bash
    npm run build
    ```

4. **(Optional) Run tests:**
    ```bash
    npm test
    ```

---

## 🖌️ Customization & Theme

- Main theme variables (colors, spacing) are in [`src/App.css`](src/App.css)
- To adjust the Ocean Professional style, update the CSS variables at the top of `App.css`.

---

## 💻 Features Overview

- **Board**: Click or use keyboard to mark cells. Win line is highlighted.
- **Move History**: Review or return to prior moves.
- **Controls**: Restart game, mode switching (mode stub for AI).
- **Accessibility**: ARIA grid roles, strong color contrast, keyboard navigation throughout.

---

## 📝 Structure

- `src/components/Board.js` – The 3x3 game board
- `src/components/Square.js` – Individual cell
- `src/components/StatusBar.js` – Controls and status display
- `src/App.js` – Assembles UI, manages overall state and logic
- `src/App.css` – All theme/styling
- `src/index.js` – App entrypoint

---

## ℹ️ Environment Variables

Reads from `.env` for standard React environment variables (e.g., `REACT_APP_NODE_ENV`). No backend/API URLs required for operation.

---

## 🎨 Credits

Theme: **Ocean Professional** (primary `#2563EB`, secondary `#F59E0B`, error `#EF4444`, background `#f9fafb`, surface `#ffffff`, text `#111827`)<br>
Based on minimal React template by KAVIA.
