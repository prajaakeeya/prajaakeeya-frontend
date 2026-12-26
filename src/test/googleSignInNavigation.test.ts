import { describe, expect, it, vi } from 'vitest';
import { startBrowserGoogleSignIn } from '../services/googleSignInNavigation';

describe('browser Google sign-in navigation', () => {
  it('moves the apex origin to a fixed canonical register page before creating OAuth state', () => {
    const replace = vi.fn();
    const createUrl = vi.fn(() => 'https://auth.test/google');
    startBrowserGoogleSignIn({ hostname: 'prajaakeeya.org', replace }, createUrl);
    expect(createUrl).not.toHaveBeenCalled();
    expect(replace).toHaveBeenCalledExactlyOnceWith('https://www.prajaakeeya.org/register?canonical_signin=1');
  });

  it.each(['www.prajaakeeya.org', 'localhost', 'staging.prajaakeeya.org', 'prajaakeeya.org.evil.test'])(
    'starts OAuth normally on %s', (hostname) => {
      const replace = vi.fn();
      const createUrl = vi.fn(() => 'https://auth.test/google');
      startBrowserGoogleSignIn({ hostname, replace }, createUrl);
      expect(createUrl).toHaveBeenCalledOnce();
      expect(replace).toHaveBeenCalledExactlyOnceWith('https://auth.test/google');
    },
  );
});
