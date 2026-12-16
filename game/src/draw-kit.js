// draw-kit.js — small canvas painting helpers shared by every scene.
// Flat, soft-edged illustration style: gradients, gentle shadows, rounded shapes.

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 3, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// Deterministic pseudo-random stream so both twin panels get identical texture.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function cloud(ctx, x, y, scale, color = 'rgba(255,255,255,0.92)') {
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [-28, 6, 19], [28, 6, 21], [-8, -12, 20], [14, -9, 17]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  rr(ctx, x - 44 * scale, y - 2 * scale, 88 * scale, 20 * scale, 10 * scale);
  ctx.fill();
}

export function sun(ctx, x, y, r, core = '#ffd94d', glow = 'rgba(255,214,90,0.35)') {
  circle(ctx, x, y, r * 1.9, glow);
  circle(ctx, x, y, r * 1.35, 'rgba(255,224,120,0.45)');
  circle(ctx, x, y, r, core);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.45, 'rgba(255,255,255,0.35)');
}

export function pine(ctx, x, y, h, dark = '#1e6b4f', light = '#2e8b66') {
  ctx.fillStyle = '#6b4632';
  ctx.fillRect(x - h * 0.035, y - h * 0.16, h * 0.07, h * 0.16);
  const tiers = [[0.34, 0.16], [0.27, 0.42], [0.19, 0.66], [0.11, 0.86]];
  tiers.forEach(([halfW, base], i) => {
    poly(ctx, [
      [x - h * halfW, y - h * base],
      [x + h * halfW, y - h * base],
      [x, y - h * (base + 0.34)],
    ], i % 2 ? light : dark);
  });
}

export function roundTree(ctx, x, y, r, colors, trunk = '#7a4a2b') {
  ctx.fillStyle = trunk;
  rr(ctx, x - r * 0.09, y - r * 0.9, r * 0.18, r * 0.95, r * 0.08);
  ctx.fill();
  line(ctx, x, y - r * 0.75, x - r * 0.45, y - r * 1.15, trunk, r * 0.11);
  line(ctx, x, y - r * 0.8, x + r * 0.42, y - r * 1.2, trunk, r * 0.1);
  const blobs = [[0, -1.55, 0.78], [-0.62, -1.25, 0.55], [0.62, -1.28, 0.58], [-0.3, -1.85, 0.5], [0.34, -1.88, 0.52]];
  blobs.forEach(([dx, dy, br], i) => circle(ctx, x + dx * r, y + dy * r, br * r, colors[i % colors.length]));
}

export function bird(ctx, x, y, s, color = '#33506b') {
  ctx.beginPath();
  ctx.arc(x - s * 0.5, y, s * 0.55, Math.PI * 1.15, Math.PI * 1.95);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, s * 0.16);
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + s * 0.5, y, s * 0.55, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function flower(ctx, x, y, r, petal, center = '#ffd94d') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, petal);
  }
  circle(ctx, x, y, r * 0.5, center);
}

export function grassTufts(ctx, seed, y0, y1, w, color, count = 46) {
  const rnd = seeded(seed);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = 8 + rnd() * (w - 16);
    const y = y0 + rnd() * (y1 - y0);
    const h = 7 + rnd() * 9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 3, y - h * 0.6, x - 5, y - h);
    ctx.moveTo(x + 3, y);
    ctx.quadraticCurveTo(x + 4, y - h * 0.6, x + 7, y - h * 0.9);
    ctx.stroke();
  }
}

export function speckles(ctx, seed, x0, y0, x1, y1, color, count = 60, rMax = 2.6) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    circle(ctx, x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), 0.8 + rnd() * rMax, color);
  }
}

export function softShadow(ctx, x, y, rx, ry = rx * 0.22) {
  ellipse(ctx, x, y, rx, ry, 'rgba(30,30,60,0.16)');
}

export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function text(ctx, str, x, y, font, fill, align = 'center') {
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
