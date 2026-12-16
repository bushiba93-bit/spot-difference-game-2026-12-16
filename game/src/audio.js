// audio.js — tiny synthesized sound effects, no audio files.
// Everything is WebAudio oscillators with soft envelopes; M mutes.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (muted || !ensureContext()) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  unlock() { ensureContext(); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
  click() { tone(660, 0, 0.08, 'triangle', 0.08); },
  find(combo = 1) {
    const base = 660 + Math.min(combo - 1, 6) * 60;
    tone(base, 0, 0.16, 'sine', 0.18);
    tone(base * 1.335, 0.07, 0.2, 'sine', 0.18);
    tone(base * 2, 0.14, 0.26, 'triangle', 0.12);
  },
  miss() {
    tone(196, 0, 0.22, 'sawtooth', 0.07);
    tone(147, 0.05, 0.26, 'sawtooth', 0.06);
  },
  hint() {
    tone(880, 0, 0.14, 'sine', 0.1);
    tone(1175, 0.1, 0.2, 'sine', 0.1);
  },
  tick() { tone(1047, 0, 0.06, 'square', 0.04); },
  clear() {
    [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.16));
  },
  gameOver() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.36, 'triangle', 0.14));
  },
};
