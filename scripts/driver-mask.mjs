// Makes the matte that puts the hero's ADAMSON wordmark behind the driver.
//
//   node scripts/driver-mask.mjs        (after encode-vgx.mjs)
//
//   public/media/01-hero/driver-mask.png   a vertical sprite of 1280×720 alpha masks, one for every
//                                          STEP-th frame over the last WINDOW ms of the intro clip;
//                                          the last one is the face-on frame where the video rests.
//                                          Opaque = the wordmark shows, transparent = the driver.
//   src/sections/01-hero/driver-mask.json  how many masks and when each one starts in the clip.
//
// The wordmark fades in while the driver is still settling, so the page steps through the
// sprite on the clip's clock (motion.js) and the cut-out follows the driver.
//
// Each mask: the background is found by flooding in from the frame's edges across dark, smooth
// pixels. It stops at the driver (its dark frame is still brighter than the background, and its
// rim has a hard edge), so whatever the flood doesn't reach is the driver. Holes are filled, the
// shape is grown by 1px and the edge softened like the rendered edge in the video. Needs ffmpeg.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const meta = JSON.parse(readFileSync(`${root}src/sections/01-hero/vgx.json`, 'utf8'));
const clip = `${root}public/media/01-hero/vgx/intro-2160.mp4`;
// MASK_OUT=<dir> MASK_STEP=1 writes a one-mask-per-frame copy elsewhere, for checking
const png = process.env.MASK_OUT ? `${process.env.MASK_OUT}/driver-mask.png` : `${root}public/media/01-hero/driver-mask.png`;
const json = process.env.MASK_OUT ? `${process.env.MASK_OUT}/driver-mask.json` : `${root}src/sections/01-hero/driver-mask.json`;

const WINDOW = 1050;       // ms: the wordmark's entrance (22 masks × 720 stays under 16384px)
const STEP = Number(process.env.MASK_STEP) || 3;            // one mask every 3 frames (60fps clip → 20 a second)
const W = 1920, H = 1080;  // detection size
const OW = process.env.MASK_OUT ? 640 : 1280, OH = process.env.MASK_OUT ? 360 : 720; // mask size in the sprite (21 × 720 stays under the 16384px texture limit)
const EDGE = 5;            // a step in brightness bigger than this (0–255) stops the flood
const BG_MAX = 22;         // nor can it enter anything brighter: the background never goes above ~16
const GROW = 2;            // px added around the driver, so no wordmark shows through its rim
const FLOOR = 0.66;        // below this share of the height is the floor and reflection: left as background

const total = Math.round(meta.introSeconds * meta.introFps);    // frames in the intro clip
const last = total - 1, span = Math.floor(((WINDOW / 1000) * meta.introFps) / STEP) * STEP;
// Every frame of the window is matted; each sprite step is the union of the frames it is shown
// for, so the driver is covered on every frame, not just the ones the steps start on
const all = [];
for (let n = last - span; n <= last; n++) all.push(n);
const frames = all.filter((n) => (n - all[0]) % STEP === 0);

const sel = `between(n\\,${all[0]}\\,${last})`;
const raw = spawnSync('ffmpeg', ['-v', 'error', '-nostdin', '-i', clip, '-vf',
  `select='${sel}',scale=${W}:${H}:flags=lanczos,gblur=sigma=1.2,format=gray`,
  '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 28 }).stdout;
if (raw.length !== all.length * W * H) throw new Error(`expected ${all.length} frames, got ${raw.length / (W * H)}`);

const queue = new Int32Array(W * H);
function matte(gray) {
  // Flood the background from every edge pixel
  const bg = new Uint8Array(W * H);
  let qh = 0, qt = 0;
  const push = (i) => { if (!bg[i] && gray[i] <= BG_MAX) { bg[i] = 1; queue[qt++] = i; } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (qh < qt) {
    const i = queue[qh++], x = i % W, y = (i / W) | 0, v = gray[i];
    if (x > 0 && Math.abs(gray[i - 1] - v) < EDGE) push(i - 1);
    if (x < W - 1 && Math.abs(gray[i + 1] - v) < EDGE) push(i + 1);
    if (y > 0 && Math.abs(gray[i - W] - v) < EDGE) push(i - W);
    if (y < H - 1 && Math.abs(gray[i + W] - v) < EDGE) push(i + W);
  }
  // The biggest region the flood didn't reach is the driver
  const seen = new Uint8Array(W * H);
  let best = null;
  for (let s = 0; s < W * H; s++) {
    if (bg[s] || seen[s]) continue;
    const region = [];
    qh = qt = 0; queue[qt++] = s; seen[s] = 1;
    while (qh < qt) {
      const i = queue[qh++]; region.push(i);
      const x = i % W, y = (i / W) | 0;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
        if (j >= 0 && !bg[j] && !seen[j]) { seen[j] = 1; queue[qt++] = j; }
      }
    }
    if (!best || region.length > best.length) best = region;
  }
  const driver = new Uint8Array(W * H);
  for (const i of best) if (((i / W) | 0) < H * FLOOR) driver[i] = 1;
  // Fill holes, then grow
  const outside = new Uint8Array(W * H);
  qh = qt = 0;
  const pushO = (i) => { if (!outside[i] && !driver[i]) { outside[i] = 1; queue[qt++] = i; } };
  for (let x = 0; x < W; x++) { pushO(x); pushO((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { pushO(y * W); pushO(y * W + W - 1); }
  while (qh < qt) {
    const i = queue[qh++], x = i % W, y = (i / W) | 0;
    if (x > 0) pushO(i - 1); if (x < W - 1) pushO(i + 1); if (y > 0) pushO(i - W); if (y < H - 1) pushO(i + W);
  }
  const m = Buffer.alloc(W * H, 255);
  for (let i = 0; i < W * H; i++) if (!outside[i]) {
    const x = i % W, y = (i / W) | 0;
    for (let dy = -GROW; dy <= GROW; dy++) for (let dx = -GROW; dx <= GROW; dx++) {
      const xx = x + dx, yy = y + dy;
      if (xx >= 0 && xx < W && yy >= 0 && yy < H) m[yy * W + xx] = 0;
    }
  }
  return m;
}

const mattes = all.map((_, i) => matte(raw.subarray(i * W * H, (i + 1) * W * H)));
const stack = Buffer.concat(frames.map((start) => {
  const group = mattes.filter((_, i) => all[i] >= start && all[i] < start + STEP);
  const u = Buffer.from(group[0]);
  for (const g of group.slice(1)) for (let j = 0; j < u.length; j++) if (g[j] < u[j]) u[j] = g[j];
  return u;
}));
// Scale each mask down, soften the edge, stack them and turn grey into alpha
const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'gray', '-s', `${W}x${H}`, '-framerate', '1', '-i', '-',
  '-filter_complex', `[0:v]scale=${OW}:${OH}:flags=area,gblur=sigma=0.6,tile=1x${frames.length}[a];color=white:s=${OW}x${OH * frames.length}[c];[c][a]alphamerge,format=rgba`,
  '-frames:v', '1', png], { input: stack, maxBuffer: 1 << 28 });
if (r.status) throw new Error(r.stderr.toString());

const ms = (n) => Math.round((n / meta.introFps) * 1000);
writeFileSync(json, JSON.stringify({ count: frames.length, startsMs: frames.map(ms), clipMs: ms(total) }, null, 1) + '\n');
console.log(`${frames.length} masks (frames ${frames[0]}–${last}) → public/media/01-hero/driver-mask.png`);
