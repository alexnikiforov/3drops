// Renders the logo mark (see src/components/Logo.astro) into favicons and app icons.
// Usage: npm run icons
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const BG = '#070A0F';
const FG = '#F8FAFC';
const ACCENT = '#00E5FF';

// Mark drawn on a 32-unit grid: line, solid node, hollow node, accent node.
// pad: inset for platforms that crop or round the icon (apple, maskable).
const svg = ({ pad = 0, radius = 0 } = {}) => {
  const s = 32 - pad * 2;
  const k = s / 32;
  const t = (v) => pad + v * k;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="${radius}" fill="${BG}"/>
  <path d="M${t(4)} ${t(16)}H${t(28)}" stroke="${FG}" stroke-width="${2 * k}"/>
  <rect x="${t(2)}" y="${t(12)}" width="${8 * k}" height="${8 * k}" fill="${FG}"/>
  <rect x="${t(13)}" y="${t(13)}" width="${6 * k}" height="${6 * k}" fill="${BG}" stroke="${FG}" stroke-width="${2 * k}"/>
  <rect x="${t(22)}" y="${t(12)}" width="${8 * k}" height="${8 * k}" fill="${ACCENT}"/>
</svg>`;
};

const png = (markup, size, out) =>
  sharp(Buffer.from(markup), { density: Math.ceil((72 * size) / 32) }).resize(size, size).png({ compressionLevel: 9 }).toFile(out);

writeFileSync('public/favicon.svg', svg({ radius: 6 }));
await png(svg({ radius: 6 }), 32, 'public/img/favicon-32.png');
await png(svg({ pad: 5 }), 180, 'public/img/apple-touch-icon.png');
await png(svg({ pad: 6 }), 512, 'public/img/icon-512.png');
console.log('Wrote public/favicon.svg, favicon-32, apple-touch-icon, icon-512');
