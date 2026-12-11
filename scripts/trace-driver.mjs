// Traces the driver's outline over the end of the hero's intro clip, so the ADAMSON wordmark
// can be cut away behind it as it settles face on. Run again after re-encoding the clip.
//
//   node scripts/trace-driver.mjs   → src/sections/01-hero/driver-outline.json
//
// Outlines are polygons in % of the 16:9 video frame, all with the same number of points so
// CSS can animate between them. Ported from adamson-poc.
import { spawnSync } from 'node:child_process';
import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const meta = JSON.parse(readFileSync(`${root}src/sections/01-hero/vgx.json`, 'utf8'));
const clip = `${root}public/media/01-hero/vgx/intro-1080.mp4`;
const out = `${root}src/sections/01-hero/driver-outline.json`;

const MS = 1500;        // how much of the end of the clip to trace (covers the hero's longest entrance)
const EVERY = 4;        // one outline every 4 frames (the clip is 60fps)
const POINTS = 48;      // points per outline
const LEVEL = 16;       // brighter than this (0–255) counts as the driver; the background sits at 0–13
const PAD = 0.6;        // grow each outline by this many % of the frame, so the cut clears the rim's glow
const W = 640, H = 360;

// The intro clip is speed-ramped (encode-vgx.mjs): introSeconds at introFps, ending on the face-on frame
const fps = meta.introFps, total = Math.round(meta.introSeconds * meta.introFps);
const span = Math.floor(((MS / 1000) * fps) / EVERY) * EVERY;
const first = total - 1 - span;
const { stdout } = spawnSync('ffmpeg', ['-v', 'error', '-nostdin', '-i', clip,
  '-vf', `select='gte(n,${first})*not(mod(n-${first},${EVERY}))',scale=${W}:${H},gblur=1.5,format=gray`,
  '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 28 });
const count = stdout.length / (W * H);

const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const hull = (p) => {
  p.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (q) => { const h = []; for (const x of q) { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], x) <= 0) h.pop(); h.push(x); } h.pop(); return h; };
  return [...half(p), ...half([...p].reverse())];
};
const ray = (h, cx, cy, ang) => {
  const dx = Math.cos(ang), dy = Math.sin(ang);
  for (let i = 0; i < h.length; i++) {
    const [x1, y1] = h[i], [x2, y2] = h[(i + 1) % h.length], ex = x2 - x1, ey = y2 - y1, d = dx * ey - dy * ex;
    if (Math.abs(d) < 1e-9) continue;
    const t = ((x1 - cx) * ey - (y1 - cy) * ex) / d, u = ((x1 - cx) * dy - (y1 - cy) * dx) / d;
    if (t > 0 && u >= 0 && u <= 1) return [cx + dx * (t + (PAD / 100) * W), cy + dy * (t + (PAD / 100) * W)];
  }
  return [cx, cy];
};

const outlines = [];
for (let f = 0; f < count; f++) {
  // Only the upper 70% of the frame: below that is the driver's reflection on the floor
  const px = [];
  let sx = 0, sy = 0;
  for (let y = 0; y < H * 0.7; y++) for (let x = W * 0.15 | 0; x < W * 0.85; x++) {
    if (stdout[f * W * H + y * W + x] > LEVEL) { px.push([x, y], [x + 1, y + 1]); sx += x; sy += y; }
  }
  const n = px.length / 2, cx = sx / n, cy = sy / n, h = hull(px), poly = [];
  for (let i = 0; i < POINTS; i++) {
    const [x, y] = ray(h, cx, cy, (i / POINTS) * Math.PI * 2);
    poly.push(`${((x / W) * 100).toFixed(1)}% ${((y / H) * 100).toFixed(1)}%`);
  }
  outlines.push(poly.join(', '));
}
writeFileSync(out, JSON.stringify({ ms: Math.round((span / fps) * 1000), outlines }, null, 1) + '\n');
console.log(`${outlines.length} outlines over the last ${Math.round((span / fps) * 1000)}ms, ${POINTS} points each`);
