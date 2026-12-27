import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from 'node:fs';

// Guard the cold-start shell, including lazy imports used during initial mount.
const html = readFileSync('dist/index.html', 'utf8');
const worker = readFileSync('dist/sw.js', 'utf8');
const cached = new Set([...worker.matchAll(/url:\s*["']([^"']+)["']/g)].map((match) => match[1]));
const initial = [...html.matchAll(/(?:src|href)=["']\/(assets\/[^"']+\.(?:js|css)|registerSW\.js)["']/g)].map((match) => match[1]);
const assets = readdirSync('dist/assets');

// Verify the emitted worker pins the exact HTML bytes and cannot reuse the old key.
const htmlEntry = worker.match(/\{[^{}]*url:[\"\x27]index\.html[\"\x27][^{}]*\}/)?.[0] ?? "";
const digest = createHash("sha256").update(html).digest("base64");
if (!htmlEntry.includes(`integrity:"sha256-${digest}"`) || !/revision:[\"\x27][^\"\x27]+-sri-v1[\"\x27]/.test(htmlEntry)) {
  throw new Error("PWA HTML precache is missing its integrity or cache-key migration");
}

function asset(prefix, suffix) {
  const matches = assets.filter((name) => name.startsWith(prefix) && name.endsWith(suffix));
  if (matches.length !== 1) throw new Error(`Expected one ${prefix}*${suffix} asset, found ${matches.length}`);
  return `assets/${matches[0]}`;
}

if (!initial.some((url) => url.startsWith('assets/') && url.endsWith('.js'))) {
  throw new Error('No initial JavaScript assets found in built index.html');
}
const required = new Set([
  'index.html',
  'registerSW.js',
  'rajakeeya-politician-generated.png',
  'intro-slides-20261227/Prajaakeeya intro slides.001.jpeg',
  ...initial,
  asset('HomePage-', '.js'),
  asset('pushNotifications-', '.js'),
  asset('hand-globe-', '.jpg'),
]);
const missing = [...required].filter((url) => !cached.has(url));
if (missing.length) throw new Error(`PWA precache is missing: ${missing.join(', ')}`);
console.log(`PWA cold-start precache verified (${required.size} required assets).`);
