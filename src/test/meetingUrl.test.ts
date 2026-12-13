// UNIT TESTS for src/utils/meetingUrl.ts — render-side meeting-link allowlist.
// Creation restricts meeting links to known platforms over https; the stored
// value rendered to voters must be held to the same host+path rules (safeUrl
// alone is only a script-scheme denylist and lets any https phishing host through).
import { safeMeetingUrl } from '../utils/meetingUrl';

describe('safeMeetingUrl — accepts known meeting platforms', () => {
  it('accepts a Google Meet link', () => {
    expect(safeMeetingUrl('https://meet.google.com/abc-defg-hij')).toBe(
      'https://meet.google.com/abc-defg-hij',
    );
  });

  it('accepts a Zoom join link on a zoom.us subdomain', () => {
    expect(safeMeetingUrl('https://us02web.zoom.us/j/12345678901')).toBe(
      'https://us02web.zoom.us/j/12345678901',
    );
  });

  it('accepts a scheme-less Meet link (creation-side normalization)', () => {
    expect(safeMeetingUrl('meet.google.com/abc-defg-hij')).toBe(
      'https://meet.google.com/abc-defg-hij',
    );
  });

  it('accepts an Instagram live link and an m.me link', () => {
    expect(safeMeetingUrl('https://www.instagram.com/citizen.live/')).toBe(
      'https://www.instagram.com/citizen.live/',
    );
    expect(safeMeetingUrl('https://m.me/citizen.page')).toBe(
      'https://m.me/citizen.page',
    );
  });
});

describe('safeMeetingUrl — rejects everything else', () => {
  it('rejects arbitrary https hosts dressed as meeting links', () => {
    expect(safeMeetingUrl('https://evil.example/fake-meet-login')).toBeNull();
    expect(safeMeetingUrl('https://meet.google.com.evil.example/abc-defg-hij')).toBeNull();
  });

  it('rejects lookalike hosts', () => {
    expect(safeMeetingUrl('https://evilgoogle.com/abc-defg-hij')).toBeNull();
    expect(safeMeetingUrl('https://notzoom.us/j/12345678')).toBeNull();
  });

  it('rejects non-https schemes', () => {
    expect(safeMeetingUrl('http://meet.google.com/abc-defg-hij')).toBeNull();
    expect(safeMeetingUrl('javascript:alert(1)')).toBeNull();
    expect(safeMeetingUrl('data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==')).toBeNull();
  });

  it('rejects known hosts with non-meeting paths', () => {
    expect(safeMeetingUrl('https://meet.google.com/anything-else')).toBeNull();
    expect(safeMeetingUrl('https://zoom.us/phish')).toBeNull();
  });

  it('rejects empty/nullish input', () => {
    expect(safeMeetingUrl('')).toBeNull();
    expect(safeMeetingUrl(null)).toBeNull();
    expect(safeMeetingUrl(undefined)).toBeNull();
  });
});
