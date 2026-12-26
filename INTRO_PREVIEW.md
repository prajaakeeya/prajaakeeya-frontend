# Cross-platform intro (draft)

This draft contains nine slides. The ward-slide heading and caption follow the app language; other slide content remains English. The ward image is illustrative.

The intro opens on an initial plain root load (`/` or `/index.html`) on the website, without platform detection. It repeats on a fresh root load or refresh, and skips deep links, query strings and hashes. Skip and Continue dismiss it for the current page. The development-only `?introPreview=1` switch can preview it separately.

The wrapper source describes Android TWA and iOS WKWebView loading the PWA root, but the installed store binaries, cache/update behavior and app resume paths have not been verified. Test those before release. Browser and iPhone simulator Safari checks do not certify the installed apps. Translation wording also needs native review.

Targeted tests: `npx vitest run src/test/IntroGate.test.tsx src/test/IntroSlidesLanguages.test.tsx`.
