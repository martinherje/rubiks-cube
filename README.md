# Rubik's Cube

A vibe-coded interactive 3D Rubik's cube simulator.

**[Live demo →](https://martinherje.github.io/rubiks-cube/)**

## Features

- Faithful 3×3 cube rendered in 3D.
- All 18 face turns (six faces × three modifiers: `R`, `R'`, `R²`).
- Click-and-drag the canvas to orbit; pinch / scroll to zoom.
- Keyboard shortcuts: `U D F B L R` for clockwise turns, hold `Shift` for prime, press `2` and a side for a double-turn.
- **Scramble** — random sequence of 25 moves with no consecutive same-face turns.
- **Solve** — currently plays back the inverse of the recorded scramble (works as long as no manual moves were made between scramble and solve). Real two-phase solver from any state is on the roadmap.
- Live move history and scramble notation displayed in standard Singmaster notation.

## Stack

- Vite + React + TypeScript
- Three.js (via react-three-fiber) for the 3D scene

## License

MIT — see [LICENSE](LICENSE).
