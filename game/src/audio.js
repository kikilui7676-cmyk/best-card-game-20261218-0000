// audio.js — tiny WebAudio synth: card snaps, hits, coin chimes, win/lose stingers.
// No audio files, no network; starts only after the first user gesture.
let ctx = null, muted = false;
export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }
function tone(freq, dur = 0.12, type = 'triangle', gain = 0.08, slide = 0) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur);
  } catch { /* audio is decoration; never break the duel */ }
}
export const sfx = {
  play: () => { tone(520, 0.08, 'triangle', 0.06, 240); },
  hit: () => { tone(160, 0.16, 'sawtooth', 0.07, -90); },
  guard: () => { tone(300, 0.14, 'sine', 0.07, 120); },
  coin: () => { tone(880, 0.09, 'square', 0.04); setTimeout(() => tone(1320, 0.12, 'square', 0.04), 70); },
  draw: () => { tone(700, 0.06, 'triangle', 0.04, 200); },
  hurt: () => { tone(110, 0.22, 'sawtooth', 0.08, -50); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.22, 'triangle', 0.09), i * 130)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.26, 'triangle', 0.09), i * 160)),
  click: () => tone(440, 0.05, 'triangle', 0.04),
};
