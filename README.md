# 🎓 CGPA Runner

A retro pixel-art browser game about surviving 4 years of university by jumping over academic obstacles.

**Play Live:** https://mahi-nur333.github.io/CGPA-Runner-Game/



## ✨ Highlights

- Pure HTML/CSS/JS (no frameworks or build tools)
- Canvas-based pixel sprites and animation loop
- Web Audio API sound effects
- Difficulty modes, boost meter, lives, and year progression
- Responsive UI for desktop and mobile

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

## 🧪 Local Run

### Option A — Open with VS Code Live Server
1. Open the project folder in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option B — Use a simple static server
```bash
npx --yes http-server . -p 5501
```
Then open `http://127.0.0.1:5501`

---

## 🚀 Deploy for Free

### GitHub Pages (recommended)
1. Go to **Settings → Pages** in this repository
2. **Source**: Deploy from a branch
3. **Branch**: `main` and **Folder**: `/ (root)`
4. Click **Save**

### Netlify Drop
1. Open https://app.netlify.com/drop
2. Drag and drop the project folder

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

- Replace procedural sprites with image sprites
- Add new obstacles or year tiers in `Js/game.js`
- Add background music loop in `Js/sounds.js`
- Add local save/load for high score


