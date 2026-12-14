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
const clip = `${root}public/media/01-hero/vgx/intro-1440.mp4`;
const out = `${root}src/sections/01-hero/driver-outline.json`;

const MS = 1200;        // how much of the end of the clip to trace (covers the wordmark's entrance, 1050ms)
const EVERY = 4;        // one outline every 4 frames (the clip is 60fps)
const POINTS = 96;      // points per outline (even, so the lower half mirrors the upper)
const LEVEL = 17;       // brighter than this (0–255) counts as the driver; the background sits at 0–13
const PAD = 0.5;        // px (of W) added all round, so no hairline of the letters shows on the rim
const W = 1280, H = 720;
const CY = 359;         // the driver's middle, px of H: it turns on a vertical axis, camera level with it

// The intro clip is speed-ramped (encode-vgx.mjs): introSeconds at introFps, ending on the face-on frame
const fps = meta.introFps, total = Math.round(meta.introSeconds * meta.introFps);
const span = Math.floor(((MS / 1000) * fps) / EVERY) * EVERY;
const first = total - 1 - span;
const { stdout } = spawnSync('ffmpeg', ['-v', 'error', '-nostdin', '-i', clip,
  '-vf', `select='gte(n,${first})*not(mod(n-${first},${EVERY}))',scale=${W}:${H},gblur=0.7,format=gray`,
  '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 28 });
const count = Math.floor(stdout.length / (W * H));

// The lower half of the driver is almost as dark as the background (and the floor reflects it), so
// only the well-lit upper half is traced, then mirrored: seen level, the driver is the same shape
// above and below its middle. Each point is the outermost lit pixel on a ray from the middle, so
// the notches beside the side lugs are followed too.
const outlines = [];
for (let f = 0; f < count; f++) {
  const lit = (x, y) => stdout[f * W * H + Math.round(y) * W + Math.round(x)] > LEVEL;
  let lo = W, hi = 0;
  for (let y = H * 0.2 | 0; y < CY; y++) for (let x = W * 0.15 | 0; x < W * 0.85; x++) if (lit(x, y) && lit(x + 1, y) && lit(x + 2, y)) { lo = Math.min(lo, x); hi = Math.max(hi, x); }
  const cx = (lo + hi) / 2;
  const radius = (ang) => {
    const dx = Math.cos(ang), dy = -Math.sin(ang);
    for (let r = W * 0.35; r > 20; r -= 0.5) {
      if ([0, 1, 2, 3].every((k) => { const y = CY + dy * (r - k); return y > 1 && lit(cx + dx * (r - k), y); })) return r + PAD;
    }
    return 0;
  };
  const half = POINTS / 2, rs = Array.from({ length: half + 1 }, (_, i) => radius((i / half) * Math.PI));
  const poly = [];
  for (let i = 0; i < POINTS; i++) {
    const a = (i / POINTS) * Math.PI * 2, r = rs[i <= half ? i : POINTS - i];   // clockwise from the right, below first
    poly.push(`${(((cx + Math.cos(a) * r) / W) * 100).toFixed(2)}% ${(((CY + Math.sin(a) * r) / H) * 100).toFixed(2)}%`);
  }
  outlines.push(poly.join(', '));
}
writeFileSync(out, JSON.stringify({ ms: Math.round((span / fps) * 1000), outlines }, null, 1) + '\n');
console.log(`${outlines.length} outlines over the last ${Math.round((span / fps) * 1000)}ms, ${POINTS} points each`);
