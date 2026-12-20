/* Ink Skirmish sound: everything is synthesized with Web Audio, so there are no audio files to load.
   Sound.unlock() resumes audio after a tap (browsers require it). The Options > Play button #mute toggles it.

   Sound.tap()            button press
   Sound.inkStart()/ink(dist)/inkEnd()   scratch of the pen while drawing
   Sound.plan()           paper whoosh when planning starts
   Sound.battle(m, side)  marching thumps, then one clash per spot, timed to the server's radio lines
   Sound.radio()          radio chirp
   Sound.result(title)    victory, stalemate or defeat jingle
*/
(function (root) {
  let ac = null, master, noise, pen = null, muted = false;
  try { muted = localStorage.getItem('inkMuted') === '1'; } catch (e) {}

  function boot() {
    if (ac) return ac;
    const A = root.AudioContext || root.webkitAudioContext;
    if (!A) return null;
    try { if (root.navigator.audioSession) root.navigator.audioSession.type = 'playback'; } catch (e) {} // iPhone: play even with the silent switch on
    ac = new A();
    master = ac.createGain();
    master.gain.value = muted ? 0 : 0.35;
    master.connect(ac.destination);
    const n = ac.sampleRate * 2, d = (noise = ac.createBuffer(1, n, ac.sampleRate)).getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    return ac;
  }
  const ready = () => boot() && !muted;

  function tone(f, t0, dur, type, vol, f2) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function burst(t0, dur, freq, vol, type) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; f.type = type || 'lowpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t0); s.stop(t0 + dur + 0.05);
  }
  const arp = (notes, step, type, vol) => { const t = ac.currentTime + 0.05; notes.forEach((f, i) => tone(f, t + i * step, 0.4, type, vol)); };

  const Sound = {
    // Phones only allow audio after a finished tap, so keep trying on every kind of touch until it is running.
    unlock() { if (boot() && ac.state !== 'running') ac.resume().catch(() => {}); },
    state: () => (ac ? ac.state : 'none'),
    tap() { if (ready()) tone(520, ac.currentTime, 0.08, 'sine', 0.25, 380); },
    inkStart() {
      if (!ready() || pen) return;
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 1;
      g.gain.value = 0; s.connect(f); f.connect(g); g.connect(master); s.start();
      pen = { s, f, g };
    },
    ink(dist) {
      if (!pen) return;
      const t = ac.currentTime;
      pen.g.gain.setTargetAtTime(Math.min(0.45, dist * 0.03), t, 0.04);
      pen.f.frequency.setTargetAtTime(1200 + Math.min(dist, 30) * 60, t, 0.04);
    },
    inkEnd() {
      if (!pen) return;
      const p = pen; pen = null;
      p.g.gain.setTargetAtTime(0, ac.currentTime, 0.03);
      setTimeout(() => { try { p.s.stop(); } catch (e) {} }, 200);
    },
    plan() { if (!ready()) return; const t = ac.currentTime; burst(t, 0.5, 900, 0.25, 'bandpass'); tone(392, t + 0.05, 0.25, 'sine', 0.12); },
    battle(m, side) {
      if (!ready()) return;
      const t0 = ac.currentTime + 0.05, step = m.step / 1000;
      for (let i = 0; i < 6; i++) tone(80, t0 + (i * step) / 6, 0.14, 'triangle', 0.35, 50);
      for (let i = 0; i < 3; i++) {
        const t = t0 + step * (i + 1), mine = m.took[side][i], theirs = m.took[1 - side][i];
        if (mine) { burst(t, 0.35, 1400, 0.5); tone(660, t + 0.05, 0.3, 'triangle', 0.2); tone(880, t + 0.15, 0.3, 'triangle', 0.2); }
        else if (theirs) { burst(t, 0.35, 900, 0.5); tone(330, t + 0.05, 0.35, 'triangle', 0.22, 200); }
        else tone(110, t, 0.2, 'triangle', 0.3, 70);
      }
    },
    radio() {
      if (!ready()) return;
      const t = ac.currentTime;
      tone(1500, t, 0.05, 'square', 0.07); tone(1100, t + 0.08, 0.05, 'square', 0.07); burst(t, 0.12, 3000, 0.1, 'bandpass');
    },
    result(title) {
      if (!ready()) return;
      if (/^Victory/.test(title)) arp([523, 659, 784, 1047], 0.12, 'triangle', 0.25);
      else if (/^Stalemate/.test(title)) arp([440, 440], 0.2, 'triangle', 0.22);
      else arp([392, 330, 262], 0.18, 'triangle', 0.22);
    },
    setMuted(v) {
      muted = !!v;
      try { localStorage.setItem('inkMuted', muted ? '1' : '0'); } catch (e) {}
      if (master) master.gain.value = muted ? 0 : 0.35;
      if (muted && pen) Sound.inkEnd();
    },
    isMuted: () => muted,
  };
  root.Sound = Sound;
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(ev => root.addEventListener(ev, Sound.unlock, { passive: true, capture: true }));
  const btn = root.document.getElementById('mute');
  if (btn) {
    const show = () => { btn.textContent = 'Sound: ' + (muted ? 'off' : 'on'); btn.setAttribute('aria-pressed', String(!muted)); };
    btn.onclick = () => { Sound.setMuted(!muted); show(); if (!muted) Sound.tap(); };
    show();
  }
})(window);
