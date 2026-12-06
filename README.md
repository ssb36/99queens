# 99 Queens

A mobile-first queens logic puzzle built with **React** and **Vite**. Place one queen in every row, column and colour region, and no two queens may touch, not even diagonally.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Features

- **Levels:** Easy (5×5–6×6), Medium (7×7–8×8), Hard (9×9–10×10), Expert (11×11) and Twists (rocks and fixed queens). Each tier has 33 levels, unlocked one at a time, and every puzzle has exactly one solution.
- **Stars:** one each for staying within the mistake limit, using no hints and beating the par time.
- **Modes:** a Daily puzzle with a streak calendar, a Weekly 12×12 boss, Zen (endless, no timer) and Timed (31 boards, 30 seconds counting down to 9).
- **Smart hints** that explain the reasoning step by step.
- **Extras:** 13 themes plus Auto, living backgrounds, queen skins (including an animated Chubby Teddy), a royal crown finale, a lucky spin, generated background music, sounds and vibration, colour-blind patterns, an interactive tutorial, a full-screen board and resume for unfinished levels.

## Project structure

```
src/
  main.jsx               App entry point
  App.jsx                Screen routing and app state
  styles.css             All styles and animations
  data/levels.json       The 165 built-in levels
  components/
    Home.jsx             Home screen
    Levels.jsx           Level picker for a tier
    Game.jsx             The puzzle board and play logic
    Timed.jsx            Timed challenge
    Hub.jsx              Daily and boss screens
    ZenPick.jsx          Zen size picker
    Spin.jsx             Lucky spin wheel
    ThemeSheet.jsx       Settings: themes, skins, effects
    Tutorial.jsx         First-time tutorial
    Ambient.jsx          Living backgrounds
    Queen.jsx            Queen skins and the Chubby Teddy
    RoyalCrown.jsx       Final-queen crown finale
    icons.jsx            Shared icons
  lib/
    utils.js             Levels, scoring, storage and dates
    logic.js             Board analysis and smart hints
    generator.js         Puzzle generator (runs in a Web Worker)
    audio.js             Sound effects, vibration and music
    themes.js            Theme definitions
tools/
  gen.cjs, gen2.cjs, gentw.cjs   Level generators
```

## Regenerating levels

```bash
npm run levels
```

This rewrites `src/data/levels.json`. Each generated puzzle is checked by a solver to make sure it has exactly one answer.

## Saving

Progress, settings and themes are stored in the browser's local storage, so they stay on the device they were played on.
