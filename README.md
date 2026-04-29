# 🎓 CGPA Runner

A retro pixel-art browser game for CSE students. Survive 4 years of university by jumping over academic obstacles.

---

## 📁 Project Structure

```text
Game/
├── index.html          ← Main HTML (entry point)
├── style.css           ← All styles (retro dark theme)
├── Js/
│   ├── sounds.js       ← Web Audio API sound effects
│   ├── sprites.js      ← Canvas pixel sprite drawing
│   ├── game.js         ← Core game engine & logic
│   └── main.js         ← UI controller & screen manager
└── README.md
```

> ✅ No frameworks, no npm build tools — pure HTML/CSS/JS.

---

## 🖥️ Running in VS Code

### Step 1 — Install VS Code
Download from: https://code.visualstudio.com/

### Step 2 — Open the project folder
1. Open VS Code
2. Go to **File → Open Folder**
3. Select the `Game` folder

### Step 3 — Install Live Server extension (optional)
1. Press `Ctrl+Shift+X` (Extensions panel)
2. Search: **Live Server** (by Ritwick Dey)
3. Click **Install**

### Step 4 — Run the game
1. Right-click on `index.html` in Explorer
2. Click **Open with Live Server**
3. Browser opens at a local URL (for example `http://127.0.0.1:5500`)
4. 🎮 Play

### Alternative terminal run
```bash
npx --yes http-server . -p 5501
```
Then open `http://127.0.0.1:5501`

---

## 🎮 Controls

| Action | Control |
|--------|---------|
| Jump | `Space` or `↑` arrow |
| Double Jump | Fill boost bar → jump again in air |
| Mobile | Tap the screen |
| Difficulty Mode | Select `Easy / Medium / Hard` in menu |
| Esc Mode | Select `Menu / Pause` in menu |
| Esc Key (Menu mode) | Returns to main menu |
| Esc Key (Pause mode) | Pause/resume game |

---

## 🏫 Obstacles & CGPA Deductions

| Obstacle | CGPA Lost | Appears In |
|----------|-----------|------------|
| Quiz | −0.05 | Year 1+ |
| Assignment | −0.08 | Year 1+ |
| Class Test | −0.10 | Year 1+ |
| Lab Test | −0.12 | Year 2+ |
| Viva | −0.15 | Year 2+ |
| Mid Term | −0.20 | Year 3+ |
| Final Exam | −0.30 | Year 4 only |
| ☕ Coffee | +Boost | Any year |

**Lives Rule**: 3 lives total. Each obstacle hit reduces 1 life. After 3 life losses, game over.

---

## 🚀 Deployment Options

### Option A — GitHub Pages (Free, Recommended)

1. Create a free account at https://github.com
2. Create a new repository (e.g. `cgpa-runner`)
3. Upload all files from this folder
4. Go to **Settings → Pages**
5. Source: **Deploy from branch → main → / (root)**
6. Click **Save**
7. Live URL example: `https://yourusername.github.io/cgpa-runner`

### Option B — Netlify Drop (Fastest)

1. Go to https://netlify.com
2. Drag this project folder onto the page
3. Get a live URL instantly

### Option C — Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` inside project folder
3. Follow prompts

---

## 🎯 CG & IP Concepts Used (For Your Report)

| Concept | Where It's Used |
|---------|------------------|
| 2D Transformations | Player movement, sprite translation |
| Animation Loop | `requestAnimationFrame` game loop |
| Collision Detection | AABB + swept collision check |
| Procedural Sprite Generation | Sprites drawn with Canvas 2D API |
| Particle Systems | Hit effects, coffee pickup effects |
| Parallax Scrolling | Background elements at different speeds |
| Procedural Sound Generation | Web Audio API oscillator synthesis |
| Color Manipulation | Dynamic CGPA color (green→amber→red) |
| Sprite Animation | Frame-based leg/arm movement |
| Responsive UI | Fits desktop and mobile screens |
| Difficulty Balancing | Easy/Medium/Hard spawn tuning |

---

## 💡 Extending the Game

- Add image sprites: replace `Sprites.drawPlayer()` with `ctx.drawImage()`
- Add more levels: modify `YEAR_SPEEDS` and `YEAR_SPAWN` in `Js/game.js`
- Add new obstacles: extend `OBSTACLES` in `Js/game.js`
- Add background music loop in `Js/sounds.js`
- Add save/load profile per player

---

Made with ❤️ for CSE Computer Graphics & Image Processing course.
