import { useTranslation } from 'react-i18next';
import { LANGUAGES } from './LanguageSelector';
import { wardTranslations } from './wardTranslations';
import { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';

const slides = [
  { title: 'Candidate selection', alt: 'Young people unite, interview a candidate and send him for election.' },
  { title: 'Regular election', alt: 'The candidate stands in a regular election and is elected.' },
  { title: 'Ward engagement', alt: 'The representative connects with people at a ward sabha.' },
  { title: 'Two-way connection using technology', alt: 'People and the representative discuss issues using mobile phones.' },
  { title: 'Planning and polling', alt: 'Project options, budgets and schedules are prepared for public polling.' },
  { title: 'Transparent execution and reporting', alt: 'Work is carried out transparently and reported to people.' },
  { title: 'Proposed SOP evaluation', alt: 'Under the proposed SOP, evaluate every six months. If more than 50% reject the work, improve and re-evaluate within three months; if rejected again, resign.' },
  { title: 'A vision for the ward', alt: 'An imaginary, neat Indian-cultured ward with flower pots and small boutique hotels, where international visitors take photographs and relax.' },
  { title: 'Join the change', alt: 'Join the change at prajaakeeya.org.' },
];

export default function IntroSlides({ onDone }: { onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const { i18n, t } = useTranslation();
  const lang = LANGUAGES.find((item) => i18n.language?.startsWith(item.code))?.code ?? 'en';
  const slide = index === 7 ? (wardTranslations[lang] ?? wardTranslations.en) : slides[index];
  return (
    <Box role="region" aria-label="Prajaakeeya introduction" sx={{ position: 'fixed', inset: 0, zIndex: 9000, overflowY: 'auto', bgcolor: '#0e2d34', color: '#f4f8f6', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, pt: 2 }}>
        <Typography sx={{ fontWeight: 800, letterSpacing: '.12em', fontSize: 14 }}>PRAJAAKEEYA</Typography>
        <select aria-label="Language" value={lang} onChange={(event) => { void i18n.changeLanguage(event.target.value); }} style={{ color: '#f4f8f6', background: '#0e2d34', border: '1px solid #8dcfc8', borderRadius: 6, minHeight: 44, maxWidth: 105 }}>
          {LANGUAGES.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
        </select>
        <Button onClick={onDone} sx={{ color: '#d7eeeb', minHeight: 44 }}>{t('pages.constituencyOnboarding.skip')}</Button>
      </Box>
      <Box component="main" sx={{ width: '100%', maxWidth: 900, mx: 'auto', px: { xs: 2, sm: 4 }, pb: 4, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
        <Typography sx={{ color: '#8dcfc8', fontWeight: 700, letterSpacing: '.14em', fontSize: 12, mb: 1 }}>PRAJAAKEEYA SOP</Typography>
        <Typography component="h1" sx={{ fontWeight: 800, fontSize: { xs: 24, sm: 32 }, lineHeight: 1.2, mb: 2 }}>{slide.title}</Typography>
        <Box sx={{ borderRadius: 2, overflow: 'hidden', bgcolor: '#f8f4e9', boxShadow: '0 12px 35px #0004' }}>
          <Box sx={{ position: 'relative' }}>
          <img src={`/intro-slides/Prajaakeeya%20intro%20slides.00${index + 1}.jpeg`} alt={slide.alt} style={{ display: 'block', width: '100%', height: 'auto' }} />
            {index === 7 && lang !== 'en' && <Box aria-hidden="true" sx={{ position: 'absolute', top: '7%', left: '20%', width: '60%', height: '8%', bgcolor: '#f8f4e9' }} />}
          </Box>

        </Box>
        <Typography sx={{ mt: 2, fontSize: 16, lineHeight: 1.5, color: '#e1f1ef' }}>{slide.alt}</Typography>
        <Typography aria-live="polite" sx={{ color: '#b4d6d3', mt: 2, mb: 1, fontSize: 14 }}>Slide {index + 1} of {slides.length}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Button disabled={index === 0} onClick={() => setIndex(index - 1)} sx={{ color: '#e1f1ef', minHeight: 48, '&.Mui-disabled': { color: '#799a98' } }}>{t('pages.constituencyOnboarding.back')}</Button>
          <Button variant="contained" onClick={() => index === slides.length - 1 ? onDone() : setIndex(index + 1)} sx={{ backgroundImage: 'none', bgcolor: '#83cfc4', color: '#092b30', fontWeight: 800, minWidth: 120, minHeight: 48, '&:hover': { bgcolor: '#a7e0d9' } }}>{index === slides.length - 1 ? t('pages.constituencyOnboarding.finish') : t('pages.constituencyOnboarding.next')}</Button>
        </Box>
      </Box>
    </Box>
  );
}
