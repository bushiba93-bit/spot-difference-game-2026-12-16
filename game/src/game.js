// game.js — Double Take rules and state: scenes, timer, scoring, hints.
// Rendering and input live in main.js; this file only decides what happens.

import { SCENES } from './scenes.js';

export const HINTS_PER_SCENE = 3;
export const MISS_PENALTY_SECONDS = 5;
export const HINT_COST = 150;
export const COMBO_WINDOW = 8; // seconds to keep a find streak alive

export class DoubleTake {
  constructor() {
    this.screen = 'title'; // title | play | clear | over | complete | paused
    this.sceneIndex = 0;
    this.score = 0;
    this.best = Number(localStorage.getItem('double-take-best') || 0);
    this.resetSceneState();
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get total() { return this.scene.diffs.length; }
  get foundCount() { return this.found.size; }
  get remaining() { return this.total - this.foundCount; }

  resetSceneState() {
    this.found = new Set();
    this.timeLeft = this.scene.time;
    this.hintsLeft = HINTS_PER_SCENE;
    this.misses = 0;
    this.hintsUsed = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.hintIndex = -1;
    this.hintTimer = 0;
    this.lastFindAt = -99;
    this.elapsed = 0;
    this.marks = []; // transient feedback: {x, y, kind, at}
    this.message = '';
    this.messageTimer = 0;
  }

  startGame(sceneIndex = 0) {
    this.sceneIndex = sceneIndex;
    this.score = 0;
    this.sceneScores = [];
    this.resetSceneState();
    this.screen = 'play';
  }

  startScene(index) {
    this.sceneIndex = index;
    this.resetSceneState();
    this.screen = 'play';
  }

  // Advance timers; returns events the UI may want to sound ('tick', 'timeout').
  tick(dt) {
    if (this.screen !== 'play') return null;
    this.elapsed += dt;
    this.timeLeft -= dt;
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }
    if (this.hintTimer > 0) {
      this.hintTimer -= dt;
      if (this.hintTimer <= 0) this.hintIndex = -1;
    }
    if (this.messageTimer > 0) this.messageTimer -= dt;
    this.marks = this.marks.filter((m) => this.elapsed - m.at < 0.9);
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.screen = 'over';
      return 'timeout';
    }
    const whole = Math.ceil(this.timeLeft);
    if (whole <= 10 && whole !== this.lastWholeSecond) {
      this.lastWholeSecond = whole;
      return 'tick';
    }
    return null;
  }

  // A guess in panel coordinates. Returns 'found' | 'already' | 'miss'.
  guess(x, y) {
    if (this.screen !== 'play') return 'miss';
    let nearest = -1;
    let nearestDist = Infinity;
    this.scene.diffs.forEach((d, i) => {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist < nearestDist) { nearestDist = dist; nearest = i; }
    });
    const target = this.scene.diffs[nearest];
    if (target && nearestDist <= Math.max(target.r, 38)) {
      if (this.found.has(nearest)) return 'already';
      this.found.add(nearest);
      this.combo = this.elapsed - this.lastFindAt <= COMBO_WINDOW ? this.combo + 1 : 1;
      this.lastFindAt = this.elapsed;
      this.comboTimer = COMBO_WINDOW;
      const gained = 100 + (this.combo - 1) * 25;
      this.score += gained;
      this.marks.push({ x: target.x, y: target.y, kind: 'found', at: this.elapsed, gained });
      if (this.hintIndex === nearest) { this.hintIndex = -1; this.hintTimer = 0; }
      this.say(this.remaining > 0 ? `Found ${target.label}! ${this.remaining} to go.` : `Found ${target.label}!`);
      if (this.remaining === 0) this.finishScene();
      return 'found';
    }
    this.misses += 1;
    this.combo = 0;
    this.comboTimer = 0;
    this.timeLeft = Math.max(0, this.timeLeft - MISS_PENALTY_SECONDS);
    this.marks.push({ x, y, kind: 'miss', at: this.elapsed });
    this.say(`Not there — minus ${MISS_PENALTY_SECONDS} seconds.`);
    if (this.timeLeft <= 0) this.screen = 'over';
    return 'miss';
  }

  useHint() {
    if (this.screen !== 'play' || this.hintsLeft <= 0 || this.remaining === 0) return -1;
    const open = this.scene.diffs.map((_, i) => i).filter((i) => !this.found.has(i));
    this.hintIndex = open[Math.floor(Math.random() * open.length)];
    this.hintTimer = 2.6;
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - HINT_COST);
    this.say('A hint rings one difference…');
    return this.hintIndex;
  }

  say(message) {
    this.message = message;
    this.messageTimer = 2.6;
  }

  starsForScene() {
    if (this.misses === 0 && this.hintsUsed === 0) return 3;
    if (this.misses <= 3 && this.hintsUsed <= 1) return 2;
    return 1;
  }

  finishScene() {
    const timeBonus = Math.round(this.timeLeft) * 5;
    const perfect = this.misses === 0 && this.hintsUsed === 0;
    this.lastBonus = timeBonus + (perfect ? 300 : 0);
    this.lastPerfect = perfect;
    this.score += this.lastBonus;
    this.sceneScores[this.sceneIndex] = this.starsForScene();
    this.screen = this.sceneIndex === SCENES.length - 1 ? 'complete' : 'clear';
    if (this.screen === 'complete' && this.score > this.best) {
      this.best = this.score;
      localStorage.setItem('double-take-best', String(this.best));
    }
  }

  grade() {
    const stars = (this.sceneScores || []).reduce((a, b) => a + (b || 0), 0);
    if (stars >= 16) return 'S — eagle eyes!';
    if (stars >= 13) return 'A — sharp spotter';
    if (stars >= 10) return 'B — keen observer';
    return 'C — warm-up complete';
  }

  // Screenshot staging: jump straight into a photogenic mid-game state.
  stageShot(kind) {
    if (kind === 'title') { this.screen = 'title'; return; }
    if (kind === 'cover' || kind === 'train') {
      this.startGame(3); // Night Train: richest scene, readable at a glance
      [0, 3, 4, 6].forEach((i) => this.found.add(i));
      this.score = 1600;
      this.combo = 4;
      this.comboTimer = 99;
      this.timeLeft = 96;
      this.say('Found the reading passenger! 4 to go.');
      this.messageTimer = 99;
      return;
    }
    if (kind === 'cafe') {
      this.startGame(1);
      [0, 3, 4].forEach((i) => this.found.add(i));
      this.score = 375;
      this.combo = 3;
      this.comboTimer = 99;
      this.timeLeft = 74;
      // A live hint ring, so the screenshot shows the hint behaving.
      this.hintIndex = 1;
      this.hintTimer = 99;
      this.hintsLeft = 2;
      this.hintsUsed = 1;
      this.say('A hint rings one difference…');
      this.messageTimer = 99;
      return;
    }
    if (kind === 'greenhouse') {
      this.startGame(4);
      [0, 2, 4, 6].forEach((i) => this.found.add(i));
      this.score = 1150;
      this.combo = 3;
      this.comboTimer = 99;
      this.timeLeft = 104;
      this.say('Found the songbird! 5 to go.');
      this.messageTimer = 99;
      return;
    }
    if (kind === 'balloon') {
      this.startGame(5);
      [2, 4, 7, 9].forEach((i) => this.found.add(i));
      this.score = 2400;
      this.combo = 3;
      this.comboTimer = 99;
      this.timeLeft = 112;
      this.say('Found the middle balloon band! 6 to go.');
      this.messageTimer = 99;
      return;
    }
    if (kind === 'park') {
      this.startGame(2);
      [0, 1, 3, 5].forEach((i) => this.found.add(i));
      this.score = 900;
      this.combo = 2;
      this.comboTimer = 99;
      this.timeLeft = 84;
      this.say('Found the kite colour! 3 to go.');
      this.messageTimer = 99;
      return;
    }
    const sceneAt = SCENES.findIndex((s) => s.id === kind);
    if (sceneAt >= 0) {
      this.startGame(sceneAt);
      [0, 2, 4].forEach((i) => { if (i < this.total) this.found.add(i); });
      this.score = 500;
      this.say(`${this.remaining} differences still hiding…`);
      return;
    }
    if (kind === 'win') {
      this.startGame(5);
      this.scene.diffs.forEach((_, i) => this.found.add(i));
      this.sceneScores = [3, 3, 2, 3, 2, 3];
      this.score = 4850;
      this.timeLeft = 63;
      this.lastBonus = 615;
      this.lastPerfect = true;
      this.screen = 'complete';
    }
  }
}
