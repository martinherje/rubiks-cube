# Rubik's Cube

Interactive 3D Rubik's cube simulator. Scramble, twist, and solve in your browser.

**[Live demo →](https://martinherje.github.io/rubiks-cube/)**

## Features

- Faithful 3×3 cube rendered in 3D, with the standard Western colour scheme.
- All 18 face turns (six faces × three modifiers: `R`, `R'`, `R²`).
- Click-and-drag the canvas to orbit; pinch / scroll to zoom.
- Keyboard shortcuts: `U D F B L R` for clockwise turns, hold `Shift` for prime, press `2` then a face for half-turns.
- **Scramble** — random sequence of 25 moves with no consecutive same-face turns.
- **Solve** — currently plays back the inverse of the recorded scramble (works as long as no manual moves were made between scramble and solve). Real two-phase solver from any state is on the roadmap.
- Live move history and scramble notation displayed in standard Singmaster notation.

## Stack

- Vite + React + TypeScript
- Three.js (via react-three-fiber) for the 3D scene

No build-time data, no backend, no API keys. Pure client-side.

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Roadmap

- **Real solver**: integrate [`cubejs`](https://github.com/ldez/cubejs) (Kociemba two-phase) so any scrambled state can be solved, not just the recorded scramble. Solver will need to run in a Web Worker since the table-init takes ~15 s on first call.
- **Drag-to-turn**: click and drag a sticker to perform the corresponding face turn, the way most cube simulators work.
- **Multiple cube sizes**: 2×2, 4×4, 5×5.
- **Timer**: WCA-style scramble + inspection + solve timer, with a small score history.
- **Custom colour schemes**: Japanese / dual-tone / colour-blind-friendly palettes.

## Deploy

GitHub Pages workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Builds and deploys on every push to `main`.

## License

MIT — see [LICENSE](LICENSE).
