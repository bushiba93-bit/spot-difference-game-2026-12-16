// main.js — Double Take presentation: layout, HUD, screens, input, animation.
// Rules live in game.js, the twin pictures in scenes.js.

import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { DoubleTake, HINT_COST, MISS_PENALTY_SECONDS } from './game.js';
import { rr, circle, ellipse, line, star, text, seeded, finishPanel } from './draw-kit.js';
import { sfx } from './audio.js';

const W = 1280;
const H = 720;
const PANELS = [
  { x: 36, y: 100 },
  { x: 664, y: 100 },
];

// Each scene tints the frame around the twins, so a sunny café never sits
// in a starry night void; only the Night Train (and the title) stay dark.
const THEMES = [
  { bg: ['#e8f6fd', '#cdeffb', '#b7e2f5'], ink: '#173a5e', sub: '#4a6f92', score: '#c77400', combo: '#d6336c', dark: false }, // Alpine Lake
  { bg: ['#fdf3e0', '#f9e3c2', '#f3d3a4'], ink: '#5b3a1e', sub: '#8a6a48', score: '#c75b12', combo: '#d6336c', dark: false }, // Café Terrace
  { bg: ['#fdf0dd', '#f8dcb4', '#f0c890'], ink: '#6b3d16', sub: '#96683c', score: '#b85c0e', combo: '#c2255c', dark: false }, // Autumn Park
  { bg: ['#1b2a52', '#24365f', '#2e4476'], ink: '#ffffff', sub: '#a9c3e8', score: '#ffd94d', combo: '#ff8fab', dark: true }, // Night Train
  { bg: ['#eaf6ec', '#d3eed8', '#b9e2c2'], ink: '#1e4d33', sub: '#4c7a5e', score: '#c77400', combo: '#d6336c', dark: false }, // Greenhouse
  { bg: ['#e8f4fd', '#d2ecfc', '#bde0f7'], ink: '#274b73', sub: '#5b7fa6', score: '#c77400', combo: '#d6336c', dark: false }, // Balloon Festival
];
const TITLE_THEME = THEMES[3];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const game = new DoubleTake();

let buttons = [];
let hover = null; // {panel, x, y} in panel coordinates
let cursor = { x: PANEL_W / 2, y: PANEL_H / 2, panel: 0, shown: false };
let shakeUntil = 0;
let clearAt = 0;

const shot = new URLSearchParams(location.search).get('shot');
if (shot) game.stageShot(shot);

function theme() {
  return game.screen === 'title' ? TITLE_THEME : THEMES[game.sceneIndex];
}

function announce(message) {
  if (status) status.textContent = message;
}

function addButton(x, y, w, h, label, action, opts = {}) {
  buttons.push({ x, y, w, h, label, action, ...opts });
}

function drawButton(b, now) {
  const primary = b.primary;
  ctx.save();
  ctx.shadowColor = 'rgba(10,16,40,0.35)';
  ctx.shadowBlur = primary ? 16 : 8;
  ctx.shadowOffsetY = 4;
  const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h);
  if (primary) { g.addColorStop(0, '#ffb703'); g.addColorStop(1, '#fb8500'); }
  else if (b.disabled) { g.addColorStop(0, '#5a6b8c'); g.addColorStop(1, '#46587a'); }
  else { g.addColorStop(0, '#3d5a99'); g.addColorStop(1, '#2c4476'); }
  ctx.fillStyle = g;
  rr(ctx, b.x, b.y, b.w, b.h, b.h / 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1.5;
  rr(ctx, b.x + 1, b.y + 1, b.w - 2, b.h - 2, b.h / 2);
  ctx.stroke();
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1,
    `700 ${b.fontSize || 20}px "Trebuchet MS", Verdana, sans-serif`,
    primary ? '#3a2403' : '#ffffff');
  if (b.pulse) {
    const r = 4 + Math.sin(now * 5) * 2;
    circle(ctx, b.x + b.w - 14, b.y + 12, r, '#ff8fab');
  }
}

function drawBackground(now) {
  const t = theme();
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, t.bg[0]);
  g.addColorStop(0.6, t.bg[1]);
  g.addColorStop(1, t.bg[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rnd = seeded(2026);
  for (let i = 0; i < 110; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const tw = 0.25 + 0.55 * Math.abs(Math.sin(now * 0.7 + i));
    // Stars at night; the same specks become faint paper dots by day.
    circle(ctx, x, y, 1 + rnd() * 1.6,
      t.dark ? `rgba(255,255,255,${tw * 0.5})` : `rgba(90,70,40,${tw * 0.10})`);
  }
  ellipse(ctx, 150, 700, 420, 130, 'rgba(127,211,247,0.10)');
  ellipse(ctx, 1160, 30, 380, 140, 'rgba(255,143,171,0.10)');
  // Slow bokeh orbs drift behind the panels for depth.
  const bokeh = seeded(99);
  const tints = ['255,217,77', '255,143,171', '127,211,247', '167,224,139'];
  for (let i = 0; i < 26; i++) {
    const bx = bokeh() * W;
    const by = (bokeh() * H + Math.sin(now * 0.24 + i * 1.7) * 14 + H) % H;
    const br = 12 + bokeh() * 38;
    const orb = ctx.createRadialGradient(bx, by, 0, bx, by, br);
    orb.addColorStop(0, `rgba(${tints[i % 4]},${t.dark ? 0.13 : 0.16})`);
    orb.addColorStop(1, `rgba(${tints[i % 4]},0)`);
    ctx.fillStyle = orb;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPanel(panelIndex, now, shakeX) {
  const p = PANELS[panelIndex];
  const x = p.x + shakeX;
  ctx.save();
  ctx.shadowColor = theme().dark ? 'rgba(5,10,30,0.55)' : 'rgba(90,60,20,0.30)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#ffffff';
  rr(ctx, x - 7, p.y - 7, PANEL_W + 14, PANEL_H + 14, 22);
  ctx.fill();
  ctx.restore();

  ctx.save();
  rr(ctx, x, p.y, PANEL_W, PANEL_H, 16);
  ctx.clip();
  ctx.translate(x, p.y);
  game.scene.paint(ctx, panelIndex === 1);
  finishPanel(ctx, PANEL_W, PANEL_H, 1000 + game.sceneIndex * 17);

  // Found markers ring both twins.
  for (const i of game.found) {
    const d = game.scene.diffs[i];
    const pulse = 1 + Math.sin(now * 3.2 + i) * 0.045;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 4;
    ctx.stroke();
    circle(ctx, d.x + d.r * 0.58, d.y - d.r * 0.58, 13, '#22c55e');
    line(ctx, d.x + d.r * 0.58 - 5.5, d.y - d.r * 0.58, d.x + d.r * 0.58 - 1.5, d.y - d.r * 0.58 + 4.5, '#ffffff', 3);
    line(ctx, d.x + d.r * 0.58 - 1.5, d.y - d.r * 0.58 + 4.5, d.x + d.r * 0.58 + 6, d.y - d.r * 0.58 - 4.5, '#ffffff', 3);
  }

  // Hint ring breathes around one unfound difference.
  if (game.hintIndex >= 0 && game.screen === 'play') {
    const d = game.scene.diffs[game.hintIndex];
    const r = d.r * (1.05 + Math.sin(now * 6) * 0.14);
    ctx.beginPath();
    ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,183,3,0.95)';
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 9]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Transient find sparkles and miss crosses.
  for (const m of game.marks) {
    const age = game.elapsed - m.at;
    if (m.kind === 'found') {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + age * 2;
        const dist = 18 + age * 64;
        star(ctx, m.x + Math.cos(a) * dist, m.y + Math.sin(a) * dist,
          Math.max(1, 7 - age * 6), i % 2 ? '#ffd94d' : '#7bd3f7');
      }
      if (panelIndex === 0) {
        ctx.save();
        ctx.shadowColor = 'rgba(20,40,30,0.75)';
        ctx.shadowBlur = 6;
        text(ctx, `+${m.gained}`, m.x, m.y - 46 - age * 34,
          '800 26px "Trebuchet MS", Verdana, sans-serif', '#ffffff');
        ctx.restore();
      }
    } else {
      const s = 15;
      ctx.globalAlpha = Math.max(0, 1 - age * 1.3);
      line(ctx, m.x - s, m.y - s, m.x + s, m.y + s, '#ff5a4e', 7);
      line(ctx, m.x + s, m.y - s, m.x - s, m.y + s, '#ff5a4e', 7);
      ctx.globalAlpha = 1;
    }
  }

  // Hover / keyboard cursor ring.
  const ring = cursor.shown && cursor.panel === panelIndex
    ? cursor
    : (hover && hover.panel === panelIndex ? hover : null);
  if (ring && game.screen === 'play') {
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, 26, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 3;
    ctx.stroke();
    circle(ctx, ring.x, ring.y, 3, 'rgba(255,255,255,0.9)');
  }
  ctx.restore();
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawHud(now) {
  const t = theme();
  text(ctx, 'DOUBLE TAKE', 40, 34, '800 25px "Trebuchet MS", Verdana, sans-serif', t.ink, 'left');
  text(ctx, `Scene ${game.sceneIndex + 1} of ${SCENES.length} · ${game.scene.name}`,
    40, 64, '600 17px "Trebuchet MS", Verdana, sans-serif', t.sub, 'left');

  // The counter the whole game turns on, big and unmissable.
  const pillW = 372;
  const pillX = (W - pillW) / 2;
  ctx.fillStyle = t.dark ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.55)';
  rr(ctx, pillX, 14, pillW, 56, 28);
  ctx.fill();
  ctx.strokeStyle = t.dark ? 'rgba(255,255,255,0.35)' : 'rgba(90,70,40,0.25)';
  ctx.lineWidth = 1.5;
  rr(ctx, pillX, 14, pillW, 56, 28);
  ctx.stroke();
  for (let i = 0; i < game.total; i++) {
    const cx = pillX + pillW / 2 + (i - (game.total - 1) / 2) * 30;
    if (i < game.foundCount) {
      circle(ctx, cx, 32, 10, '#22c55e');
      line(ctx, cx - 4.5, 32, cx - 1, 36, '#ffffff', 2.6);
      line(ctx, cx - 1, 36, cx + 5, 27.5, '#ffffff', 2.6);
    } else {
      ctx.beginPath();
      ctx.arc(cx, 32, 10, 0, Math.PI * 2);
      ctx.strokeStyle = t.dark ? 'rgba(255,255,255,0.75)' : 'rgba(90,70,40,0.45)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      text(ctx, '?', cx, 33, '700 13px "Trebuchet MS", Verdana, sans-serif', t.sub);
    }
  }
  text(ctx, `Found ${game.foundCount} of ${game.total} — ${game.remaining} left`,
    W / 2, 58, '800 20px "Trebuchet MS", Verdana, sans-serif', t.ink);

  // Timer bar under the panels' top edge.
  const frac = Math.max(0, game.timeLeft / game.scene.time);
  const barX = 36;
  const barW = W - 72;
  ctx.fillStyle = t.dark ? 'rgba(255,255,255,0.16)' : 'rgba(90,70,40,0.18)';
  rr(ctx, barX, 82, barW, 10, 5);
  ctx.fill();
  const urgent = game.timeLeft <= 15 && game.screen === 'play';
  ctx.fillStyle = urgent ? (Math.sin(now * 8) > 0 ? '#ff5a4e' : '#ffb703') : '#4ade80';
  if (frac > 0) {
    rr(ctx, barX, 82, Math.max(10, barW * frac), 10, 5);
    ctx.fill();
  }

  text(ctx, `Score ${game.score}`, 1240, 32, '800 25px "Trebuchet MS", Verdana, sans-serif', t.score, 'right');
  text(ctx, `Time ${formatTime(game.timeLeft)}`, 1240, 62,
    '700 19px "Trebuchet MS", Verdana, sans-serif', urgent ? '#e03131' : t.sub, 'right');
  if (game.combo >= 2 && game.screen === 'play') {
    text(ctx, `Combo ×${game.combo}`, 1240, 656, '800 20px "Trebuchet MS", Verdana, sans-serif', t.combo, 'right');
  }
}

function drawFooter(now) {
  const t = theme();
  const y = 644;
  if (game.messageTimer > 0 && game.message) {
    text(ctx, game.message, W / 2, y + 6, '700 23px "Trebuchet MS", Verdana, sans-serif', t.ink);
  } else {
    text(ctx, 'Click a difference on either picture — both twins get ringed.',
      W / 2, y + 6, '600 20px "Trebuchet MS", Verdana, sans-serif', t.sub);
  }
  addButton(36, y + 28, 196, 44, `Hint ×${game.hintsLeft}  (−${HINT_COST})`,
    () => { if (game.useHint() >= 0) sfx.hint(); },
    { disabled: game.hintsLeft <= 0, fontSize: 18, pulse: game.timeLeft < 25 && game.hintsLeft > 0 });
  addButton(248, y + 28, 130, 44, game.screen === 'paused' ? 'Resume' : 'Pause',
    () => togglePause(), { fontSize: 18 });
  addButton(394, y + 28, 130, 44, 'Restart', () => { game.startScene(game.sceneIndex); sfx.click(); }, { fontSize: 18 });
  addButton(1048, y + 28, 196, 44, sfx.muted ? 'Sound: off' : 'Sound: on',
    () => { sfx.toggleMute(); }, { fontSize: 18 });
  // Keyboard hints live on the pause card, not under the pictures: the
  // footer stays one clear line and four buttons.
  void now;
}

function drawConfetti(now) {
  const t = now - clearAt;
  if (t < 0 || t > 4) return;
  const rnd = seeded(4242);
  const colors = ['#ffd94d', '#ff8fab', '#7bd3f7', '#4ade80', '#ffb703', '#c39bff'];
  for (let i = 0; i < 130; i++) {
    const x0 = rnd() * W;
    const speed = 90 + rnd() * 160;
    const y = ((rnd() * H + t * speed) % (H + 40)) - 20;
    const sway = Math.sin(now * 3 + i) * 16;
    ctx.save();
    ctx.translate(x0 + sway, y);
    ctx.rotate(now * (1 + rnd() * 2) + i);
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = Math.max(0, 1 - t / 4);
    ctx.fillRect(-5, -3, 10, 6);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function drawOverlayCard(title, lines, now) {
  ctx.fillStyle = 'rgba(13,22,48,0.62)';
  ctx.fillRect(0, 0, W, H);
  const cardW = 560;
  const cardH = 330;
  const x = (W - cardW) / 2;
  const y = (H - cardH) / 2 - 16;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#fffaf0';
  rr(ctx, x, y, cardW, cardH, 28);
  ctx.fill();
  ctx.restore();
  text(ctx, title, W / 2, y + 58, '800 42px "Trebuchet MS", Verdana, sans-serif', '#24365f');
  lines.forEach((ln, i) => {
    text(ctx, ln, W / 2, y + 112 + i * 34,
      `${i === 0 ? '700 24px' : '600 20px'} "Trebuchet MS", Verdana, sans-serif`,
      i === 0 ? '#e4572e' : '#4a5a78');
  });
  return { x, y, w: cardW, h: cardH };
}

function drawStars(cx, y, count, size = 26) {
  for (let i = 0; i < 3; i++) {
    star(ctx, cx + (i - 1) * (size * 2.3), y, size, i < count ? '#ffb703' : '#d8dee9');
  }
}

function drawTitle(now) {
  // Twin rings logo: two overlapping circles, one check, one question.
  const bob = Math.sin(now * 1.6) * 3;
  for (const [dx, ring] of [[-26, '#4ade80'], [26, '#ff8fab']]) {
    ctx.beginPath();
    ctx.arc(W / 2 + dx, 44 + bob, 21, 0, Math.PI * 2);
    ctx.strokeStyle = ring;
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  line(ctx, W / 2 - 34, 44 + bob, W / 2 - 28, 50 + bob, '#ffffff', 4);
  line(ctx, W / 2 - 28, 50 + bob, W / 2 - 18, 38 + bob, '#ffffff', 4);
  text(ctx, '?', W / 2 + 26, 45 + bob, '800 24px "Trebuchet MS", Verdana, sans-serif', '#ffffff');
  ctx.save();
  ctx.shadowColor = 'rgba(255,143,171,0.45)';
  ctx.shadowBlur = 26;
  const titleGrad = ctx.createLinearGradient(W / 2 - 300, 0, W / 2 + 300, 0);
  titleGrad.addColorStop(0, '#ffffff');
  titleGrad.addColorStop(0.55, '#ffe9c9');
  titleGrad.addColorStop(1, '#ffd94d');
  text(ctx, 'DOUBLE TAKE', W / 2, 104, '800 76px "Trebuchet MS", Verdana, sans-serif', titleGrad);
  ctx.restore();
  text(ctx, 'Two pictures. One is lying. Spot every difference.',
    W / 2, 150, '600 25px "Trebuchet MS", Verdana, sans-serif', '#ffd94d');

  // Live preview: the café twins with two differences already ringed.
  const previewScene = SCENES[1];
  const pw = 398;
  const ph = pw * PANEL_H / PANEL_W;
  [0, 1].forEach((side) => {
    const x = side === 0 ? 176 : W - 176 - pw;
    const y = 168;
    ctx.save();
    ctx.shadowColor = 'rgba(5,10,30,0.5)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#ffffff';
    rr(ctx, x - 6, y - 6, pw + 12, ph + 12, 18);
    ctx.fill();
    ctx.restore();
    ctx.save();
    rr(ctx, x, y, pw, ph, 13);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(pw / PANEL_W, ph / PANEL_H);
    previewScene.paint(ctx, side === 1);
    finishPanel(ctx, PANEL_W, PANEL_H, 1017);
    for (const i of [0, 3]) {
      const d = previewScene.diffs[i];
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 6;
      ctx.stroke();
    }
    ctx.restore();
  });
  text(ctx, 'vs', W / 2, 168 + ph / 2, '800 34px "Trebuchet MS", Verdana, sans-serif', '#ff8fab');

  text(ctx, '6 scenes · 5 to 10 differences each · wrong clicks cost 5 seconds · hints ring one for you',
    W / 2, 168 + ph + 36, '600 20px "Trebuchet MS", Verdana, sans-serif', '#a9c3e8');

  addButton(W / 2 - 150, 168 + ph + 56, 300, 56, 'Start spotting', () => {
    sfx.unlock();
    sfx.click();
    game.startGame(0);
    announce(`Scene 1: ${game.scene.name}. Find ${game.total} differences.`);
  }, { primary: true, fontSize: 26 });

  // Scene picker: jump into any picture.
  SCENES.forEach((s, i) => {
    const bw = 178;
    const x = W / 2 + (i - 2.5) * (bw + 12) - bw / 2;
    addButton(x, 168 + ph + 126, bw, 40, `${i + 1}. ${['Alpine Lake', 'Café Terrace', 'Autumn Park', 'Night Train', 'Greenhouse', 'Balloons'][i]}`, () => {
      sfx.unlock();
      sfx.click();
      game.startGame(i);
      announce(`${s.name}. Find ${s.diffs.length} differences.`);
    }, { fontSize: 16 });
  });
  if (game.best > 0) {
    text(ctx, `Best full run: ${game.best}`, W - 40, 36,
      '600 17px "Trebuchet MS", Verdana, sans-serif', '#7e97c4', 'right');
  }
  void now;
}

function togglePause() {
  if (game.screen === 'play') game.screen = 'paused';
  else if (game.screen === 'paused') game.screen = 'play';
}

function draw(now) {
  buttons = [];
  drawBackground(now);

  if (game.screen === 'title') {
    drawTitle(now);
  } else {
    const shaking = performance.now() < shakeUntil;
    const shakeX = shaking ? Math.sin(now * 70) * 6 : 0;
    drawHud(now);
    // Paused: the pictures hide, so a stopped clock can't be used to study them.
    if (game.screen !== 'paused') {
      drawPanel(0, now, shakeX);
      drawPanel(1, now, shakeX);
    }
    drawFooter(now);

    if (game.screen === 'paused') {
      const card = drawOverlayCard('Paused', [
        'Take a breath. The pictures will wait.',
        'Arrows + Enter guess · Tab switches picture',
        'H hint · P pause · R restart · M mute',
      ], now);
      addButton(W / 2 - 130, card.y + card.h - 92, 260, 56, 'Keep spotting',
        () => togglePause(), { primary: true, fontSize: 23 });
    } else if (game.screen === 'clear') {
      const card = drawOverlayCard(`${game.scene.name} — cleared!`, [
        `Time bonus +${game.lastBonus}${game.lastPerfect ? ' (perfect clear!)' : ''}`,
        `Score ${game.score} · ${game.misses} miss${game.misses === 1 ? '' : 'es'} · ${game.hintsUsed} hint${game.hintsUsed === 1 ? '' : 's'}`,
      ], now);
      drawStars(W / 2, card.y + 196, game.starsForScene());
      addButton(W / 2 - 150, card.y + card.h - 92, 300, 56,
        `Next: ${SCENES[game.sceneIndex + 1].name}`,
        () => { sfx.click(); game.startScene(game.sceneIndex + 1); },
        { primary: true, fontSize: 23 });
      drawConfetti(now);
    } else if (game.screen === 'over') {
      const card = drawOverlayCard('Out of time', [
        `${game.remaining} difference${game.remaining === 1 ? '' : 's'} stayed hidden in ${game.scene.name}.`,
        `Score ${game.score}`,
      ], now);
      addButton(W / 2 - 270, card.y + card.h - 92, 260, 56, 'Try this scene again',
        () => { sfx.click(); game.startScene(game.sceneIndex); }, { primary: true, fontSize: 21 });
      addButton(W / 2 + 10, card.y + card.h - 92, 260, 56, 'Back to title',
        () => { sfx.click(); game.screen = 'title'; }, { fontSize: 21 });
    } else if (game.screen === 'complete') {
      const totalStars = (game.sceneScores || []).reduce((a, b) => a + (b || 0), 0);
      const card = drawOverlayCard('Every picture solved!', [
        `Final score ${game.score} · ${totalStars} of 18 stars`,
        `Grade ${game.grade()}`,
        game.best > 0 ? `Best full run: ${game.best}` : '',
      ], now);
      drawStars(W / 2, card.y + 202, 3, 20);
      addButton(W / 2 - 270, card.y + card.h - 92, 260, 56, 'Play again',
        () => { sfx.click(); game.startGame(0); }, { primary: true, fontSize: 23 });
      addButton(W / 2 + 10, card.y + card.h - 92, 260, 56, 'Back to title',
        () => { sfx.click(); game.screen = 'title'; }, { fontSize: 23 });
      drawConfetti(now);
    }
  }

  for (const b of buttons) drawButton(b, now);
}

function guessAt(panel, x, y) {
  const before = game.screen;
  const result = game.guess(x, y);
  if (result === 'found') {
    sfx.find(game.combo);
    announce(game.message);
    if (game.screen !== before) {
      clearAt = performance.now() / 1000;
      sfx.clear();
    }
  } else if (result === 'miss' && before === 'play') {
    sfx.miss();
    shakeUntil = performance.now() + 280;
    announce(game.message);
    if (game.screen === 'over') sfx.gameOver();
  }
  void panel;
}

function toCanvasCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
  };
}

canvas.addEventListener('pointermove', (event) => {
  const { x, y } = toCanvasCoords(event);
  hover = null;
  PANELS.forEach((p, i) => {
    if (x >= p.x && x <= p.x + PANEL_W && y >= p.y && y <= p.y + PANEL_H) {
      hover = { panel: i, x: x - p.x, y: y - p.y };
    }
  });
});

canvas.addEventListener('pointerdown', (event) => {
  sfx.unlock();
  const { x, y } = toCanvasCoords(event);
  for (const b of buttons) {
    if (!b.disabled && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      b.action();
      return;
    }
  }
  if (game.screen !== 'play') return;
  PANELS.forEach((p, i) => {
    if (x >= p.x && x <= p.x + PANEL_W && y >= p.y && y <= p.y + PANEL_H) {
      cursor = { panel: i, x: x - p.x, y: y - p.y, shown: false };
      guessAt(i, x - p.x, y - p.y);
    }
  });
});

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) event.preventDefault();
  sfx.unlock();
  if (game.screen === 'title' && (key === 'Enter' || key === ' ')) {
    game.startGame(0);
    return;
  }
  if (key === 'm' || key === 'M') { sfx.toggleMute(); return; }
  if (key === 'p' || key === 'P' || key === 'Escape') { togglePause(); return; }
  if (game.screen === 'clear' && key === 'Enter') { game.startScene(game.sceneIndex + 1); return; }
  if ((game.screen === 'complete' || game.screen === 'over') && key === 'Enter') {
    game.startGame(game.screen === 'complete' ? 0 : game.sceneIndex);
    return;
  }
  if (game.screen !== 'play') return;
  const step = event.shiftKey ? 42 : 16;
  if (key.startsWith('Arrow')) {
    cursor.shown = true;
    if (key === 'ArrowLeft') cursor.x = Math.max(8, cursor.x - step);
    if (key === 'ArrowRight') cursor.x = Math.min(PANEL_W - 8, cursor.x + step);
    if (key === 'ArrowUp') cursor.y = Math.max(8, cursor.y - step);
    if (key === 'ArrowDown') cursor.y = Math.min(PANEL_H - 8, cursor.y + step);
  } else if (key === 'Tab') {
    event.preventDefault();
    cursor.panel = 1 - cursor.panel;
    cursor.shown = true;
  } else if (key === 'Enter' || key === ' ') {
    guessAt(cursor.panel, cursor.x, cursor.y);
  } else if (key === 'h' || key === 'H') {
    if (game.useHint() >= 0) sfx.hint();
  } else if (key === 'r' || key === 'R') {
    game.startScene(game.sceneIndex);
  }
});

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  const event = game.tick(dt);
  if (event === 'tick') sfx.tick();
  if (event === 'timeout') {
    sfx.gameOver();
    announce(`Out of time. ${game.remaining} differences stayed hidden.`);
  }
  draw(nowMs / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
