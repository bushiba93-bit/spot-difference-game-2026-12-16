// scenes.js — six hand-painted twin pictures. Each painter draws the same
// scene twice; `right` flips exactly the listed differences, nothing else.
// Panel space is 580 x 520. Difference coordinates live in that space.

import {
  rr, circle, ellipse, poly, line, skyGradient, seeded, cloud, sun, pine,
  roundTree, bird, flower, grassTufts, speckles, softShadow, star, text,
  hangingPlant,
} from './draw-kit.js';

export const PANEL_W = 580;
export const PANEL_H = 520;

/* ---------------- 1 · Alpine Lake ---------------- */

function paintAlpineLake(ctx, right) {
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#7ec8f2'], [0.55, '#cdeffb'], [1, '#eafaf2']]);
  sun(ctx, 492, 76, 30);
  cloud(ctx, 120, 66, 0.9);
  cloud(ctx, 330, 48, 0.65, 'rgba(255,255,255,0.8)');
  bird(ctx, 250, 96, 13);
  bird(ctx, 292, 118, 10);

  // Far mountains
  poly(ctx, [[-20, 330], [150, 105], [320, 330]], '#5b84b8');
  poly(ctx, [[150, 105], [320, 330], [205, 330]], '#4a74a8');
  if (!right) {
    // Difference: snow cap on the main peak (left picture only).
    poly(ctx, [[118, 152], [150, 105], [184, 154], [166, 140], [150, 156], [134, 138]], '#ffffff');
  }
  poly(ctx, [[240, 330], [400, 160], [560, 330]], '#6f9cc9');
  poly(ctx, [[372, 196], [400, 160], [430, 198], [414, 186], [400, 200], [386, 184]], '#f4fbff');
  poly(ctx, [[430, 330], [540, 205], [610, 330]], '#87b4d6');

  // Lake
  const lake = ctx.createLinearGradient(0, 330, 0, 520);
  lake.addColorStop(0, '#57b6d9');
  lake.addColorStop(1, '#2e86b8');
  ctx.fillStyle = lake;
  ctx.fillRect(0, 330, PANEL_W, 190);
  speckles(ctx, 11, 10, 345, 570, 505, 'rgba(255,255,255,0.35)', 70, 2);
  const rnd = seeded(7);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = 16 + rnd() * 540;
    const y = 348 + rnd() * 155;
    const w = 14 + rnd() * 30;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 4, x + w, y);
    ctx.stroke();
  }
  // Mountain reflection shimmer
  poly(ctx, [[90, 332], [215, 332], [180, 430], [120, 430]], 'rgba(91,132,184,0.25)');

  // Left shore with pines
  poly(ctx, [[0, 520], [0, 372], [95, 352], [150, 400], [120, 520]], '#3f9e6e');
  pine(ctx, 42, 392, 118);
  pine(ctx, 84, 408, 92, '#256f52', '#35936d');
  grassTufts(ctx, 21, 420, 505, 130, '#2c7d55', 22);

  // Cabin on the right shore
  poly(ctx, [[368, 520], [392, 392], [580, 378], [580, 520]], '#46a874');
  grassTufts(ctx, 31, 440, 510, 580, '#2c7d55', 26);
  softShadow(ctx, 458, 392, 78);
  ctx.fillStyle = '#a9714b';
  rr(ctx, 402, 300, 112, 88, 6); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let i = 0; i < 4; i++) ctx.fillRect(402, 318 + i * 18, 112, 3);
  poly(ctx, [[390, 304], [458, 252], [526, 304]], '#8a4b3a');
  poly(ctx, [[390, 304], [458, 252], [470, 304]], '#9c5844');
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(486, 262, 16, 34);
  ellipse(ctx, 494, 248, 10, 7, 'rgba(255,255,255,0.75)');
  ellipse(ctx, 502, 232, 13, 9, 'rgba(255,255,255,0.55)');
  // Difference: cabin window glows on the left, dark on the right.
  ctx.fillStyle = right ? '#33475e' : '#ffd94d';
  rr(ctx, 432, 316, 40, 36, 5); ctx.fill();
  ctx.strokeStyle = '#6b4632';
  ctx.lineWidth = 4;
  rr(ctx, 432, 316, 40, 36, 5); ctx.stroke();
  line(ctx, 452, 316, 452, 352, '#6b4632', 3);
  line(ctx, 432, 334, 472, 334, '#6b4632', 3);
  ctx.fillStyle = '#6b4632';
  rr(ctx, 482, 330, 24, 58, 10); ctx.fill();
  circle(ctx, 500, 360, 3, '#ffd94d');
  flower(ctx, 416, 398, 7, '#ff8fab');
  flower(ctx, 438, 406, 6, '#ffffff');
  flower(ctx, 520, 402, 7, '#c39bff');

  pine(ctx, 384, 404, 96);
  if (!right) {
    // Difference: an extra pine beside the cabin (left picture only).
    pine(ctx, 528, 412, 132, '#1e6b4f', '#2e8b66');
  }

  // Sailboat
  softShadow(ctx, 190, 414, 62, 9);
  line(ctx, 188, 398, 188, 292, '#6b4632', 5);
  // Difference: sail colour — coral on the left, teal on the right.
  poly(ctx, [[196, 300], [196, 388], [252, 388]], right ? '#1fb6a6' : '#ff6b5e');
  poly(ctx, [[180, 312], [180, 388], [138, 388]], '#ffffff');
  poly(ctx, [[196, 300], [220, 344], [196, 388]], 'rgba(255,255,255,0.35)');
  poly(ctx, [[188, 292], [188, 276], [210, 284]], '#ffd94d');
  poly(ctx, [[128, 392], [258, 392], [238, 418], [148, 418]], '#8a4b3a');
  ctx.fillStyle = '#a9714b';
  ctx.fillRect(128, 392, 130, 8);

  // Ducks
  const duck = (x, y, s) => {
    ellipse(ctx, x, y, 20 * s, 12 * s, '#ffffff');
    circle(ctx, x + 16 * s, y - 11 * s, 9 * s, '#ffffff');
    poly(ctx, [[x + 23 * s, y - 12 * s], [x + 34 * s, y - 8 * s], [x + 23 * s, y - 5 * s]], '#ffb703');
    circle(ctx, x + 18 * s, y - 13 * s, 1.8 * s, '#22303f');
    poly(ctx, [[x - 18 * s, y - 4 * s], [x - 30 * s, y - 14 * s], [x - 12 * s, y + 2 * s]], '#e8f2f8');
    ellipse(ctx, x - 2 * s, y - 2 * s, 11 * s, 6 * s, '#dbeaf4');
  };
  duck(112, 466, 1);
  if (!right) duck(335, 448, 0.92); // Difference: second duck (left only).
}

/* ---------------- 2 · Café Terrace ---------------- */

function paintCafeTerrace(ctx, right) {
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#ffe9c9'], [0.6, '#fff4e0'], [1, '#ffe3c2']]);
  sun(ctx, 528, 58, 24);
  cloud(ctx, 90, 44, 0.6, 'rgba(255,255,255,0.85)');

  // Building facade: warm plaster, faint brick courses, tiled roof lip.
  const facade = ctx.createLinearGradient(0, 84, 0, 414);
  facade.addColorStop(0, '#f9e7c8');
  facade.addColorStop(1, '#f3d9ae');
  ctx.fillStyle = facade;
  ctx.fillRect(36, 84, 508, 330);
  ctx.strokeStyle = 'rgba(196,152,102,0.16)';
  ctx.lineWidth = 1.6;
  for (let y = 118; y < 414; y += 26) line(ctx, 36, y, 544, y, 'rgba(196,152,102,0.16)', 1.6);
  for (let row = 0; row < 12; row++) {
    const y = 92 + row * 26;
    for (let x = 60 + (row % 2) * 34; x < 544; x += 68) {
      line(ctx, x, y, x, y + 26, 'rgba(196,152,102,0.13)', 1.6);
    }
  }
  // Roof tiles along the top edge.
  for (let i = 0; i < 17; i++) {
    const x = 30 + i * 31;
    ctx.fillStyle = i % 2 ? '#c96f4a' : '#d97f52';
    ctx.beginPath();
    ctx.arc(x + 15, 92, 16, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(x - 1, 84, 32, 9);
  }
  ctx.fillStyle = 'rgba(120,70,40,0.18)';
  ctx.fillRect(36, 98, 508, 7);
  speckles(ctx, 41, 44, 110, 536, 400, 'rgba(190,150,100,0.18)', 50, 2);
  // Ivy creeping up both corners of the facade.
  const ivy = (baseX, seed) => {
    const rnd = seeded(seed);
    for (let i = 0; i < 26; i++) {
      const t = i / 26;
      const x = baseX + Math.sin(t * 9 + seed) * 13 + (rnd() - 0.5) * 16;
      const y = 410 - t * 300;
      circle(ctx, x, y, 6 + rnd() * 7, i % 3 ? 'rgba(63,158,110,0.75)' : 'rgba(53,147,109,0.8)');
    }
  };
  ivy(48, 11);
  ivy(532, 23);
  // Upper windows
  const windowUnit = (x, curtains) => {
    ctx.fillStyle = '#8a5a3b';
    rr(ctx, x, 112, 86, 104, 8); ctx.fill();
    ctx.fillStyle = '#bfe6f2';
    rr(ctx, x + 7, 119, 72, 90, 5); ctx.fill();
    poly(ctx, [[x + 14, 209], [x + 44, 119], [x + 62, 119], [x + 32, 209]], 'rgba(255,255,255,0.45)');
    if (curtains) {
      ctx.fillStyle = '#ff8fab';
      poly(ctx, [[x + 7, 119], [x + 34, 119], [x + 26, 209], [x + 7, 209]], '#ff8fab');
      poly(ctx, [[x + 79, 119], [x + 52, 119], [x + 60, 209], [x + 79, 209]], '#ff8fab');
      ctx.fillStyle = '#e56b8c';
      ctx.fillRect(x + 7, 119, 72, 10);
    }
    line(ctx, x + 43, 119, x + 43, 209, '#8a5a3b', 4);
    ctx.fillStyle = '#c96f4a';
    rr(ctx, x - 4, 216, 94, 20, 5); ctx.fill();
    flower(ctx, x + 16, 214, 7, '#ff6b5e');
    flower(ctx, x + 43, 210, 7, '#ffd94d');
    flower(ctx, x + 70, 214, 7, '#ff8fab');
  };
  windowUnit(196, true);
  // Difference: right window curtains open (left) vs closed (right) —
  // closed means the pink drapes meet in the middle.
  windowUnit(412, true);
  if (right) {
    ctx.fillStyle = '#ff8fab';
    rr(ctx, 419, 119, 72, 90, 5); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let i = 0; i < 5; i++) ctx.fillRect(428 + i * 14, 119, 5, 90);
    ctx.fillStyle = '#e56b8c';
    ctx.fillRect(419, 119, 72, 10);
  }

  // Hanging basket and a chalk menu board fill the wall between windows.
  hangingPlant(ctx, 347, 138, 1.05);
  ctx.save();
  ctx.shadowColor = 'rgba(90,55,30,0.35)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = '#8a5a3b';
  rr(ctx, 308, 196, 78, 40, 6); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#33544a';
  rr(ctx, 313, 201, 68, 30, 4); ctx.fill();
  text(ctx, 'MENU', 347, 209, '700 11px "Trebuchet MS", Verdana, sans-serif', '#ffe9c9');
  line(ctx, 322, 219, 356, 219, 'rgba(255,250,240,0.75)', 2.4);
  line(ctx, 322, 226, 366, 226, 'rgba(255,250,240,0.55)', 2.4);
  // Two wall lamps glow either side of the terrace.
  for (const lx of [160, 534]) {
    circle(ctx, lx, 196, 17, 'rgba(255,214,120,0.35)');
    line(ctx, lx, 178, lx, 188, '#6b4632', 3);
    poly(ctx, [[lx - 11, 196], [lx + 11, 196], [lx + 6, 186], [lx - 6, 186]], '#33506b');
    circle(ctx, lx, 199, 5.5, '#ffd94d');
  }

  // Hanging sign
  line(ctx, 66, 96, 66, 150, '#6b4632', 4);
  line(ctx, 66, 104, 128, 104, '#6b4632', 4);
  circle(ctx, 108, 140, 34, '#fffaf0');
  ctx.strokeStyle = '#8a5a3b';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(108, 140, 34, 0, Math.PI * 2); ctx.stroke();
  if (right) {
    // Difference: sign shows a star instead of a coffee cup.
    star(ctx, 108, 140, 19, '#ffb703');
  } else {
    ctx.fillStyle = '#c96f4a';
    rr(ctx, 92, 130, 30, 22, 4); ctx.fill();
    ctx.strokeStyle = '#c96f4a';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(126, 141, 8, -1.1, 1.1); ctx.stroke();
    line(ctx, 100, 122, 100, 114, '#b08968', 3);
    line(ctx, 112, 122, 112, 114, '#b08968', 3);
    ellipse(ctx, 107, 158, 20, 4, '#e5c39a');
  }

  // Awning with stripes and scalloped edge, shaded toward its hem.
  for (let i = 0; i < 10; i++) {
    const x = 56 + i * 47;
    const stripe = ctx.createLinearGradient(0, 238, 0, 312);
    if (i % 2) { stripe.addColorStop(0, '#fffdf6'); stripe.addColorStop(1, '#f3e2c4'); }
    else { stripe.addColorStop(0, '#f06a3c'); stripe.addColorStop(1, '#d94f26'); }
    ctx.fillStyle = stripe;
    poly(ctx, [[x, 238], [x + 47, 238], [x + 40, 292], [x + 7, 292]], stripe);
    ctx.beginPath();
    ctx.arc(x + 23.5, 292, 20, 0, Math.PI);
    ctx.fill();
    line(ctx, x + 7, 292, x, 238, 'rgba(120,60,30,0.18)', 1.6);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(56, 238, 470, 4);
  const awningShade = ctx.createLinearGradient(0, 300, 0, 336);
  awningShade.addColorStop(0, 'rgba(90,50,25,0.22)');
  awningShade.addColorStop(1, 'rgba(90,50,25,0)');
  ctx.fillStyle = awningShade;
  ctx.fillRect(56, 300, 470, 36);

  // String lights under the awning
  ctx.strokeStyle = 'rgba(107,70,50,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(70, 318);
  ctx.quadraticCurveTo(290, 352, 512, 318);
  ctx.stroke();
  const bulbColors = ['#ffd94d', '#ff8fab', '#7bd3f7', '#a7e08b', '#ffd94d', '#ff8fab', '#7bd3f7', '#a7e08b', '#ffd94d'];
  bulbColors.forEach((c, i) => {
    const t = i / (bulbColors.length - 1);
    const x = 84 + t * 414;
    const y = 322 + Math.sin(t * Math.PI) * 22;
    line(ctx, x, y - 4, x, y + 4, '#6b4632', 2);
    // Difference: the middle bulb is dark on the right picture.
    const dark = right && i === 4;
    if (!dark) circle(ctx, x, y + 11, 11, 'rgba(255,220,120,0.35)');
    circle(ctx, x, y + 11, 6.5, dark ? '#9a8f85' : c);
  });

  // Terrace floor
  const floor = ctx.createLinearGradient(0, 414, 0, PANEL_H);
  floor.addColorStop(0, '#eec9a2');
  floor.addColorStop(1, '#dfae7c');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 414, PANEL_W, 106);
  ctx.strokeStyle = 'rgba(160,110,70,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) line(ctx, i * 96 - 30, 520, i * 96 + 40, 414, 'rgba(160,110,70,0.35)', 2);
  line(ctx, 0, 452, 580, 452, 'rgba(160,110,70,0.35)', 2);
  line(ctx, 0, 488, 580, 488, 'rgba(160,110,70,0.35)', 2);

  // Tables and chairs
  const tableSet = (cx) => {
    softShadow(ctx, cx, 478, 74);
    // Bistro chairs: curved backs, slatted seats, splayed legs.
    for (const side of [-1, 1]) {
      const bx = cx + side * 80;
      ctx.strokeStyle = '#4a6a8a';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(bx, 398, 17, Math.PI * 0.95, Math.PI * 2.05);
      ctx.stroke();
      line(ctx, bx - 15, 404, bx - 13, 434, '#5b7a99', 5);
      line(ctx, bx + 15, 404, bx + 13, 434, '#5b7a99', 5);
      ctx.fillStyle = '#7fa6c9';
      rr(ctx, bx - 21, 430, 42, 9, 4); ctx.fill();
      line(ctx, bx - 16, 439, bx - 20, 472, '#4a6a8a', 5);
      line(ctx, bx + 16, 439, bx + 20, 472, '#4a6a8a', 5);
    }
    line(ctx, cx, 420, cx, 472, '#6b4632', 6);
    ellipse(ctx, cx, 476, 30, 7, '#6b4632');
    ellipse(ctx, cx, 414, 58, 15, '#ffffff');
    ellipse(ctx, cx, 410, 58, 15, '#fffaf0');
    ctx.strokeStyle = '#e5c39a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, 410, 58, 15, 0, 0, Math.PI * 2); ctx.stroke();
  };
  tableSet(168);
  tableSet(372);

  // Cups on the left table
  ctx.fillStyle = '#e4572e';
  rr(ctx, 140, 392, 20, 15, 3); ctx.fill();
  ctx.fillStyle = '#1fb6a6';
  rr(ctx, 182, 392, 20, 15, 3); ctx.fill();
  flower(ctx, 168, 388, 8, '#ff8fab');

  // Difference: croissant (left) vs cake slice (right) on the right table.
  ellipse(ctx, 372, 406, 26, 8, '#dbeaf4');
  if (right) {
    poly(ctx, [[356, 402], [388, 402], [372, 378]], '#ff8fab');
    poly(ctx, [[356, 402], [388, 402], [384, 394], [360, 394]], '#fffaf0');
    circle(ctx, 372, 376, 6, '#e4572e');
  } else {
    ellipse(ctx, 372, 398, 22, 11, '#e8a04c');
    ellipse(ctx, 358, 400, 10, 8, '#d98a35');
    ellipse(ctx, 386, 400, 10, 8, '#d98a35');
    ctx.strokeStyle = '#b96f24';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(372, 398, 12, 0.4, Math.PI - 0.4); ctx.stroke();
  }
  ctx.fillStyle = '#7a4a2b';
  rr(ctx, 408, 390, 18, 14, 3); ctx.fill();

  // Difference: cat asleep on the left chair (left picture only).
  if (!right) {
    ellipse(ctx, 100, 400, 30, 15, '#f4a259');
    circle(ctx, 124, 390, 14, '#f4a259');
    poly(ctx, [[114, 380], [116, 366], [126, 376]], '#f4a259');
    poly(ctx, [[128, 378], [136, 366], [138, 380]], '#f4a259');
    ctx.strokeStyle = '#d97f36';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(72, 402);
    ctx.quadraticCurveTo(54, 388, 62, 372);
    ctx.stroke();
    line(ctx, 118, 392, 124, 392, '#7a4a2b', 2.5);
    line(ctx, 130, 392, 136, 392, '#7a4a2b', 2.5);
    circle(ctx, 127, 397, 2.4, '#e56b8c');
  }

  // Planters
  const planter = (x, petal) => {
    softShadow(ctx, x + 30, 492, 42);
    poly(ctx, [[x, 446], [x + 60, 446], [x + 52, 490], [x + 8, 490]], '#c96f4a');
    ctx.fillStyle = '#a85638';
    ctx.fillRect(x - 3, 438, 66, 12);
    circle(ctx, x + 14, 428, 15, '#3f9e6e');
    circle(ctx, x + 32, 418, 17, '#46a874');
    circle(ctx, x + 48, 428, 14, '#35936d');
    flower(ctx, x + 16, 424, 8, petal);
    flower(ctx, x + 34, 414, 8, petal);
    flower(ctx, x + 48, 426, 7, petal);
  };
  planter(8, '#ff8fab');
  // Difference: right planter blooms pink (left) vs yellow (right).
  planter(492, right ? '#ffd94d' : '#ff8fab');
}

/* ---------------- 3 · Autumn Park ---------------- */

function paintAutumnPark(ctx, right) {
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#ffd9a0'], [0.55, '#ffeccb'], [1, '#fff6e3']]);
  sun(ctx, 70, 62, 26);
  cloud(ctx, 300, 56, 0.8, 'rgba(255,255,255,0.85)');
  bird(ctx, 470, 70, 11);

  // Distant tree line
  const farColors = ['#e8833a', '#d96f32', '#f0a24a', '#c95d2e'];
  for (let i = 0; i < 8; i++) {
    circle(ctx, 30 + i * 76, 268 - (i % 3) * 16, 46, farColors[i % 4]);
  }
  ctx.fillStyle = '#f2b25c';
  ctx.fillRect(0, 300, PANEL_W, 220);
  const ground = ctx.createLinearGradient(0, 300, 0, 520);
  ground.addColorStop(0, '#eaa54f');
  ground.addColorStop(1, '#d98a35');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 300, PANEL_W, 220);
  speckles(ctx, 53, 8, 316, 572, 512, 'rgba(160,90,30,0.30)', 90, 3);
  speckles(ctx, 59, 8, 316, 572, 512, 'rgba(255,220,150,0.5)', 60, 2.4);

  // Winding path
  poly(ctx, [[250, 520], [300, 400], [330, 330], [372, 330], [356, 405], [380, 520]], '#f7e3c3');
  speckles(ctx, 61, 270, 350, 370, 512, 'rgba(190,150,100,0.35)', 34, 2.4);

  // Big trees
  roundTree(ctx, 118, 392, 92, ['#e4572e', '#f07f3c', '#d96f32', '#f2a03d']);
  roundTree(ctx, 492, 386, 78, ['#d96f32', '#e8833a', '#c95d2e', '#f0a24a']);
  roundTree(ctx, 330, 352, 54, ['#f2a03d', '#e8833a', '#f7b955']);
  // Falling leaves
  const rnd = seeded(67);
  for (let i = 0; i < 30; i++) {
    const x = 20 + rnd() * 540;
    const y = 150 + rnd() * 300;
    ellipse(ctx, x, y, 5, 3, farColors[i % 4], rnd() * 3);
  }

  // Difference: squirrel on the left branch (left picture only).
  if (!right) {
    ellipse(ctx, 122, 222, 15, 19, '#b08968', -0.3);
    circle(ctx, 132, 200, 12, '#b08968');
    poly(ctx, [[124, 192], [126, 178], [134, 188]], '#b08968');
    poly(ctx, [[136, 190], [142, 178], [144, 192]], '#b08968');
    ctx.strokeStyle = '#8a6a4a';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(108, 236);
    ctx.quadraticCurveTo(78, 222, 84, 186);
    ctx.stroke();
    circle(ctx, 136, 198, 2.6, '#22303f');
    ellipse(ctx, 140, 208, 6, 4, '#e8d5c0');
    ellipse(ctx, 124, 226, 9, 13, '#e8d5c0', -0.3);
  }

  // Kite — Difference: orange (left) vs teal (right).
  ctx.strokeStyle = 'rgba(90,60,40,0.55)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(430, 128);
  ctx.quadraticCurveTo(392, 210, 356, 300);
  ctx.stroke();
  const kite = right ? '#1fb6a6' : '#ff7a45';
  poly(ctx, [[430, 52], [468, 96], [430, 140], [392, 96]], kite);
  poly(ctx, [[430, 52], [468, 96], [430, 96]], 'rgba(255,255,255,0.35)');
  poly(ctx, [[392, 96], [430, 140], [430, 96]], 'rgba(0,0,0,0.12)');
  line(ctx, 430, 140, 416, 178, 'rgba(90,60,40,0.7)', 2);
  poly(ctx, [[416, 152], [404, 146], [406, 160]], '#ffd94d');
  poly(ctx, [[412, 170], [400, 164], [402, 178]], '#ff8fab');

  // Lamp post — Difference: lit (left) vs dark (right).
  line(ctx, 522, 452, 522, 322, '#33506b', 7);
  poly(ctx, [[500, 452], [544, 452], [536, 432], [508, 432]], '#33506b');
  if (!right) circle(ctx, 522, 300, 30, 'rgba(255,220,120,0.45)');
  circle(ctx, 522, 300, 17, right ? '#c9d6df' : '#ffd94d');
  poly(ctx, [[500, 288], [544, 288], [522, 266]], '#33506b');
  circle(ctx, 522, 262, 5, '#33506b');

  // Bench with a book — Difference: book present (left) only.
  softShadow(ctx, 238, 452, 86);
  ctx.fillStyle = '#8a5a3b';
  rr(ctx, 168, 398, 140, 13, 6); ctx.fill();
  rr(ctx, 168, 420, 140, 13, 6); ctx.fill();
  ctx.fillStyle = '#a9714b';
  rr(ctx, 160, 436, 156, 13, 6); ctx.fill();
  ctx.fillStyle = '#33506b';
  ctx.fillRect(176, 449, 10, 26);
  ctx.fillRect(290, 449, 10, 26);
  if (!right) {
    ctx.fillStyle = '#2e86ab';
    rr(ctx, 238, 420, 36, 26, 3); ctx.fill();
    ctx.fillStyle = '#ffffff';
    rr(ctx, 243, 425, 26, 16, 2); ctx.fill();
    line(ctx, 256, 425, 256, 441, '#c9d6df', 2);
  }

  // Pond with ducks — Difference: second duck (left only).
  ellipse(ctx, 128, 484, 112, 34, '#7ec8e3');
  ellipse(ctx, 128, 480, 100, 28, '#9adcf2');
  speckles(ctx, 71, 40, 462, 216, 502, 'rgba(255,255,255,0.55)', 26, 2);
  const duck = (x, y, s) => {
    ellipse(ctx, x, y, 17 * s, 10 * s, '#ffffff');
    circle(ctx, x + 13 * s, y - 9 * s, 8 * s, '#ffffff');
    poly(ctx, [[x + 19 * s, y - 10 * s], [x + 29 * s, y - 6 * s], [x + 19 * s, y - 3 * s]], '#ffb703');
    circle(ctx, x + 15 * s, y - 11 * s, 1.7 * s, '#22303f');
  };
  duck(84, 482, 1);
  if (!right) duck(152, 470, 0.85);

  // Pumpkins — Difference: three (left) vs two (right).
  const pumpkin = (x, y, r) => {
    ellipse(ctx, x, y, r, r * 0.82, '#e8833a');
    ctx.strokeStyle = 'rgba(160,80,20,0.55)';
    ctx.lineWidth = 2.4;
    for (const f of [-0.55, 0, 0.55]) {
      ctx.beginPath();
      ctx.ellipse(x + f * r, y, r * 0.42, r * 0.8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#3f7d44';
    rr(ctx, x - 3, y - r * 0.95, 7, 11, 3); ctx.fill();
  };
  pumpkin(428, 478, 24);
  pumpkin(478, 488, 19);
  if (!right) pumpkin(452, 458, 20);

  // Mushrooms by the path — Difference: cluster present (left) only.
  if (!right) {
    const mushroom = (x, y, s) => {
      ctx.fillStyle = '#fff4e0';
      rr(ctx, x - 5 * s, y - 12 * s, 10 * s, 14 * s, 4 * s); ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y - 10 * s, 15 * s, Math.PI, 0);
      ctx.fillStyle = '#e4572e';
      ctx.fill();
      circle(ctx, x - 6 * s, y - 17 * s, 2.6 * s, '#ffffff');
      circle(ctx, x + 5 * s, y - 20 * s, 2.2 * s, '#ffffff');
    };
    mushroom(210, 472, 1);
    mushroom(238, 480, 0.7);
  }
}

/* ---------------- 4 · Night Train ---------------- */

function paintNightTrain(ctx, right) {
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#16264d'], [0.6, '#27407a'], [1, '#3a5a94']]);
  const rnd = seeded(83);
  for (let i = 0; i < 90; i++) {
    circle(ctx, rnd() * 580, rnd() * 300, 0.8 + rnd() * 1.7, `rgba(255,255,255,${0.35 + rnd() * 0.6})`);
  }
  star(ctx, 180, 60, 7, '#ffe9a8');
  star(ctx, 330, 96, 5, '#ffffff');

  // Moon — Difference: full (left) vs crescent (right).
  circle(ctx, 505, 76, 44, 'rgba(255,240,190,0.18)');
  circle(ctx, 505, 76, 30, '#f7ead0');
  if (right) circle(ctx, 520, 66, 26, '#1d3263');
  else {
    circle(ctx, 494, 66, 6, '#e8d9b8');
    circle(ctx, 514, 88, 4.5, '#e8d9b8');
    circle(ctx, 500, 92, 3.4, '#e8d9b8');
  }
  cloud(ctx, 120, 70, 0.75, 'rgba(70,95,150,0.85)');
  cloud(ctx, 380, 52, 0.55, 'rgba(70,95,150,0.7)');

  // Distant hills and pines
  poly(ctx, [[0, 300], [120, 218], [260, 300]], '#1d3263');
  poly(ctx, [[330, 300], [470, 228], [580, 300]], '#223a70');
  pine(ctx, 52, 306, 84, '#14264a', '#1c3560');
  pine(ctx, 548, 310, 92, '#14264a', '#1c3560');

  // Station clock — Difference: hands tell a different time.
  line(ctx, 105, 300, 105, 168, '#0f1e3d', 8);
  circle(ctx, 105, 132, 38, '#f7ead0');
  ctx.strokeStyle = '#0f1e3d';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(105, 132, 38, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 105 + Math.cos(a) * 30, 132 + Math.sin(a) * 30, 2.4, '#33506b');
  }
  const hourA = right ? -Math.PI / 2 + 2.4 : -Math.PI / 2 + 0.9;
  const minA = right ? -Math.PI / 2 + 5.2 : -Math.PI / 2 + 3.6;
  line(ctx, 105, 132, 105 + Math.cos(hourA) * 18, 132 + Math.sin(hourA) * 18, '#22303f', 5);
  line(ctx, 105, 132, 105 + Math.cos(minA) * 26, 132 + Math.sin(minA) * 26, '#22303f', 3.5);
  circle(ctx, 105, 132, 4, '#e4572e');

  // Steam — Difference: an extra puff (left only).
  ellipse(ctx, 128, 196, 20, 14, 'rgba(240,246,255,0.85)');
  ellipse(ctx, 104, 176, 26, 18, 'rgba(240,246,255,0.7)');
  if (!right) ellipse(ctx, 72, 152, 32, 22, 'rgba(240,246,255,0.55)');

  // Train body
  softShadow(ctx, 300, 404, 252, 16);
  ctx.fillStyle = '#2e86ab';
  rr(ctx, 58, 238, 452, 128, 20); ctx.fill();
  ctx.fillStyle = '#256f8f';
  rr(ctx, 58, 330, 452, 36, 16); ctx.fill();
  ctx.fillStyle = '#ffd94d';
  ctx.fillRect(58, 322, 452, 8);
  ctx.fillStyle = '#1d5a76';
  rr(ctx, 44, 224, 480, 26, 13); ctx.fill();
  // Locomotive nose and chimney
  ctx.fillStyle = '#e4572e';
  rr(ctx, 58, 268, 66, 98, 14); ctx.fill();
  ctx.fillStyle = '#22303f';
  rr(ctx, 104, 202, 26, 34, 5); ctx.fill();
  ctx.fillRect(96, 194, 42, 12);
  circle(ctx, 80, 300, 15, '#ffe9a8');
  circle(ctx, 80, 300, 22, 'rgba(255,233,168,0.30)');

  // Windows
  const winXs = [196, 276, 356, 436];
  winXs.forEach((x, i) => {
    ctx.fillStyle = '#ffe9a8';
    rr(ctx, x, 262, 58, 52, 9); ctx.fill();
    ctx.strokeStyle = '#1d5a76';
    ctx.lineWidth = 4;
    rr(ctx, x, 262, 58, 52, 9); ctx.stroke();
    if (i === 0 && !right) {
      // Difference: a passenger reads by the first window (left only).
      circle(ctx, x + 29, 292, 13, '#33506b');
      poly(ctx, [[x + 10, 314], [x + 48, 314], [x + 40, 300], [x + 18, 300]], '#33506b');
      ctx.fillStyle = '#e4572e';
      rr(ctx, x + 16, 300, 26, 15, 2); ctx.fill();
    }
    if (i === 1) {
      // A cat silhouette rides in the second window, both pictures.
      ellipse(ctx, x + 29, 304, 15, 9, '#22303f');
      circle(ctx, x + 40, 294, 8, '#22303f');
      poly(ctx, [[x + 34, 288], [x + 35, 279], [x + 41, 286]], '#22303f');
      poly(ctx, [[x + 43, 287], [x + 48, 279], [x + 48, 288]], '#22303f');
    }
    if (i === 2) {
      // Difference: poster in the third window — star (left) vs moon (right).
      if (right) {
        circle(ctx, x + 29, 288, 15, '#27407a');
        circle(ctx, x + 37, 282, 12, '#ffe9a8');
      } else star(ctx, x + 29, 288, 17, '#e4572e');
    }
    if (i === 3) {
      ctx.fillStyle = '#ff8fab';
      poly(ctx, [[x + 2, 264], [x + 20, 264], [x + 14, 314], [x + 2, 314]], '#ff8fab');
      poly(ctx, [[x + 56, 264], [x + 38, 264], [x + 44, 314], [x + 56, 314]], '#ff8fab');
    }
  });
  text(ctx, 'MOONLIGHT EXPRESS', 356, 352, '700 17px "Trebuchet MS", Verdana, sans-serif', '#dff2fb');

  // Wheels and track
  for (const x of [108, 180, 268, 356, 444]) {
    circle(ctx, x, 384, 21, '#22303f');
    circle(ctx, x, 384, 9, '#7fa6c9');
  }
  line(ctx, 0, 408, 580, 408, '#8fa8bf', 5);
  line(ctx, 0, 424, 580, 424, '#5b7a99', 5);
  for (let x = 12; x < 580; x += 42) ctx.fillStyle = '#3d2c20', ctx.fillRect(x, 410, 22, 12);

  // Platform
  ctx.fillStyle = '#4a5a78';
  ctx.fillRect(0, 436, PANEL_W, 84);
  ctx.fillStyle = '#5d7194';
  ctx.fillRect(0, 436, PANEL_W, 12);
  speckles(ctx, 89, 8, 456, 572, 512, 'rgba(255,255,255,0.16)', 50, 2.2);

  // Signal — Difference: green (left) vs red (right).
  line(ctx, 535, 436, 535, 282, '#0f1e3d', 7);
  ctx.fillStyle = '#0f1e3d';
  rr(ctx, 518, 216, 34, 66, 9); ctx.fill();
  circle(ctx, 535, 234, 10, right ? '#ff5a4e' : '#5a2e2e');
  if (right) circle(ctx, 535, 234, 17, 'rgba(255,90,78,0.30)');
  circle(ctx, 535, 262, 10, right ? '#23402e' : '#4ade80');
  if (!right) circle(ctx, 535, 262, 17, 'rgba(74,222,128,0.30)');

  // Suitcase — Difference: red (left) vs teal (right).
  softShadow(ctx, 150, 492, 44);
  ctx.fillStyle = right ? '#1fb6a6' : '#e4572e';
  rr(ctx, 112, 446, 76, 46, 9); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(132, 446, 9, 46);
  ctx.fillRect(159, 446, 9, 46);
  ctx.strokeStyle = '#6b4632';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(150, 446, 16, Math.PI, 0);
  ctx.stroke();
  star(ctx, 150, 469, 9, '#ffd94d');

  // Bench and lamp glow
  ctx.fillStyle = '#33506b';
  rr(ctx, 268, 466, 104, 11, 5); ctx.fill();
  rr(ctx, 268, 486, 104, 11, 5); ctx.fill();
  ctx.fillRect(280, 497, 9, 20);
  ctx.fillRect(352, 497, 9, 20);

  // Difference: station cat waits on the platform (left only).
  if (!right) {
    ellipse(ctx, 452, 478, 24, 13, '#22303f');
    circle(ctx, 472, 466, 12, '#22303f');
    poly(ctx, [[464, 458], [465, 445], [473, 454]], '#22303f');
    poly(ctx, [[476, 456], [483, 445], [484, 458]], '#22303f');
    circle(ctx, 468, 465, 2.2, '#ffd94d');
    circle(ctx, 477, 465, 2.2, '#ffd94d');
    ctx.strokeStyle = '#22303f';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(430, 480);
    ctx.quadraticCurveTo(412, 466, 420, 448);
    ctx.stroke();
  }
}

/* ---------------- 5 · Botanical Greenhouse ---------------- */

function paintGreenhouse(ctx, right) {
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#bde8d8'], [0.6, '#e2f6e9'], [1, '#f2fbf0']]);

  // Glass arch
  ctx.beginPath();
  ctx.moveTo(28, 520);
  ctx.lineTo(28, 220);
  ctx.quadraticCurveTo(28, 36, 290, 28);
  ctx.quadraticCurveTo(552, 36, 552, 220);
  ctx.lineTo(552, 520);
  ctx.closePath();
  const glass = ctx.createLinearGradient(0, 0, 0, 520);
  glass.addColorStop(0, 'rgba(190,235,225,0.55)');
  glass.addColorStop(1, 'rgba(225,248,232,0.25)');
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.strokeStyle = '#2e7d6b';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(46,125,107,0.55)';
  ctx.lineWidth = 4;
  for (const x of [118, 208, 290, 372, 462]) {
    ctx.beginPath();
    ctx.moveTo(x, 520);
    ctx.lineTo(x, x === 290 ? 30 : 74);
    ctx.stroke();
  }
  for (const y of [150, 262, 374]) {
    ctx.beginPath();
    ctx.moveTo(30, y);
    ctx.quadraticCurveTo(290, y - 34, 550, y);
    ctx.stroke();
  }
  poly(ctx, [[120, 470], [250, 60], [300, 60], [190, 470]], 'rgba(255,255,255,0.20)');
  poly(ctx, [[330, 470], [430, 90], [462, 90], [380, 470]], 'rgba(255,255,255,0.14)');

  // Sun through the glass, top right
  sun(ctx, 486, 84, 22);

  // Back foliage layers
  const leafColors = ['#2e8b66', '#3fae7c', '#57c48d', '#1e6b4f'];
  const rnd = seeded(97);
  for (let i = 0; i < 26; i++) {
    const x = 30 + rnd() * 520;
    const y = 300 + rnd() * 130;
    circle(ctx, x, y, 26 + rnd() * 34, leafColors[i % 4]);
  }
  ctx.fillStyle = '#2e8b66';
  ctx.fillRect(0, 430, PANEL_W, 90);
  const floor = ctx.createLinearGradient(0, 430, 0, 520);
  floor.addColorStop(0, '#8a6a4a');
  floor.addColorStop(1, '#6f5238');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 462, PANEL_W, 58);
  speckles(ctx, 101, 8, 468, 572, 514, 'rgba(255,230,190,0.25)', 44, 2.4);

  // Tall plants
  const tallPlant = (x, h, color) => {
    ctx.strokeStyle = '#1e6b4f';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.quadraticCurveTo(x + 8, 470 - h * 0.55, x, 470 - h);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const y = 462 - t * (h - 26);
      const side = i % 2 ? 1 : -1;
      ellipse(ctx, x + side * 26, y, 30, 13, color, side * -0.55);
    }
  };
  tallPlant(76, 250, '#3fae7c');
  tallPlant(508, 272, '#2e8b66');
  tallPlant(420, 190, '#57c48d');

  // Centre showpiece flower — Difference: deep pink (left) vs pale blush (right).
  line(ctx, 330, 470, 330, 366, '#1e6b4f', 7);
  ellipse(ctx, 302, 430, 30, 13, '#3fae7c', -0.5);
  ellipse(ctx, 360, 444, 30, 13, '#2e8b66', 0.5);
  flower(ctx, 330, 338, 34, right ? '#ffc7dd' : '#ff8fab', '#ffb703');
  flower(ctx, 288, 384, 17, '#c39bff');
  flower(ctx, 374, 392, 15, '#ffd94d');

  // Hanging baskets — Difference: middle basket missing on the right.
  const basket = (x, y) => {
    line(ctx, x, y - 62, x - 24, y, 'rgba(107,70,50,0.8)', 2.5);
    line(ctx, x, y - 62, x + 24, y, 'rgba(107,70,50,0.8)', 2.5);
    line(ctx, x, y - 62, x, y, 'rgba(107,70,50,0.8)', 2.5);
    poly(ctx, [[x - 30, y], [x + 30, y], [x + 20, y + 26], [x - 20, y + 26]], '#c96f4a');
    circle(ctx, x - 16, y - 6, 14, '#3fae7c');
    circle(ctx, x + 4, y - 12, 16, '#57c48d');
    circle(ctx, x + 20, y - 4, 12, '#2e8b66');
    flower(ctx, x - 8, y - 12, 7, '#ff8fab');
    flower(ctx, x + 14, y - 6, 6, '#ffd94d');
    ctx.strokeStyle = '#3fae7c';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(x - 24, y + 16);
    ctx.quadraticCurveTo(x - 34, y + 44, x - 26, y + 66);
    ctx.stroke();
    circle(ctx, x - 27, y + 52, 6, '#57c48d');
  };
  basket(150, 168);
  if (!right) basket(300, 138);
  else {
    line(ctx, 300, 76, 300, 108, 'rgba(107,70,50,0.8)', 2.5);
    circle(ctx, 300, 112, 5, '#8a6a4a');
  }
  basket(448, 178);

  // Butterflies — Difference: left one orange (left) vs purple (right).
  const butterfly = (x, y, color, s = 1) => {
    ellipse(ctx, x - 13 * s, y - 6 * s, 14 * s, 9 * s, color, -0.6);
    ellipse(ctx, x + 13 * s, y - 6 * s, 14 * s, 9 * s, color, 0.6);
    ellipse(ctx, x - 10 * s, y + 8 * s, 10 * s, 7 * s, color, 0.5);
    ellipse(ctx, x + 10 * s, y + 8 * s, 10 * s, 7 * s, color, -0.5);
    ellipse(ctx, x, y, 4 * s, 13 * s, '#33506b');
    line(ctx, x, y - 12 * s, x - 8 * s, y - 22 * s, '#33506b', 2);
    line(ctx, x, y - 12 * s, x + 8 * s, y - 22 * s, '#33506b', 2);
  };
  butterfly(148, 268, right ? '#9b6dd6' : '#ff9f43');
  butterfly(472, 292, '#4aa8d8', 0.85);

  // Difference: a songbird on the tall plant (left only).
  if (!right) {
    ellipse(ctx, 508, 196, 17, 12, '#4aa8d8', -0.35);
    circle(ctx, 522, 184, 10, '#4aa8d8');
    poly(ctx, [[530, 182], [542, 187], [530, 191]], '#ffb703');
    circle(ctx, 524, 182, 2.2, '#22303f');
    ellipse(ctx, 506, 198, 10, 6, '#2e86ab', -0.4);
    poly(ctx, [[492, 202], [476, 214], [494, 212]], '#2e86ab');
    ellipse(ctx, 518, 194, 8, 6, '#dff2fb');
  }

  // Pots along the floor
  const pot = (x, petal, striped = false) => {
    softShadow(ctx, x, 502, 38);
    poly(ctx, [[x - 30, 452], [x + 30, 452], [x + 23, 500], [x - 23, 500]], '#c96f4a');
    ctx.fillStyle = '#a85638';
    ctx.fillRect(x - 33, 444, 66, 13);
    if (striped) {
      ctx.fillStyle = '#fff4e0';
      ctx.fillRect(x - 27, 468, 54, 7);
      ctx.fillRect(x - 25, 484, 50, 7);
    }
    circle(ctx, x - 14, 434, 15, '#3fae7c');
    circle(ctx, x + 6, 424, 17, '#57c48d');
    circle(ctx, x + 20, 436, 13, '#2e8b66');
    flower(ctx, x - 8, 428, 8, petal);
    flower(ctx, x + 14, 420, 7, petal);
  };
  pot(168, '#ff8fab');
  // Difference: middle pot is striped (left) vs plain (right).
  pot(258, '#ffd94d', !right);
  pot(452, '#c39bff');

  // Difference: watering can by the left pots (left only).
  if (!right) {
    softShadow(ctx, 92, 500, 40);
    ctx.fillStyle = '#2e86ab';
    rr(ctx, 66, 452, 52, 42, 9); ctx.fill();
    poly(ctx, [[66, 462], [38, 440], [46, 430], [70, 448]], '#2e86ab');
    circle(ctx, 40, 434, 9, '#256f8f');
    ctx.strokeStyle = '#256f8f';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(92, 452, 20, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(118, 460);
    ctx.quadraticCurveTo(140, 470, 132, 492);
    ctx.stroke();
    flower(ctx, 92, 474, 8, '#ffd94d');
  }

  // Mushrooms — Difference: a third mushroom (left only).
  const mushroom = (x, y, s) => {
    ctx.fillStyle = '#fff4e0';
    rr(ctx, x - 5 * s, y - 12 * s, 10 * s, 14 * s, 4 * s); ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 10 * s, 15 * s, Math.PI, 0);
    ctx.fillStyle = '#e4572e';
    ctx.fill();
    circle(ctx, x - 6 * s, y - 17 * s, 2.6 * s, '#ffffff');
    circle(ctx, x + 5 * s, y - 20 * s, 2.2 * s, '#ffffff');
  };
  mushroom(528, 498, 1);
  mushroom(500, 504, 0.72);
  if (!right) mushroom(552, 506, 0.6);

  // Snail on a leaf — Difference: present (left) only.
  ellipse(ctx, 352, 492, 44, 13, '#3fae7c', -0.12);
  if (!right) {
    ellipse(ctx, 348, 484, 20, 8, '#f2d5a0');
    circle(ctx, 338, 472, 15, '#e8833a');
    ctx.strokeStyle = '#b96f24';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(338, 472, 9, 0.4, 5.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(338, 472, 4.5, 0.4, 5.6); ctx.stroke();
    line(ctx, 364, 478, 372, 464, '#f2d5a0', 3.5);
    line(ctx, 368, 480, 378, 468, '#f2d5a0', 3.5);
    circle(ctx, 372, 463, 3, '#33506b');
    circle(ctx, 379, 467, 3, '#33506b');
  }

  // Plant label — Difference: flower icon (left) vs leaf icon (right).
  line(ctx, 404, 500, 404, 468, '#8a6a4a', 4);
  ctx.fillStyle = '#fffaf0';
  rr(ctx, 380, 438, 48, 32, 5); ctx.fill();
  ctx.strokeStyle = '#c9b18c';
  ctx.lineWidth = 2.5;
  rr(ctx, 380, 438, 48, 32, 5); ctx.stroke();
  if (right) ellipse(ctx, 404, 454, 12, 7, '#3fae7c', -0.7);
  else flower(ctx, 404, 454, 10, '#ff8fab');
}

/* ---------------- 6 · Balloon Festival ---------------- */

function paintBalloonFestival(ctx, right) {
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#8ecdf0'], [0.55, '#cdeffb'], [0.8, '#ffe9c9'], [1, '#fff3da']]);
  sun(ctx, 66, 64, 27);
  // Difference: a cloud drifts by the sun (left) vs clear sky (right).
  if (!right) cloud(ctx, 128, 84, 0.8);
  cloud(ctx, 330, 52, 0.65, 'rgba(255,255,255,0.85)');

  // Birds — Difference: a second flock (left only).
  bird(ctx, 232, 66, 11);
  bird(ctx, 264, 84, 9);
  if (!right) {
    bird(ctx, 206, 96, 9);
    bird(ctx, 240, 112, 8);
    bird(ctx, 272, 104, 7);
  }

  const balloon = (x, y, r, colors, pattern) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = colors[0];
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    if (pattern === 'stripes') {
      for (let i = -2; i <= 2; i++) {
        ctx.fillStyle = colors[(i + 3) % colors.length];
        ellipse(ctx, x + i * r * 0.42, y, r * 0.24, r, ctx.fillStyle);
      }
    } else if (pattern === 'dots') {
      const rnd = seeded(Math.round(x + y));
      for (let i = 0; i < 26; i++) {
        circle(ctx, x - r + rnd() * r * 2, y - r + rnd() * r * 2, r * (0.09 + rnd() * 0.1), colors[1 + (i % (colors.length - 1))]);
      }
    } else {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(x - r, y - r + i * r * 0.52, r * 2, r * 0.27);
      }
    }
    ellipse(ctx, x - r * 0.38, y - r * 0.42, r * 0.3, r * 0.18, 'rgba(255,255,255,0.45)', -0.6);
    ctx.restore();
    ctx.strokeStyle = 'rgba(60,60,90,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    // Ropes and basket
    line(ctx, x - r * 0.55, y + r * 0.82, x - 13, y + r + 26, 'rgba(107,70,50,0.85)', 2.5);
    line(ctx, x + r * 0.55, y + r * 0.82, x + 13, y + r + 26, 'rgba(107,70,50,0.85)', 2.5);
    ctx.fillStyle = '#a9714b';
    rr(ctx, x - 16, y + r + 24, 32, 24, 5); ctx.fill();
    ctx.fillStyle = '#8a5a3b';
    ctx.fillRect(x - 16, y + r + 32, 32, 4);
    ctx.fillRect(x - 16, y + r + 41, 32, 4);
  };

  // Difference: one stripe of the big balloon turns teal (right).
  balloon(158, 152, 66,
    right ? ['#ff6b5e', '#ffd94d', '#fffaf0', '#1fb6a6'] : ['#ff6b5e', '#ffd94d', '#fffaf0', '#ff8fab'],
    'stripes');
  // Difference: flag on the big balloon's basket — teal (left) vs absent (right).
  if (!right) {
    line(ctx, 174, 242, 174, 216, '#6b4632', 3);
    poly(ctx, [[174, 216], [196, 222], [174, 230]], '#1fb6a6');
  }
  // Difference: the middle balloon's lowest band turns purple (right).
  balloon(352, 196, 50,
    right ? ['#1fb6a6', '#7bd3f7', '#fffaf0', '#9b6dd6'] : ['#1fb6a6', '#7bd3f7', '#fffaf0', '#1fb6a6'],
    'bands');
  // Difference: small balloon on the right (left only).
  if (!right) balloon(478, 104, 36, ['#ffb703', '#ff8fab', '#fffaf0'], 'stripes');
  balloon(508, 252, 30, ['#4aa8d8', '#a7e08b', '#fffaf0'], 'dots');

  // Hills
  poly(ctx, [[0, 520], [0, 392], [170, 352], [360, 396], [580, 368], [580, 520]], '#57b06e');
  poly(ctx, [[0, 520], [0, 448], [220, 414], [440, 452], [580, 430], [580, 520]], '#3f9e6e');
  grassTufts(ctx, 103, 440, 512, 580, '#2c7d55', 52);
  const rnd = seeded(107);
  for (let i = 0; i < 34; i++) {
    flower(ctx, 14 + rnd() * 552, 428 + rnd() * 82, 4.5 + rnd() * 3, ['#ff8fab', '#ffd94d', '#ffffff', '#c39bff'][i % 4]);
  }

  // Cottage with chimney — Difference: smoke curls (left) vs none (right).
  softShadow(ctx, 96, 468, 58);
  ctx.fillStyle = '#fff4e0';
  rr(ctx, 52, 408, 88, 56, 6); ctx.fill();
  poly(ctx, [[42, 412], [96, 368], [150, 412]], '#e4572e');
  ctx.fillStyle = '#8a5a3b';
  ctx.fillRect(118, 376, 15, 30);
  if (!right) {
    ellipse(ctx, 128, 362, 10, 7, 'rgba(255,255,255,0.9)');
    ellipse(ctx, 138, 344, 14, 9, 'rgba(255,255,255,0.7)');
    ellipse(ctx, 152, 324, 18, 11, 'rgba(255,255,255,0.5)');
  }
  ctx.fillStyle = '#ffd94d';
  rr(ctx, 66, 424, 24, 22, 4); ctx.fill();
  ctx.strokeStyle = '#8a5a3b';
  ctx.lineWidth = 3;
  rr(ctx, 66, 424, 24, 22, 4); ctx.stroke();
  ctx.fillStyle = '#6b4632';
  rr(ctx, 104, 426, 22, 38, 9); ctx.fill();
  circle(ctx, 121, 446, 2.6, '#ffd94d');

  // Apple tree — Difference: apples on the tree (left) vs bare (right).
  roundTree(ctx, 492, 478, 62, ['#2e8b66', '#3fae7c', '#57c48d']);
  if (!right) {
    for (const [dx, dy] of [[-30, -108], [8, -128], [34, -96], [-8, -88], [22, -118], [-38, -82]]) {
      circle(ctx, 492 + dx, 478 + dy, 7, '#ff5a4e');
      circle(ctx, 490 + dx, 476 + dy, 2.2, 'rgba(255,255,255,0.6)');
    }
  }

  // Bunting between poles — Difference: middle flag colour.
  line(ctx, 196, 486, 196, 366, '#6b4632', 5);
  line(ctx, 428, 486, 428, 366, '#6b4632', 5);
  ctx.strokeStyle = 'rgba(107,70,50,0.75)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(196, 370);
  ctx.quadraticCurveTo(312, 420, 428, 370);
  ctx.stroke();
  const flagColors = ['#ff6b5e', '#ffd94d', '#1fb6a6', '#ff8fab', '#7bd3f7', '#ffb703', '#a7e08b'];
  flagColors.forEach((c, i) => {
    const t = (i + 0.5) / flagColors.length;
    const x = 196 + t * 232;
    const y = 370 + Math.sin(t * Math.PI) * 42;
    // Difference: the centre flag is pink (left) vs navy (right).
    const fill = i === 3 && right ? '#27407a' : c;
    poly(ctx, [[x - 13, y], [x + 13, y], [x, y + 26]], fill);
  });

  // Picnic blanket — Difference: cake (left) vs watermelon (right).
  poly(ctx, [[252, 502], [306, 472], [366, 502], [312, 520]], '#ff8fab');
  poly(ctx, [[272, 500], [310, 480], [346, 500], [312, 514]], '#fffaf0');
  if (right) {
    ctx.beginPath();
    ctx.arc(310, 492, 20, 0, Math.PI);
    ctx.fillStyle = '#2e8b66';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(310, 492, 16, 0, Math.PI);
    ctx.fillStyle = '#ff6b7a';
    ctx.fill();
    for (const dx of [-9, 0, 9]) circle(ctx, 310 + dx, 500, 1.8, '#33506b');
  } else {
    ctx.fillStyle = '#fffaf0';
    rr(ctx, 290, 478, 40, 20, 4); ctx.fill();
    ctx.fillStyle = '#ff8fab';
    rr(ctx, 290, 478, 40, 8, 4); ctx.fill();
    circle(ctx, 300, 474, 5, '#e4572e');
    circle(ctx, 312, 471, 5, '#e4572e');
    circle(ctx, 322, 474, 5, '#e4572e');
  }

  // A dog watching the balloons, in both pictures.
  {
    softShadow(ctx, 196, 502, 34);
    ellipse(ctx, 192, 484, 26, 15, '#f4a259');
    circle(ctx, 216, 470, 14, '#f4a259');
    ellipse(ctx, 208, 462, 7, 12, '#d97f36', 0.4);
    ellipse(ctx, 228, 476, 9, 6, '#f7c08a');
    circle(ctx, 235, 473, 3, '#22303f');
    circle(ctx, 220, 467, 2.6, '#22303f');
    ctx.strokeStyle = '#d97f36';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(168, 478);
    ctx.quadraticCurveTo(150, 464, 156, 446);
    ctx.stroke();
    ctx.fillStyle = '#f4a259';
    rr(ctx, 176, 492, 9, 16, 4); ctx.fill();
    rr(ctx, 202, 492, 9, 16, 4); ctx.fill();
    ctx.fillStyle = '#e4572e';
    ctx.fillRect(204, 478, 16, 6);
  }
}

/* ---------------- Scene catalogue ---------------- */

export const SCENES = [
  {
    id: 'alpine-lake', name: 'Alpine Lake', time: 90, paint: paintAlpineLake,
    diffs: [
      { x: 150, y: 128, r: 44, label: 'the snow cap' },
      { x: 196, y: 352, r: 46, label: 'the sail colour' },
      { x: 335, y: 448, r: 40, label: 'the second duck' },
      { x: 452, y: 334, r: 40, label: 'the cabin window' },
      { x: 528, y: 372, r: 44, label: 'the extra pine' },
    ],
  },
  {
    id: 'cafe-terrace', name: 'Café Terrace', time: 100, paint: paintCafeTerrace,
    diffs: [
      { x: 108, y: 140, r: 42, label: 'the hanging sign' },
      { x: 455, y: 164, r: 46, label: 'the curtains' },
      { x: 291, y: 355, r: 34, label: 'the dark bulb' },
      { x: 100, y: 394, r: 44, label: 'the sleeping cat' },
      { x: 372, y: 394, r: 40, label: 'the plate on the table' },
      { x: 522, y: 428, r: 42, label: 'the planter blooms' },
    ],
  },
  {
    id: 'autumn-park', name: 'Autumn Park', time: 115, paint: paintAutumnPark,
    diffs: [
      { x: 430, y: 96, r: 46, label: 'the kite colour' },
      { x: 112, y: 208, r: 42, label: 'the squirrel' },
      { x: 522, y: 300, r: 40, label: 'the park lamp' },
      { x: 256, y: 433, r: 38, label: 'the book on the bench' },
      { x: 152, y: 470, r: 38, label: 'the second duck' },
      { x: 452, y: 458, r: 38, label: 'the third pumpkin' },
      { x: 218, y: 462, r: 38, label: 'the mushrooms' },
    ],
  },
  {
    id: 'night-train', name: 'Night Train', time: 125, paint: paintNightTrain,
    diffs: [
      { x: 505, y: 76, r: 42, label: 'the moon' },
      { x: 105, y: 132, r: 44, label: 'the station clock' },
      { x: 92, y: 168, r: 42, label: 'the steam puff' },
      { x: 225, y: 288, r: 40, label: 'the reading passenger' },
      { x: 385, y: 288, r: 40, label: 'the window poster' },
      { x: 535, y: 248, r: 38, label: 'the signal light' },
      { x: 150, y: 466, r: 42, label: 'the suitcase colour' },
      { x: 452, y: 468, r: 42, label: 'the station cat' },
    ],
  },
  {
    id: 'greenhouse', name: 'Botanical Greenhouse', time: 140, paint: paintGreenhouse,
    diffs: [
      { x: 300, y: 140, r: 44, label: 'the hanging basket' },
      { x: 148, y: 268, r: 40, label: 'the butterfly colour' },
      { x: 508, y: 192, r: 40, label: 'the songbird' },
      { x: 330, y: 338, r: 44, label: 'the showpiece flower' },
      { x: 84, y: 466, r: 44, label: 'the watering can' },
      { x: 258, y: 472, r: 42, label: 'the striped pot' },
      { x: 404, y: 454, r: 36, label: 'the plant label' },
      { x: 344, y: 478, r: 40, label: 'the snail' },
      { x: 534, y: 494, r: 36, label: 'the third mushroom' },
    ],
  },
  {
    id: 'balloon-festival', name: 'Balloon Festival', time: 150, paint: paintBalloonFestival,
    diffs: [
      { x: 128, y: 84, r: 44, label: 'the cloud by the sun' },
      { x: 238, y: 100, r: 42, label: 'the second flock' },
      { x: 158, y: 152, r: 62, label: 'the big balloon stripe' },
      { x: 478, y: 104, r: 44, label: 'the small balloon' },
      { x: 352, y: 196, r: 54, label: 'the middle balloon band' },
      { x: 182, y: 228, r: 36, label: 'the basket flag' },
      { x: 134, y: 350, r: 42, label: 'the chimney smoke' },
      { x: 312, y: 414, r: 36, label: 'the centre bunting flag' },
      { x: 492, y: 382, r: 50, label: 'the apples' },
      { x: 310, y: 488, r: 40, label: 'the picnic treat' },
    ],
  },
];
