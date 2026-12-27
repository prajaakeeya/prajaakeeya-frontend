import OfflineBanner from './OfflineBanner';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import IntroSlides from './IntroSlides';

export function introMode(pathname: string, search: string, hash: string, allowPreview: boolean): 'preview' | 'root' | null {
  if (allowPreview && new URLSearchParams(search).get('introPreview') === '1') return 'preview';
  const root = pathname === '/' || pathname === '/index.html';
  return root && !search && !hash ? 'root' : null;
}

export default function IntroGate() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode] = useState(() => introMode(window.location.pathname, window.location.search, window.location.hash, import.meta.env.DEV));
  const [open, setOpen] = useState(mode !== null);

  if (!open) return <OfflineBanner />;
  return <IntroSlides onDone={() => {
    setOpen(false);
    if (mode === 'preview') {
      const search = new URLSearchParams(location.search);
      search.delete('introPreview');
      const remaining = search.toString();
      navigate({ pathname: location.pathname, search: remaining ? `?${remaining}` : '', hash: location.hash }, { replace: true });
    }
  }} />;
}
