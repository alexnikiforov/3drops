// Renders /og-card from a running preview server into public/og.png (1200×630).
// Usage: npm run build && npm run preview (in another terminal) && npm run og
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const chrome =
  process.env.CHROME_PATH ??
  ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);

if (!chrome) {
  console.error('Chrome not found. Set CHROME_PATH.');
  process.exit(1);
}

const url = process.env.OG_URL ?? 'http://localhost:4321/og-card';
execFileSync(chrome, [
  '--headless=new',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  '--virtual-time-budget=4000',
  `--screenshot=${process.cwd()}/public/og.png`,
  url,
], { stdio: 'inherit' });
console.log('Wrote public/og.png');
