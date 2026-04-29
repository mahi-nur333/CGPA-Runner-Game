// ── SOUND ENGINE (Web Audio API — no files needed) ──
const SFX = (() => {
  let ctx = null;
  const init = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  };

  function play(type, freq, duration, waveform = 'square', vol = 0.15) {
    try {
      init();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = waveform;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch(e) {}
  }

  function playSeq(notes, waveform = 'square', vol = 0.12) {
    try {
      init();
      let t = ctx.currentTime;
      notes.forEach(([freq, dur]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = waveform;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.start(t);
        osc.stop(t + dur);
        t += dur;
      });
    } catch(e) {}
  }

  return {
    jump:    () => playSeq([[300,0.04],[500,0.06],[700,0.08]], 'square', 0.12),
    land:    () => play('sawtooth', 120, 0.08, 'sawtooth', 0.08),
    hit:     () => playSeq([[200,0.05],[150,0.05],[100,0.1]], 'sawtooth', 0.2),
    boost:   () => playSeq([[400,0.04],[600,0.04],[800,0.04],[1000,0.08]], 'sine', 0.15),
    coffee:  () => playSeq([[600,0.04],[800,0.04],[1000,0.04]], 'sine', 0.15),
    levelUp: () => playSeq([[261,0.1],[329,0.1],[392,0.1],[523,0.2]], 'square', 0.15),
    gameOver:() => playSeq([[300,0.1],[250,0.1],[200,0.15],[150,0.2]], 'sawtooth', 0.2),
    win:     () => playSeq([
      [523,0.1],[659,0.1],[784,0.1],[1047,0.15],
      [784,0.05],[1047,0.2]
    ], 'square', 0.15),
    menu:    () => play('sine', 440, 0.1, 'sine', 0.08),
  };
})();
