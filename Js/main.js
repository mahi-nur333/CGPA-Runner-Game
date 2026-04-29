// ── CGPA RUNNER — MAIN UI CONTROLLER ──

(() => {
  const $ = id => document.getElementById(id);

  const screens = {
    menu:   $('menuScreen'),
    how:    $('howScreen'),
    game:   $('gameScreen'),
  };

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    if (screens[name]) screens[name].classList.add('active');
  }

  // ── STARS BACKGROUND ──
  const starsEl = $('stars');
  for (let i = 0; i < 80; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.cssText = `
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      width:${1+Math.random()*2}px;
      height:${1+Math.random()*2}px;
      animation-delay:${Math.random()*3}s;
      animation-duration:${1.5+Math.random()*2}s;
    `;
    starsEl.appendChild(s);
  }

  // ── MENU ANIMATION ──
  const menuCanvas = $('menuCanvas');
  let menuFrame = 0;
  let menuAnimId;
  let menuAnimating = false;

  function animateMenu() {
    if (!menuAnimating) return;
    menuFrame++;
    Game.drawMenuScene(menuCanvas, menuFrame);
    menuAnimId = requestAnimationFrame(animateMenu);
  }

  function startMenuAnimation() {
    if (menuAnimating) return;
    menuAnimating = true;
    animateMenu();
  }

  function stopMenuAnimation() {
    menuAnimating = false;
    if (menuAnimId) cancelAnimationFrame(menuAnimId);
  }

  // ── GAME INIT ──
  const gameCanvas = $('gameCanvas');
  const hiScore = Game.init(gameCanvas, onModalEvent, onEscToMenu);
  $('menuHiScore').textContent = hiScore.toFixed(2);

  const modeButtons = {
    easy: $('btnModeEasy'),
    medium: $('btnModeMedium'),
    hard: $('btnModeHard'),
  };


  function setModeUI(mode) {
    Object.entries(modeButtons).forEach(([key, btn]) => {
      btn.classList.toggle('active', key === mode);
    });
  }

  function pickMode(mode) {
    if (Game.setDifficulty(mode)) {
      SFX.menu();
      setModeUI(mode);
    }
  }

  modeButtons.easy.addEventListener('click', () => pickMode('easy'));
  modeButtons.medium.addEventListener('click', () => pickMode('medium'));
  modeButtons.hard.addEventListener('click', () => pickMode('hard'));
  setModeUI(Game.getDifficulty());

  // ── SCREEN NAVIGATION ──
  $('btnPlay').addEventListener('click', () => {
    SFX.menu();
    stopMenuAnimation();
    showScreen('game');
    Game.newGame();
    Game.updateHUD();
  });

  $('btnHow').addEventListener('click', () => {
    SFX.menu();
    stopMenuAnimation();
    showScreen('how');
  });

  $('btnBack').addEventListener('click', () => {
    SFX.menu();
    showScreen('menu');
    startMenuAnimation();
  });

  // ── MODAL SYSTEM ──
  const overlay  = $('modalOverlay');
  const mBadge   = $('modalBadge');
  const mTitle   = $('modalTitle');
  const mMsg     = $('modalMsg');
  const mStats   = $('modalStats');
  const mAction  = $('modalAction');
  const mMenu    = $('modalMenu');

  function showModal(badge, title, msg, stats, actionLabel, showMenuBtn) {
    mBadge.textContent  = badge;
    mTitle.textContent  = title;
    mMsg.innerHTML      = msg;
    mStats.innerHTML    = stats;
    mAction.textContent = actionLabel;
    overlay.classList.remove('hidden');
    mMenu.classList.toggle('hidden', !showMenuBtn);
  }

  function hideModal() {
    overlay.classList.add('hidden');
    mStats.innerHTML = '';
  }

  function statBox(label, val) {
    return `<div class="stat-box"><span class="stat-label">${label}</span><span class="stat-val">${val}</span></div>`;
  }

  function onModalEvent(type, data) {
    if (type === 'yearComplete') {
      showModal(
        `Year ${data.year + 1} Complete!`,
        `YEAR ${data.year + 1} DONE!`,
        `Great job! Now entering Year ${data.nextYear + 1} — ${data.yearName}.<br>Obstacles get harder & faster!`,
        statBox('CGPA', data.cgpa.toFixed(2)) + statBox('LIVES', '❤'.repeat(Math.max(0, data.lives))),
        `▶ START YEAR ${data.nextYear + 1}`,
        false
      );
      mAction.onclick = () => {
        hideModal();
        Game.continueNextYear();
        Game.updateHUD();
      };
    }

    if (type === 'gameOver') {
      showModal(
        '💀 Academic Probation',
        'GAME OVER',
        `Your CGPA dropped below 2.0 too many times.<br>You have been expelled!`,
        statBox('FINAL CGPA', data.cgpa.toFixed(2)) +
        statBox('YEAR', data.year + 1) +
        statBox('HI-SCORE', Game.getHiScore().toFixed(2)),
        '↺ TRY AGAIN',
        true
      );
      mAction.onclick = () => {
        hideModal();
        Game.newGame();
        Game.updateHUD();
      };
      mMenu.onclick = goMenu;
    }

    if (type === 'win') {
      const grade = Game.getGradeTitle(data.cgpa);
      showModal(
        '🎓 Graduated!',
        'YOU GRADUATED!',
        `You survived 4 years of university!<br><strong>${grade}</strong>`,
        statBox('FINAL CGPA', data.cgpa.toFixed(2)) +
        statBox('HI-SCORE', Game.getHiScore().toFixed(2)),
        '▶ PLAY AGAIN',
        true
      );
      mAction.onclick = () => {
        hideModal();
        Game.newGame();
        Game.updateHUD();
      };
      mMenu.onclick = goMenu;
    }
  }

  function goMenu() {
    hideModal();
    showScreen('menu');
    $('menuHiScore').textContent = Game.getHiScore().toFixed(2);
    startMenuAnimation();
  }

  function onEscToMenu() {
    goMenu();
  }

  // ── START ON MENU ──
  showScreen('menu');
  startMenuAnimation();
})();
