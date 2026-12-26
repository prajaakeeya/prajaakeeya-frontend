type NavigationLocation = Pick<Location, 'hostname' | 'replace'>;

export const startBrowserGoogleSignIn = (location: NavigationLocation, createUrl: () => string) => {
  if (location.hostname === 'prajaakeeya.org') {
    location.replace('https://www.prajaakeeya.org/register?canonical_signin=1');
    return;
  }
  location.replace(createUrl());
};
