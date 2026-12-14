// Cuts the VGx animation (the 4K "Trim A" master) into the hero's video files.
//
//   node scripts/encode-vgx.mjs "/path/to/VGx Animation - 20260524 - Trim A.mp4"
//
// Output in public/media/01-hero/vgx/, one set per size (2160 = 4K, 1440, 1080):
//   intro-<size>.mp4   frames 0 → FACE with a speed ramp baked in (RAMP below), at 60fps. Played
//                      once by the preloader: it rushes in and winds down as the driver settles.
//   scrub-<size>.mp4   FACE → the end, driven by scroll. A keyframe every GOP frames and
//                      no B-frames, so any frame can be shown at once while scrolling.
//   poster.jpg         the FACE frame: the last of the intro and the first of the scrub.
// and src/sections/01-hero/vgx.json with the numbers the section needs.
//
// The page picks the smallest size at least as wide as the video is drawn on screen,
// in device pixels. Needs ffmpeg.

import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'public/media/01-hero/vgx');
const src = process.argv[2];
if (!src) { console.error('Usage: node scripts/encode-vgx.mjs <master.mp4>'); process.exit(1); }
mkdirSync(out, { recursive: true });

// ── The cut ───────────────────────────────────────────────────────────────────────────────
// FACE: the driver has finished turning and faces the camera (most symmetric frame), before
// the second driver drops in from the top at frame 321. 310 = 10.33s at 30fps.
const FACE = 310;
const GOP = 4;          // scrub keyframe spacing: lower seeks faster, higher is smaller

// ── The ramp ──────────────────────────────────────────────────────────────────────────────
// `ease` maps intro progress (0..1) to how far through frames 0 → FACE we are, in two parts:
//   rush    the first 1.2s runs through the first 84% of the frames (about 7× speed on average),
//           so visitors reach the hero, and can scroll, sooner;
//   settle  the last 1.6s is the end of the original 4.8s ramp (adamson-poc), unchanged, winding
//           down to under half speed. The hero text and the driver outline are timed to it.
// The rush leaves at exactly the settle's starting speed, so the join doesn't show.
const RUSH = 1.2, SETTLE = 1.6;      // seconds
const RAMP_SECONDS = RUSH + SETTLE;
const OUT_FPS = 60;
const FULL = 4.8, TAIL = 0.2;        // the original ramp: its length, and speed at the end (0 = stops dead)
const slow = (u) => TAIL * u + (1 - TAIL) * (1 - (1 - u) ** 2);
const JOIN = 1 - SETTLE / FULL, P = slow(JOIN);
const M1 = ((TAIL + 2 * (1 - TAIL) * (1 - JOIN)) / FULL) * RUSH, M0 = 2 * P;   // speed at the join / at the start
const ease = (x) => {
  const t = x * RAMP_SECONDS;
  if (t >= RUSH) return slow(JOIN + (t - RUSH) / FULL);
  const u = t / RUSH;                // cubic from 0 to P with those two speeds
  return M0 * (u ** 3 - 2 * u ** 2 + u) + P * (3 * u ** 2 - 2 * u ** 3) + M1 * (u ** 3 - u ** 2);
};

const SIZES = [
  { h: 2160, crf: 17 },
  { h: 1440, crf: 18 },
  { h: 1080, crf: 19 },
];

const COLOR = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
// aq-mode 3 spends more bits in the dark, where this animation lives and where banding shows
const x264 = (crf) => ['-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', String(crf), '-aq-mode', '3', '-x264-params', 'colorprim=bt709:transfer=bt709:colormatrix=bt709', '-pix_fmt', 'yuv420p', ...COLOR, '-movflags', '+faststart', '-an'];

const ff = (args) => {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-nostdin', '-y', ...args], { stdio: 'inherit' });
  if (r.status) throw new Error(`ffmpeg failed: ${args.join(' ')}`);
};
const probe = (file, entries) => JSON.parse(spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', entries, '-of', 'json', file]).stdout);
const mb = (f) => (statSync(join(out, f)).size / 1e6).toFixed(1);

const info = probe(src, 'stream=width,height,r_frame_rate,nb_frames').streams[0];
const [num, den] = info.r_frame_rate.split('/').map(Number);
const fps = num / den, frames = Number(info.nb_frames);
console.log(`master ${info.width}×${info.height} ${fps}fps ${frames} frames; face-on at ${FACE} (${(FACE / fps).toFixed(2)}s)`);

// ── Intro: ramped once at full resolution, then fed to one encoder per size ───────────────
// Each output frame blends the stretch of source frames it stands for: that smooths the uneven
// steps and adds a touch of motion blur where it moves fast. The last frame is FACE untouched,
// so it matches the scrub's first frame exactly.
async function intro() {
  const W = info.width, H = info.height, size = (W * H * 3) / 2;   // yuv420p
  const dec = spawn('ffmpeg', ['-v', 'error', '-nostdin', '-i', src, '-map', '0:v:0', '-fps_mode', 'passthrough',
    '-frames:v', String(FACE + 1), '-pix_fmt', 'yuv420p', '-f', 'rawvideo', '-'], { stdio: ['ignore', 'pipe', 'inherit'] });
  const encs = SIZES.map(({ h, crf }) => {
    const w = Math.round((h * 16) / 9);
    const p = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', `${W}x${H}`, '-r', String(OUT_FPS),
      '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-i', '-',
      ...(h === H ? [] : ['-vf', `scale=${w}:${h}:flags=lanczos`]), ...x264(crf), join(out, `intro-${h}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    return p;
  });

  const frames = new Map();
  let have = 0, left = Buffer.alloc(0), done = false;
  const it = dec.stdout[Symbol.asyncIterator]();
  const need = async (i) => {
    while (have <= i && !done) {
      const r = await it.next();
      if (r.done) { done = true; break; }
      left = left.length ? Buffer.concat([left, r.value]) : r.value;
      while (left.length >= size) { frames.set(have++, Buffer.from(left.subarray(0, size))); left = left.subarray(size); }
    }
  };

  const span = FACE, total = Math.round(RAMP_SECONDS * OUT_FPS);
  const at = (k) => span * ease(Math.min(1, Math.max(0, k / (total - 1))));
  const acc = new Float32Array(size);
  for (let k = 0; k < total; k++) {
    const pos = at(k);
    const radius = k === total - 1 ? 1e-6 : Math.max(1, (at(k + 1) - at(k - 1)) / 2);
    const lo = Math.max(0, Math.ceil(pos - radius)), hi = Math.min(span, Math.floor(pos + radius));
    await need(hi);
    const parts = [];
    let sum = 0;
    for (let i = lo; i <= hi; i++) { const wgt = 1 - Math.abs(i - pos) / radius; if (wgt > 1e-3 && frames.has(i)) { parts.push([frames.get(i), wgt]); sum += wgt; } }
    if (!parts.length) { const i = Math.round(pos); await need(i); parts.push([frames.get(i), 1]); sum = 1; }
    let buf;
    if (parts.length === 1) buf = parts[0][0];
    else {
      acc.fill(0.5);
      for (const [f, wgt] of parts) { const g = wgt / sum; for (let j = 0; j < size; j++) acc[j] += f[j] * g; }
      buf = Buffer.allocUnsafe(size);
      for (let j = 0; j < size; j++) buf[j] = acc[j];
    }
    await Promise.all(encs.map((e) => (e.stdin.write(buf) ? null : once(e.stdin, 'drain'))));
    for (const i of frames.keys()) if (i < lo - 2) frames.delete(i);
    if (k % 30 === 0) process.stdout.write(`\rintro frame ${k + 1}/${total}`);
  }
  encs.forEach((e) => e.stdin.end());
  await Promise.all(encs.map((e) => once(e, 'exit')));
  dec.kill();
  process.stdout.write('\n');
  return total;
}

const introFrames = await intro();

const files = [];
for (const { h, crf } of SIZES) {
  const w = Math.round((h * 16) / 9);
  const scale = `scale=${w}:${h}:flags=lanczos,format=yuv420p`;
  const intro = `intro-${h}.mp4`, scrub = `scrub-${h}.mp4`;

  ff(['-i', src, '-map', '0:v:0', '-vf', `select='gte(n,${FACE})',setpts=PTS-STARTPTS,${scale}`, '-r', `${num}/${den}`,
    ...x264(crf), '-g', String(GOP), '-keyint_min', String(GOP), '-sc_threshold', '0', '-bf', '0', join(out, scrub)]);

  files.push({ height: h, width: w, intro, scrub });
  console.log(`${String(h).padStart(4)}p  intro ${mb(intro)} MB  scrub ${mb(scrub)} MB`);
}

ff(['-i', src, '-map', '0:v:0', '-vf', `select='eq(n,${FACE})',scale=2560:1440:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt601:out_range=pc,format=yuvj444p`,
  '-frames:v', '1', '-q:v', '2', join(out, 'poster.jpg')]);
console.log(`poster.jpg ${mb('poster.jpg')} MB`);

const meta = {
  source: src.split('/').pop(),
  fps,
  faceFrame: FACE,
  introFps: OUT_FPS,
  introSeconds: +(introFrames / OUT_FPS).toFixed(3),
  rampSourceSeconds: +(FACE / fps).toFixed(3),
  scrubSeconds: +((frames - FACE) / fps).toFixed(3),
  width: 2560, height: 1440,   // poster
  sizes: files,
};
writeFileSync(join(root, 'src/sections/01-hero/vgx.json'), JSON.stringify(meta, null, 2) + '\n');
console.log('wrote src/sections/01-hero/vgx.json');
