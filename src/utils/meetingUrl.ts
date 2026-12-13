/**
 * safeMeetingUrl — RENDER-side validation for aspirant-supplied meeting links.
 *
 * Creation already restricts meeting links to known platforms
 * (AspirantMeetingLinksTab.validateMeetingLink: Google Meet / Zoom /
 * Instagram / Facebook paths over https), but the stored value reaches
 * voters through several creation endpoints, so render paths must not trust
 * it merely because `safeUrl` (a script-scheme denylist) let it through:
 * a stored `https://evil.example/fake-meet-login` would otherwise be a
 * same-window navigation / window.open straight from the candidate card.
 *
 * This mirrors the creation-side host + path rules exactly and additionally
 * requires https. Returns the normalized URL, or null to render no link.
 */

const igUser = '[A-Za-z0-9_.][A-Za-z0-9_.]{0,29}';
const fbUser = '[A-Za-z0-9.][A-Za-z0-9.-]{2,}';

const ALLOWED_DOMAINS: { base: string; check: (p: string) => boolean }[] = [
  {
    base: 'meet.google.com',
    check: (p) =>
      /^\/[a-z]{3}-[a-z]{4}-[a-z]{3}\/?$/.test(p) ||
      /^\/lookup\/[A-Za-z0-9_-]+\/?$/.test(p),
  },
  {
    base: 'zoom.us',
    check: (p) =>
      /^\/j\/\d{8,12}\/?$/.test(p) ||
      /^\/my\/[A-Za-z0-9._-]+\/?$/.test(p) ||
      /^\/webinar\/register\/[A-Za-z0-9_-]+\/?$/.test(p) ||
      /^\/meeting\/\d{8,12}\/?$/.test(p) ||
      /^\/s\/\d{8,12}\/?$/.test(p),
  },
  {
    base: 'instagram.com',
    check: (p) =>
      new RegExp(`^/${igUser}/?$`).test(p) ||
      new RegExp(`^/${igUser}/live/?$`).test(p) ||
      /^\/live\/[A-Za-z0-9_-]+\/?$/.test(p) ||
      /^\/reel\/[A-Za-z0-9_-]+\/?$/.test(p) ||
      /^\/p\/[A-Za-z0-9_-]+\/?$/.test(p) ||
      new RegExp(`^/stories/${igUser}(/[A-Za-z0-9_-]+)?/?$`).test(p),
  },
  {
    base: 'facebook.com',
    check: (p) =>
      /^\/profile\.php\/?$/.test(p) ||
      /^\/(groups|events|watch|live|messages|gaming)(\/.*)?$/.test(p) ||
      new RegExp(`^/${fbUser}/?$`).test(p) ||
      new RegExp(`^/${fbUser}/(live|videos|posts|photos)(\\/.*)?$`).test(p),
  },
  {
    // m.me is Messenger's short link host — common for shared chat /
    // video-call invites from Facebook accounts.
    base: 'm.me',
    check: (p) => /^\/[A-Za-z0-9.][A-Za-z0-9.-]{0,49}\/?$/.test(p),
  },
  {
    base: 'fb.com',
    check: (p) => new RegExp(`^/${fbUser}/?$`).test(p),
  },
];

export function safeMeetingUrl(input?: string | null): string | null {
  if (input == null || typeof input !== 'string') return null;
  let value = input.trim();
  if (!value) return null;
  // Mirror creation-side normalization: scheme-less values get https://.
  if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) value = `https://${value}`;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;
    const host = url.hostname.replace(/^www\./, '');
    const matched = ALLOWED_DOMAINS.find(
      (d) => host === d.base || host.endsWith(`.${d.base}`),
    );
    if (!matched || !matched.check(url.pathname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

export default safeMeetingUrl;
