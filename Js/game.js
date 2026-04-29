// ── CGPA RUNNER — GAME ENGINE ──

const Game = (() => {

  // ── CONFIG ──
  const YEAR_NAMES  = ['Freshman', 'Sophomore', 'Junior', 'Senior'];
  const YEAR_SPEEDS = [4.2, 5.2, 6.2, 7.5];
  const YEAR_SPAWN  = [0.006, 0.0082, 0.0105, 0.0135];
  const DIST_PER_YEAR = 5000;
  const MAX_LIVES = 5;

  const DIFFICULTIES = {
    easy: {
      spawnMul: 0.75,
      spawnRampDiv: 420000,
      minGap: 360,
      coffeeChance: 0.003,
      coffeeMinGap: 260,
    },
    medium: {
      spawnMul: 1,
      spawnRampDiv: 340000,
      minGap: 260,
      coffeeChance: 0.0025,
      coffeeMinGap: 220,
    },
    hard: {
      spawnMul: 1.22,
      spawnRampDiv: 260000,
      minGap: 190,
      coffeeChance: 0.0022,
      coffeeMinGap: 180,
    },
  };

  const OBSTACLES = [
    { name: 'Quiz',       pts: 0.05, w: 28, h: 32, minYear: 0 },
    { name: 'Class Test', pts: 0.10, w: 34, h: 40, minYear: 0 },
    { name: 'Assignment', pts: 0.08, w: 38, h: 32, minYear: 0 },
    { name: 'Lab Test',   pts: 0.12, w: 36, h: 44, minYear: 1 },
    { name: 'Viva',       pts: 0.15, w: 30, h: 50, minYear: 1 },
    { name: 'Mid Term',   pts: 0.20, w: 44, h: 54, minYear: 2 },
    { name: 'Final Exam', pts: 0.30, w: 52, h: 62, minYear: 3 },
  ];

  // ── STATE ──
  let canvas, ctx, W, H, GY;
  let state = 'idle';
  let year, sem, cgpa, lives, dist, frameCount, speed;
  let player, obstacles, particles, clouds, buildings, popups, teacherX;
  let hitCooldown, boostCharge, boostActive, animId;
  let hiScore = 0;
  let onModal = null; // callback for modal events
  let onEscToMenu = null;
  let difficulty = 'medium';

  // ── INIT ──
  function init(canvasEl, modalCallback, escToMenuCallback) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    onModal = modalCallback;
    onEscToMenu = escToMenuCallback;
    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('keydown', onKey);
    canvas.addEventListener('click', onTap);
    canvas.addEventListener('touchstart', e => { e.preventDefault(); onTap(); }, { passive: false });
    const saved = localStorage.getItem('cgpaRunnerHi');
    if (saved) hiScore = parseFloat(saved);
    return hiScore;
  }

  function resize() {
    const gameScreen = document.getElementById('gameScreen');
    const hud = document.getElementById('hud');
    const boostHud = document.getElementById('boostHud');
    W = (gameScreen && gameScreen.clientWidth) || canvas.parentElement.clientWidth || window.innerWidth;
    const totalHudH = (hud ? hud.offsetHeight : 46) + (boostHud ? boostHud.offsetHeight : 22);
    H = Math.max(220, window.innerHeight - totalHudH);
    canvas.width  = W;
    canvas.height = H;
    GY = H - Math.min(80, H * 0.18);

    if (player) {
      player.y = Math.min(player.y, GY - player.h);
    }
  }

  // ── INPUT ──
  function onKey(e) {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      handleJump();
    }
    if (e.code === 'Escape') {
      e.preventDefault();
      exitToMenu();
    }
  }
  function onTap() { handleJump(); }

  function handleJump() {
    if (state !== 'playing') return;
    if (player.onGround) {
      player.vy = -14;
      player.onGround = false;
      SFX.jump();
    } else if (boostCharge >= 100 && !boostActive) {
      boostActive = true;
      boostCharge = 0;
      player.vy = -12;
      SFX.boost();
    }
  }

  function handlePause() {
    if (state === 'playing') { state = 'paused'; cancelAnimationFrame(animId); }
    else if (state === 'paused') { state = 'playing'; loop(); }
  }

  function exitToMenu() {
    if (state === 'idle' || state === 'over' || state === 'won' || state === 'yearDone') return;
    cancelAnimationFrame(animId);
    state = 'idle';
    if (onEscToMenu) onEscToMenu();
  }

  // ── YEAR SETUP ──
  function startYear() {
    obstacles = [];
    particles = [];
    popups    = [];
    dist = 0;
    frameCount = 0;
    sem  = 1;
    hitCooldown  = 0;
    boostCharge  = 0;
    boostActive  = false;
    speed = YEAR_SPEEDS[year];
    teacherX = W - 110;

    player = {
      x: 80, y: 0,
      vy: 0, onGround: true,
      w: 32, h: 50
    };
    player.y = GY - player.h;

    // Clouds
    clouds = Array.from({ length: 5 }, (_, i) => ({
      x: i * (W / 4), y: 20 + Math.random() * 50,
      r: 22 + Math.random() * 22,
      speed: 0.4 + Math.random() * 0.6,
      alpha: 0.12 + Math.random() * 0.15
    }));

    // Background buildings
    buildings = Array.from({ length: 8 }, (_, i) => ({
      x: i * 130, w: 80 + Math.random() * 60, h: 60 + Math.random() * 100,
      color: `hsl(240,${20 + Math.random() * 15}%,${12 + Math.random() * 10}%)`,
      speed: 0.8 + Math.random() * 0.6
    }));
  }

  // ── FULL GAME RESET ──
  function newGame() {
    year  = 0;
    cgpa  = 4.0;
    lives = MAX_LIVES;
    dist  = 0;
    state = 'playing';
    startYear();
    loop();
  }

  function continueNextYear() {
    year++;
    state = 'playing';
    startYear();
    loop();
  }

  // ── MAIN LOOP ──
  function loop() {
    animId = requestAnimationFrame(loop);
    if (state !== 'playing') return;
    update();
    render();
  }

  // ── UPDATE ──
  function update() {
    frameCount++;
    dist += speed * 0.5;

    // Semester switch
    if (dist > DIST_PER_YEAR * 0.5) sem = 2;

    // Ramp up speed
    speed = YEAR_SPEEDS[year] + dist / 4500;

    // Keep faculty visible on screen with a subtle patrol motion
    teacherX = W - 110 + Math.sin(frameCount * 0.03) * (10 + year * 4);

    // Gravity
    player.vy += 0.65;
    player.y  += player.vy;
    if (player.y >= GY - player.h) {
      const wasAir = !player.onGround;
      player.y = GY - player.h;
      player.vy = 0;
      player.onGround = true;
      boostActive = false;
      if (wasAir) SFX.land();
    }

    // Boost charge (only on ground)
    if (player.onGround && boostCharge < 100) boostCharge = Math.min(100, boostCharge + 0.35);

    // Clouds & buildings scroll
    clouds.forEach(c => { c.x -= c.speed; if (c.x < -100) c.x = W + 80; });
    buildings.forEach(b => { b.x -= b.speed; if (b.x + b.w < 0) b.x = W + 20; });

    // Spawn obstacles
    const diff = DIFFICULTIES[difficulty];
    if (Math.random() < YEAR_SPAWN[year] * diff.spawnMul + dist / diff.spawnRampDiv) spawnObstacle();
    if (Math.random() < diff.coffeeChance) spawnCoffee();

    // Move obstacles
    obstacles.forEach(o => {
      o.prevX = o.x;
      o.x -= speed;
    });
    obstacles = obstacles.filter(o => o.x > -120);

    // Particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      p.vy += 0.25; p.alpha -= 0.035;
      p.size *= 0.97;
    });
    particles = particles.filter(p => p.alpha > 0);

    // Popups
    popups.forEach(p => { p.y -= 1.5; p.alpha -= 0.025; });
    popups = popups.filter(p => p.alpha > 0);

    // Collision detection
    if (hitCooldown > 0) hitCooldown--;

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const o = obstacles[i];
      const px = player.x, py = player.y;
      const margin = 6;
      const pLeft = px + margin;
      const pRight = px + player.w - margin;
      const pTop = py + margin;
      const pBottom = py + player.h - margin;
      const oLeft = o.x + margin;
      const oRight = o.x + o.w - margin;
      const oPrevRight = ((o.prevX ?? o.x) + o.w) - margin;
      const overlapsNow = pRight > oLeft && pLeft < oRight;
      const sweptAcross = oPrevRight >= pLeft && oLeft <= pRight;
      const overlapsY = pBottom > o.y + margin && pTop < o.y + o.h - margin;

      if ((overlapsNow || sweptAcross) && overlapsY) {
        if (o.isCoffee) {
          boostCharge = 100;
          addParticles(o.x + o.w / 2, o.y, '#1D9E75', 14);
          popups.push({ x: o.x + o.w / 2, y: o.y, text: 'BOOST!', color: '#1D9E75', alpha: 1 });
          obstacles.splice(i, 1);
          SFX.coffee();
        } else {
          addParticles(o.x + o.w / 2, o.y + o.h / 2, '#E24B4A', 18);
          popups.push({
            x: o.x + o.w / 2, y: o.y - 10,
            text: `-${o.pts.toFixed(2)}`, color: '#e24b4a', alpha: 1
          });
          obstacles.splice(i, 1);
          cgpa = Math.round(Math.max(0, cgpa - o.pts) * 100) / 100;
          lives--;
          hitCooldown = 24;
          SFX.hit();

          if (lives <= 0) {
            updateHUD();
            endGame();
            return;
          }

          updateHUD();
          break;
        }
      }
    }

    // Year complete?
    if (dist >= DIST_PER_YEAR) {
      if (year >= 3) {
        winGame();
      } else {
        yearComplete();
      }
    }
  }

  // ── SPAWN ──
  function spawnObstacle() {
    const diff = DIFFICULTIES[difficulty];
    const last = obstacles[obstacles.length - 1];
    if (last && last.x > W - diff.minGap) return;

    const pool = OBSTACLES.filter(o => o.minYear <= year);
    const t = pool[Math.floor(Math.random() * pool.length)];
    obstacles.push({
      x: W + 30, y: GY - t.h,
      w: t.w, h: t.h,
      name: t.name, pts: t.pts,
      prevX: W + 30,
      isCoffee: false
    });
  }

  function spawnCoffee() {
    const diff = DIFFICULTIES[difficulty];
    const last = obstacles[obstacles.length - 1];
    if (last && last.x > W - diff.coffeeMinGap) return;

    obstacles.push({
      x: W + 30, y: GY - 72,
      w: 24, h: 28,
      prevX: W + 30,
      name: 'Coffee', isCoffee: true
    });
  }

  function addParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: -Math.random() * 7,
        alpha: 1, color,
        size: 4 + Math.random() * 4
      });
    }
  }

  // ── RENDER ──
  function render() {
    ctx.clearRect(0, 0, W, H);

    // Sky gradient (fake — two solid rects)
    ctx.fillStyle = '#0d0d1a';
    ctx.fillRect(0, 0, W, GY);

    // Stars in background
    ctx.fillStyle = 'rgba(200,200,220,0.4)';
    for (let i = 0; i < 40; i++) {
      const sx = ((i * 173 + frameCount * 0.05) % W);
      const sy = (i * 47) % (GY * 0.7);
      const sz = (Math.sin(frameCount * 0.02 + i) + 1) * 1.5;
      ctx.fillRect(sx, sy, sz, sz);
    }

    // Buildings
    buildings.forEach(b => {
      Sprites.drawBuilding(ctx, b.x, GY - b.h, b.w, b.h, b.color);
    });

    // Clouds
    clouds.forEach(c => Sprites.drawCloud(ctx, c.x, c.y, c.r, c.alpha));

    // Ground
    ctx.fillStyle = '#1a1a35';
    ctx.fillRect(0, GY, W, H - GY);
    ctx.fillStyle = '#2e2e6a';
    ctx.fillRect(0, GY, W, 6);

    // Track dashes
    ctx.fillStyle = '#534ab7';
    for (let i = (frameCount * speed * 0.5) % 80; i < W; i += 80) {
      ctx.fillRect(i, GY + 2, 40, 3);
    }

    // Faculty avatar (visible all years)
    if (teacherX < W + 50) {
      Sprites.drawTeacher(ctx, teacherX, GY - 52, frameCount);
    }

    // Obstacles
    obstacles.forEach(o => {
      if (o.isCoffee) {
        Sprites.drawCoffee(ctx, o, frameCount);
      } else {
        Sprites.drawObstacle(ctx, o);
        Sprites.drawObstacleName(ctx, o);
      }
    });

    // Particles
    particles.forEach(p => Sprites.drawParticle(ctx, p));

    // Player
    const flicker = hitCooldown > 0 && Math.floor(frameCount / 5) % 2 === 0;
    Sprites.drawPlayer(ctx, player.x, player.y, frameCount * 0.22, flicker);

    // Score popups
    popups.forEach(p => Sprites.drawScorePopup(ctx, p));

    // Boost bar sync
    document.getElementById('boostBar').style.width  = boostCharge + '%';
    document.getElementById('boostPct').textContent  = Math.round(boostCharge) + '%';

    // Dist HUD
    document.getElementById('hudDist').textContent = Math.round(dist) + 'm';
  }

  // ── HUD ──
  function updateHUD() {
    document.getElementById('hudCgpa').textContent  = cgpa.toFixed(2);
    document.getElementById('hudYear').textContent  = year + 1;
    document.getElementById('hudSem').textContent   = sem;
    document.getElementById('hudLives').textContent = '❤️'.repeat(Math.max(0, lives));
    document.getElementById('hudCgpa').style.color  =
      cgpa >= 3.5 ? '#1D9E75' : cgpa >= 2.5 ? '#EF9F27' : '#E24B4A';
  }

  // ── GAME EVENTS ──
  function yearComplete() {
    cancelAnimationFrame(animId);
    state = 'yearDone';
    SFX.levelUp();
    if (cgpa > hiScore) { hiScore = cgpa; localStorage.setItem('cgpaRunnerHi', hiScore.toFixed(2)); }
    onModal('yearComplete', {
      year, cgpa, lives,
      nextYear: year + 1,
      yearName: YEAR_NAMES[year + 1]
    });
  }

  function endGame() {
    cancelAnimationFrame(animId);
    state = 'over';
    SFX.gameOver();
    if (cgpa > hiScore) { hiScore = cgpa; localStorage.setItem('cgpaRunnerHi', hiScore.toFixed(2)); }
    onModal('gameOver', { cgpa, year, lives });
  }

  function winGame() {
    cancelAnimationFrame(animId);
    state = 'won';
    SFX.win();
    if (cgpa > hiScore) { hiScore = cgpa; localStorage.setItem('cgpaRunnerHi', hiScore.toFixed(2)); }
    onModal('win', { cgpa });
  }

  function showBanner(text, duration = 1800) {
    const el = document.getElementById('msgBanner');
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), duration);
  }

  function getGradeTitle(c) {
    if (c >= 3.7) return 'Very Brave 🏆';
    if (c >= 3.5) return ' Brave 🥇';
    if (c >= 3.0) return 'Congratulations 🎓';
    return 'Graduate 📜';
  }

  function setDifficulty(mode) {
    if (!DIFFICULTIES[mode]) return false;
    difficulty = mode;
    return true;
  }

  function getDifficulty() {
    return difficulty;
  }

  return {
    init, newGame, continueNextYear, updateHUD,
    getGradeTitle,
    setDifficulty,
    getDifficulty,
    exitToMenu,
    getHiScore: () => hiScore,
    getCgpa: () => cgpa,
    getState: () => state,
    drawMenuScene: (c, f) => Sprites.drawMenuScene(c, f),
  };
})();
