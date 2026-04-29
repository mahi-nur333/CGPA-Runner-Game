// ── PIXEL SPRITE RENDERER ──
// All sprites drawn procedurally on Canvas — no image files needed

const Sprites = (() => {

  // ── STUDENT PLAYER ──
  function drawPlayer(ctx, x, y, frame, hitFlicker) {
    if (hitFlicker) return; // blink effect during hit cooldown

    const f = Math.floor(frame) % 4;
    const legL = f < 2 ? 0 : 6;
    const legR = f < 2 ? 6 : 0;
    const armL = f < 2 ? -3 : 3;

    ctx.save();
    ctx.translate(x, y);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(14, 50, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Shoes
    ctx.fillStyle = '#2C2C2A';
    ctx.fillRect(4, 42 + legL, 10, 5);
    ctx.fillRect(18, 42 + legR, 10, 5);

    // Legs
    ctx.fillStyle = '#4a4a6a';
    ctx.fillRect(5, 30, 9, 14 + legL * 0.5);
    ctx.fillRect(18, 30, 9, 14 + legR * 0.5);

    // Body (shirt)
    ctx.fillStyle = '#534AB7';
    ctx.fillRect(4, 16, 24, 18);

    // Collar
    ctx.fillStyle = '#AFA9EC';
    ctx.fillRect(10, 16, 12, 4);

    // Arms
    ctx.fillStyle = '#534AB7';
    ctx.fillRect(-1, 16 + armL, 6, 12);
    ctx.fillRect(27, 16 - armL, 6, 12);

    // Backpack
    ctx.fillStyle = '#3C3489';
    ctx.fillRect(26, 14, 8, 16);
    ctx.fillStyle = '#26215C';
    ctx.fillRect(27, 16, 6, 12);
    ctx.fillStyle = '#7F77DD';
    ctx.fillRect(28, 18, 4, 3);

    // Neck
    ctx.fillStyle = '#e8c98a';
    ctx.fillRect(11, 10, 10, 8);

    // Head
    ctx.fillStyle = '#e8c98a';
    ctx.fillRect(6, 0, 20, 14);

    // Hair
    ctx.fillStyle = '#2C2C2A';
    ctx.fillRect(6, 0, 20, 5);
    ctx.fillRect(4, 2, 4, 5);
    ctx.fillRect(24, 2, 4, 5);

    // Grad cap
    ctx.fillStyle = '#26215C';
    ctx.fillRect(5, -4, 22, 4);
    ctx.fillRect(8, -8, 16, 5);
    // Tassel
    ctx.fillStyle = '#EF9F27';
    ctx.fillRect(22, -8, 2, 12);
    ctx.fillRect(22, 4, 2, 3);

    // Eyes
    ctx.fillStyle = '#1a1a35';
    ctx.fillRect(10, 5, 4, 4);
    ctx.fillRect(18, 5, 4, 4);
    // Eye shine
    ctx.fillStyle = '#fff';
    ctx.fillRect(11, 5, 2, 2);
    ctx.fillRect(19, 5, 2, 2);

    // Mouth (smile or worried)
    ctx.fillStyle = '#1a1a35';
    if (hitFlicker) {
      ctx.fillRect(11, 10, 10, 2); // worried
    } else {
      ctx.fillRect(11, 10, 3, 2);
      ctx.fillRect(18, 10, 3, 2);
      ctx.fillRect(14, 11, 4, 2);
    }

    ctx.restore();
  }

  // ── TEACHER SPRITE ──
  function drawTeacher(ctx, x, y, frame) {
    const bob = Math.sin(frame * 0.05) * 2;
    ctx.save();
    ctx.translate(x, y + bob);

    // Label above faculty avatar
    ctx.fillStyle = 'rgba(13,13,26,0.92)';
    ctx.strokeStyle = 'rgba(232,232,240,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(-14, -18, 58, 14, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e8e8f0';
    ctx.font = "bold 11px 'Rajdhani', sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Faculty', 15, -11);

    // Body (suit)
    ctx.fillStyle = '#3a3a5a';
    ctx.fillRect(2, 18, 26, 22);

    // Tie
    ctx.fillStyle = '#e24b4a';
    ctx.fillRect(12, 18, 6, 16);
    ctx.fillStyle = '#c03030';
    ctx.fillRect(13, 28, 4, 8);

    // Arms (throwing pose)
    ctx.fillStyle = '#3a3a5a';
    ctx.fillRect(-4, 16, 8, 12);
    ctx.fillRect(26, 14, 8, 12); // raised throwing arm

    // Head
    ctx.fillStyle = '#d4a76a';
    ctx.fillRect(6, 2, 18, 16);

    // Glasses
    ctx.fillStyle = '#1a1a35';
    ctx.fillRect(7, 6, 7, 5);
    ctx.fillRect(16, 6, 7, 5);
    ctx.fillStyle = '#e8e8f0';
    ctx.fillRect(8, 7, 5, 3);
    ctx.fillRect(17, 7, 5, 3);
    // Bridge
    ctx.fillStyle = '#1a1a35';
    ctx.fillRect(14, 7, 2, 2);

    // Hair (grey)
    ctx.fillStyle = '#888880';
    ctx.fillRect(6, 2, 18, 4);
    ctx.fillRect(4, 4, 4, 4);
    ctx.fillRect(22, 4, 4, 4);

    // Mouth (stern)
    ctx.fillStyle = '#1a1a35';
    ctx.fillRect(9, 14, 12, 2);

    ctx.restore();
  }

  // ── OBSTACLE BLOCKS ──
  const OBS_DEFS = {
    'Quiz':       { bg: '#FAC775', fg: '#633806', short: 'QZ', icon: '?' },
    'Class Test': { bg: '#F0997B', fg: '#4A1B0C', short: 'CT', icon: '✎' },
    'Assignment': { bg: '#85B7EB', fg: '#042C53', short: 'AS', icon: '📄' },
    'Lab Test':   { bg: '#5DCAA5', fg: '#04342C', short: 'LT', icon: '⚗' },
    'Viva':       { bg: '#D4537E', fg: '#4B1528', short: 'VI', icon: '🎤' },
    'Mid Term':   { bg: '#EF9F27', fg: '#412402', short: 'MT', icon: '📝' },
    'Final Exam': { bg: '#E24B4A', fg: '#501313', short: 'FE', icon: '💀' },
  };

  function drawObstacle(ctx, obs) {
    const d = OBS_DEFS[obs.name] || { bg: '#888', fg: '#fff', short: 'OB' };
    const { x, y, w, h } = obs;
    const ix = Math.round(x);
    const iy = Math.round(y);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(ix + w / 2, iy + h + 4, w * 0.45, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Block body
    ctx.fillStyle = d.bg;
    ctx.beginPath();
    ctx.roundRect(ix, iy, w, h, 4);
    ctx.fill();

    // Top highlight
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(ix + 2, iy + 2, w - 4, 5);

    // Bottom shadow strip
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(ix + 2, iy + h - 6, w - 4, 4);

    // Icon
    ctx.fillStyle = d.fg;
    ctx.font = `bold ${Math.floor(h * 0.42)}px 'Rajdhani', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(d.short, ix + w / 2, iy + h * 0.53);

    // Exclamation for big ones
    if (obs.name === 'Final Exam') {
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = `bold ${Math.floor(h * 0.2)}px monospace`;
      ctx.fillText('!!!', ix + w / 2, iy + h * 0.82);
    }
  }

  function drawObstacleName(ctx, obs) {
    const { x, y, w, name } = obs;
    const ix = Math.round(x);
    const iy = Math.round(y);
    const padX = 8;
    const labelY = iy - 18;

    ctx.save();
    ctx.font = "bold 11px 'Rajdhani', sans-serif";
    const textW = Math.ceil(ctx.measureText(name).width);
    const boxW = Math.max(w + 8, textW + padX * 2);
    const boxX = ix + w / 2 - boxW / 2;

    ctx.fillStyle = 'rgba(13,13,26,0.9)';
    ctx.strokeStyle = 'rgba(232,232,240,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(boxX, labelY, boxW, 14, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e8e8f0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name, ix + w / 2, labelY + 7.5);
    ctx.restore();
  }

  // ── COFFEE BOOST ITEM ──
  function drawCoffee(ctx, obs, frame) {
    const { x, y, w, h } = obs;
    const bob = Math.sin(frame * 0.1) * 3;

    // Glow
    ctx.fillStyle = 'rgba(29,158,117,0.2)';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2 + bob, w, 0, Math.PI * 2);
    ctx.fill();

    // Cup body
    ctx.fillStyle = '#1D9E75';
    ctx.beginPath();
    ctx.roundRect(x, y + bob, w, h, 4);
    ctx.fill();

    // Cup handle
    ctx.strokeStyle = '#0F6E56';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w + 2, y + h * 0.4 + bob, 6, -Math.PI * 0.6, Math.PI * 0.6);
    ctx.stroke();

    // Steam
    ctx.strokeStyle = 'rgba(93,202,165,0.7)';
    ctx.lineWidth = 2;
    const steamOff = Math.sin(frame * 0.15) * 2;
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 2 + bob);
    ctx.quadraticCurveTo(x + 4 + steamOff, y - 8 + bob, x + 6, y - 14 + bob);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 12, y - 4 + bob);
    ctx.quadraticCurveTo(x + 14 + steamOff, y - 10 + bob, x + 12, y - 16 + bob);
    ctx.stroke();

    // ☕ label
    ctx.fillStyle = '#fff';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('☕', x + w / 2, y + h / 2 + bob);
  }

  // ── BACKGROUND ELEMENTS ──
  function drawBuilding(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    // Windows
    ctx.fillStyle = 'rgba(255,255,180,0.25)';
    for (let wy = y + 8; wy < y + h - 10; wy += 20) {
      for (let wx = x + 6; wx < x + w - 6; wx += 16) {
        ctx.fillRect(wx, wy, 8, 10);
      }
    }
  }

  function drawCloud(ctx, x, y, r, alpha) {
    ctx.fillStyle = `rgba(170,170,200,${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.arc(x + r * 0.8, y - 8, r * 0.7, 0, Math.PI * 2);
    ctx.arc(x - r * 0.7, y - 4, r * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // ── PARTICLE ──
  function drawParticle(ctx, p) {
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // ── SCORE POPUP ──
  function drawScorePopup(ctx, popup) {
    ctx.save();
    ctx.globalAlpha = popup.alpha;
    ctx.fillStyle = popup.color;
    ctx.font = `bold 14px 'Press Start 2P', monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(popup.text, popup.x, popup.y);
    ctx.restore();
  }

  // ── MENU PREVIEW ANIMATION ──
  function drawMenuScene(canvas, frame) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ground
    ctx.fillStyle = '#2e2e5a';
    ctx.fillRect(0, 60, canvas.width, 20);

    // Dashes
    ctx.fillStyle = '#534ab7';
    for (let i = (frame * 3) % 60; i < canvas.width; i += 60) {
      ctx.fillRect(i, 62, 30, 3);
    }

    // Student running
    drawPlayer(ctx, 60, 18, frame * 0.25, false);

    // Mini obstacles ahead
    const obs = { x: 200 + Math.sin(frame * 0.02) * 10, y: 30, w: 30, h: 30, name: 'Mid Term', color: '#EF9F27' };
    drawObstacle(ctx, obs);
    drawObstacleName(ctx, obs);

    const obs2 = { x: 270, y: 20, w: 28, h: 40, name: 'Final Exam', color: '#E24B4A' };
    drawObstacle(ctx, obs2);
    drawObstacleName(ctx, obs2);
  }

  return {
    drawPlayer,
    drawTeacher,
    drawObstacle,
    drawObstacleName,
    drawCoffee,
    drawCloud,
    drawBuilding,
    drawParticle,
    drawScorePopup,
    drawMenuScene
  };
})();
