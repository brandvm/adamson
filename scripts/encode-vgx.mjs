// Cuts the VGx animation (the 4K "Trim A" master) into the hero's video files.
//
//   node scripts/encode-vgx.mjs "/path/to/VGx Animation - 20260524 - Trim A.mp4"
//
// Output in public/media/01-hero/vgx/, one set per size (2160 = 4K, 1440, 1080):
//   intro-<size>.mp4   frames 0 → FACE, played once by the preloader at normal speed.
//                      2160 is the master's own frames, copied without re-encoding.
//   scrub-<size>.mp4   FACE → the end, driven by scroll. A keyframe every GOP frames and
//                      no B-frames, so any frame can be shown at once while scrolling.
//   poster.jpg         the FACE frame: the last of the intro and the first of the scrub.
// and src/sections/01-hero/vgx.json with the numbers the section needs.
//
// The page picks the smallest size at least as wide as the video is drawn on screen,
// in device pixels. Needs ffmpeg.

import { spawnSync } from 'node:child_process';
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

const SIZES = [
  { h: 2160, crf: 18 },  // intro: copied from the master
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

const files = [];
for (const { h, crf } of SIZES) {
  const w = Math.round((h * 16) / 9);
  const scale = `scale=${w}:${h}:flags=lanczos,format=yuv420p`;
  const intro = `intro-${h}.mp4`, scrub = `scrub-${h}.mp4`;

  if (h === info.height) {
    // The master's own frames, cut after FACE, tagged BT.709 like the scrub files so the
    // two never render with different colours at the hand-over
    ff(['-i', src, '-map', '0:v:0', '-frames:v', String(FACE + 1), '-c:v', 'copy',
      '-bsf:v', 'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0',
      '-movflags', '+faststart', '-an', join(out, intro)]);
  } else {
    ff(['-i', src, '-map', '0:v:0', '-vf', scale, '-frames:v', String(FACE + 1), ...x264(crf), join(out, intro)]);
  }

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
  introSeconds: +((FACE + 1) / fps).toFixed(3),
  scrubSeconds: +((frames - FACE) / fps).toFixed(3),
  width: 2560, height: 1440,   // poster
  sizes: files,
};
writeFileSync(join(root, 'src/sections/01-hero/vgx.json'), JSON.stringify(meta, null, 2) + '\n');
console.log('wrote src/sections/01-hero/vgx.json');
