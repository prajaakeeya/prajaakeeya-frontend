import { useState, type ReactNode } from 'react';
import IntroSlides from './IntroSlides';

export default function SopIntro({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(true);
    return open ? <IntroSlides onDone={() => setOpen(false)} /> : <>{children}</>;
}