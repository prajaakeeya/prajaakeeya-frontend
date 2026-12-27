import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

// A revisioned URL alone does not verify the bytes returned by an edge during rollout.
export async function protectHtmlPrecache(entries, htmlPath = 'dist/index.html') {
  const html = entries.find((entry) => entry.url === 'index.html');
  if (!html || !html.revision) throw new Error('Missing revisioned index.html in precache');
  const bytes = await readFile(htmlPath);
  return {
    manifest: entries.map((entry) => entry === html ? {
      ...entry,
      // Invalidate potentially contaminated pre-integrity cache entries once.
      revision: `${entry.revision}-sri-v1`,
      integrity: `sha256-${createHash('sha256').update(bytes).digest('base64')}`,
    } : entry),
    warnings: [],
  };
}
