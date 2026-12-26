// Turns source photos into matching site portraits (6:7, monochrome, toned to the palette).
// Sources: assets/portraits/<id>.(jpg|jpeg|png|webp). Output: public/img/team/<id>.jpg
// Usage: npm run portraits
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'assets/portraits';
const OUT = 'public/img/team';
const W = 720;
const H = 840;

// Per-photo framing and tone. focus: 0..1 position of the crop window; levels lift dark/bright sources to one look.
const tune = {
  oleksandr: { focusY: 0.35, zoom: 1, gamma: 1, brightness: 1, contrast: 1.05 },
  // Light office wall: darken the edges so it sits on the dark site like a studio backdrop.
  andriy: { focusX: 0.5, focusY: 0.15, zoom: 1.15, gamma: 1.15, brightness: 0.92, contrast: 1.1, vignette: 0.55, faceY: 0.42 },
};

mkdirSync(OUT, { recursive: true });
const files = existsSync(SRC) ? readdirSync(SRC).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)) : [];
if (!files.length) {
  console.error(`No photos in ${SRC}/. Add e.g. ${SRC}/andriy.jpg and ${SRC}/oleksandr.jpg`);
  process.exit(1);
}

for (const file of files) {
  const id = path.parse(file).name;
  const t = { focusX: 0.5, focusY: 0.3, vignette: 0, faceY: 0.4, zoom: 1, gamma: 1, brightness: 1, contrast: 1.05, ...tune[id] };
  const input = sharp(path.join(SRC, file)).rotate();
  const { width, height } = await input.metadata();

  // Largest 6:7 window, optionally zoomed, placed by focusY.
  let cw = Math.min(width, Math.round((height * W) / H));
  let ch = Math.round((cw * H) / W);
  cw = Math.round(cw / t.zoom);
  ch = Math.round(ch / t.zoom);
  const left = Math.round((width - cw) * t.focusX);
  const top = Math.max(0, Math.min(height - ch, Math.round((height - ch) * t.focusY)));

  // Small sources get a gentle blur before upscaling, then grain, so softness reads as texture rather than artefacts.
  const small = cw < W * 0.6;
  const base = input
    .extract({ left, top, width: cw, height: ch })
    .resize(W, H, { kernel: small ? 'mitchell' : 'lanczos3' })
    .grayscale()
    .gamma(t.gamma)
    .linear(t.contrast, (1 - t.contrast) * 128)
    .modulate({ brightness: t.brightness });

  const gray = await (small ? base.median(3).sharpen({ sigma: 0.8 }) : base.sharpen({ sigma: 0.5 })).raw().toBuffer();

  // Duotone: shadows → site background, highlights → site text, with a slight cool cast.
  const lo = [7, 10, 15];
  const hi = [236, 241, 247];
  const rgb = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const x = (i % W) / W - 0.5;
    const y = Math.floor(i / W) / H - t.faceY;
    const r = Math.min(1, Math.hypot(x * 1.4, y * 0.9) / 0.8);
    const fall = 1 - t.vignette * r * r * (3 - 2 * r);
    const v = (gray[i] / 255) * fall;
    const n = (Math.random() - 0.5) * (small ? 14 : 6);
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.max(0, Math.min(255, lo[c] + (hi[c] - lo[c]) * v + n));
  }

  const out = path.join(OUT, `${id}.jpg`);
  await sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  console.log(`${file} (${width}×${height}) → ${out}`);
}
