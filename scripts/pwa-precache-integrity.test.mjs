import { afterEach, describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { protectHtmlPrecache } from './pwa-precache-integrity.mjs';
const dirs = [];
afterEach(async () => { await Promise.all(dirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true }))); });
async function htmlFile(contents) {
  const dir = await mkdtemp(join(tmpdir(), 'pwa-integrity-'));
  dirs.push(dir);
  const file = join(dir, 'index.html');
  await writeFile(file, contents);
  return file;
}
describe('protectHtmlPrecache', () => {
  it('pins exact HTML bytes and migrates the old cache key without changing other entries', async () => {
    const html = '<!doctype html><p>current</p>';
    const entries = [{ url: 'index.html', revision: 'abc' }, { url: 'assets/app.js', revision: null }];
    const result = await protectHtmlPrecache(entries, await htmlFile(html));
    expect(result.manifest[0]).toEqual({ url: 'index.html', revision: 'abc-sri-v1', integrity: `sha256-${createHash('sha256').update(html).digest('base64')}` });
    expect(result.manifest[1]).toEqual(entries[1]);
    expect(entries[0].revision).toBe('abc');
    expect(result.warnings).toEqual([]);
  });
  it('rejects missing or unrevisioned HTML', async () => {
    const file = await htmlFile('html');
    await expect(protectHtmlPrecache([], file)).rejects.toThrow('Missing revisioned index.html');
    await expect(protectHtmlPrecache([{ url: 'index.html', revision: null }], file)).rejects.toThrow('Missing revisioned index.html');
  });
});
