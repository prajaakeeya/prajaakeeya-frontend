import IdeologySlide from './IdeologySlide';
import ideologyTranslations from './ideologyTranslations.json';
import partyNominationHeadlines from './partyNominationHeadlines.json';
import OfflineBanner from './OfflineBanner';
import partyNominationTranslations from './partyNominationTranslations';
import wardSigns from './wardSigns.json';
import sceneArt4 from './sceneArt4.json';
import sceneArt3 from './sceneArt3.json';
import sceneArt2 from './sceneArt2.json';
import sceneArt1 from './sceneArt1.json';
import evaluationArtTranslations from "./evaluationArtTranslations.json";
import tr1 from './introTranslations1.json';
import tr2 from './introTranslations2.json';
import tr3 from './introTranslations3.json';
import tr4 from './introTranslations4.json';
import EvaluationPortrait from './EvaluationPortrait';
import PanoramaPortrait, { hasPanoramaPortrait } from './PanoramaPortrait';
import SequencePortrait, { hasSequencePortrait } from './SequencePortrait';
import CandidatePortrait from './CandidatePortrait';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from './LanguageSelector';
import { wardTranslations } from './wardTranslations';
import { useEffect, useRef, useState } from 'react';
import { Box, Button, Typography, useMediaQuery } from '@mui/material';

type IntroTranslation = { titles: string[]; descriptions: string[]; frames: string[][]; slide: string; frame: string };
const translations: Record<string, IntroTranslation> = { ...tr1, ...tr2, ...tr3, ...tr4 };
const formatCounter = (template: string, current: number, total: number) => template.replace('{{current}}', String(current)).replace('{{total}}', String(total));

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

export default function IntroSlides({ onDone, includePartyNomination = true }: { onDone: () => void; includePartyNomination?: boolean }) {
  const [pageIndex, setPageIndex] = useState(0);
  const isIdeology = includePartyNomination && pageIndex === 0;
  const isPartyNomination = includePartyNomination && pageIndex === 2;
  const flowIndex = includePartyNomination ? pageIndex - 1 : pageIndex;
  const index = includePartyNomination ? Math.max(0, flowIndex > 1 ? flowIndex - 1 : flowIndex) : flowIndex;
  const total = slides.length + (includePartyNomination ? 2 : 0);
  const [step, setStep] = useState(0);
  const { i18n, t } = useTranslation();
  const lang = LANGUAGES.find((item) => i18n.language?.startsWith(item.code))?.code ?? 'en';
  const localized = translations[lang];
  const mobile = useMediaQuery('(max-width:599.95px)') || !!localized;
  const counts = [3, 3, 2, 2, 2, 3, 4, 2, 1];
  const frameCount = (page: number) => {
    if (includePartyNomination && (page === 0 || page === 2)) return 1;
    const logicalPage = includePartyNomination ? page - 1 : page;
    const slideIndex = includePartyNomination && logicalPage > 1 ? logicalPage - 1 : logicalPage;
    return counts[Math.max(0, slideIndex)];
  };
  const next = () => { if (mobile && step < frameCount(pageIndex) - 1) setStep(step + 1); else if (pageIndex === total - 1) onDone(); else { setPageIndex(pageIndex + 1); setStep(0); } };
  const back = () => { if (mobile && step > 0) setStep(step - 1); else if (pageIndex > 0) { const previousPage = pageIndex - 1; setPageIndex(previousPage); setStep(mobile ? frameCount(previousPage) - 1 : 0); } };
  useEffect(() => { setStep(0); }, [mobile]);
  const viewportRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  }, [pageIndex, step]);
  const ideology = (ideologyTranslations as Record<string, { title: string; items: string[] }>)[lang] ?? ideologyTranslations.en;
  const slide = isIdeology ? { title: ideology.title, alt: '' } : isPartyNomination ? (partyNominationTranslations[lang] ?? partyNominationTranslations.en) : index === 7 ? (wardTranslations[lang] ?? wardTranslations.en) : localized ? { title: localized.titles[index], alt: localized.descriptions[index] } : slides[index];
  return (
    <Box ref={viewportRef} role="region" aria-label="Prajaakeeya introduction" sx={{ position: 'fixed', inset: 0, zIndex: 9000, overflowY: 'auto', bgcolor: '#0e2d34', color: '#f4f8f6', display: 'flex', flexDirection: 'column' }}>
      <OfflineBanner />
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, pt: 2 }}>
        <Typography sx={{ fontWeight: 800, letterSpacing: '.12em', fontSize: 14 }}>PRAJAAKEEYA</Typography>
        <select aria-label="Language" value={lang} onChange={(event) => { void i18n.changeLanguage(event.target.value); }} style={{ color: '#f4f8f6', background: '#0e2d34', border: '1px solid #8dcfc8', borderRadius: 6, minHeight: 44, maxWidth: 105 }}>
          {LANGUAGES.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
        </select>
        <Button onClick={onDone} sx={{ color: '#d7eeeb', minHeight: 44 }}>{t('pages.constituencyOnboarding.skip')}</Button>
      </Box>
      <Box component="main" sx={{ width: '100%', maxWidth: 900, mx: 'auto', px: { xs: 2, sm: 4 }, pb: { xs: 1, sm: 4 }, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
        <Typography sx={{ color: '#8dcfc8', fontWeight: 700, letterSpacing: '.14em', fontSize: 12, mb: 1 }}>{(isPartyNomination || isIdeology) ? 'PRAJAAKEEYA' : 'PRAJAAKEEYA SOP'}</Typography>
        {!isIdeology && <Typography component="h1" sx={{ fontWeight: 800, fontSize: { xs: localized ? 20 : 24, sm: 32 }, lineHeight: 1.2, mb: { xs: 1, sm: 2 } }}>{slide.title}</Typography>}
        <Box sx={{ borderRadius: isIdeology ? 0 : 2, overflow: isIdeology ? 'visible' : 'hidden', width: isPartyNomination ? { xs: 'min(100%, 52.1vh)', sm: 'min(100%, 58.4vh)' } : undefined, maxWidth: '100%', mx: isPartyNomination ? 'auto' : undefined, bgcolor: (isPartyNomination || isIdeology) ? 'transparent' : '#f8f4e9', boxShadow: isIdeology ? 'none' : '0 12px 35px #0004' }}>
          {isIdeology ? <IdeologySlide title={slide.title} items={ideology.items} /> : isPartyNomination ? <Box sx={{ width: '100%' }}><Box component="p" sx={{ m: 0, mx: '3.5%', width: '93%', boxSizing: 'border-box', borderRadius: '8px 8px 0 0', px: { xs: 1.25, sm: 1.75 }, py: 1, bgcolor: '#f8f4e9', textAlign: 'center', fontSize: { xs: 13, sm: 16 }, lineHeight: 1.2, fontWeight: 700, color: '#30251e', overflowWrap: 'anywhere' }}>{(partyNominationHeadlines as Record<string, string>)[lang] ?? partyNominationHeadlines.en}</Box><Box sx={{ overflow: 'hidden' }}><Box component="img" src="/intro-slides-20261227/upp-party-nomination.png" alt={slide.alt} sx={{ display: 'block', width: '100%', height: 'auto', mt: '-16.1%' }} /></Box></Box> : <>
          {index === 0 && <CandidatePortrait alt={slide.alt} step={step} labels={localized?.frames[0]} force={!!localized} />}
        {hasSequencePortrait(index) && <SequencePortrait index={index} alt={slide.alt} step={step} labels={localized?.frames[index]} force={!!localized} art={({...sceneArt1, ...sceneArt2, ...sceneArt3, ...sceneArt4} as Record<string, Record<string, string>>)[lang]} />}
        {hasPanoramaPortrait(index) && <PanoramaPortrait index={index} alt={slide.alt} step={step} force={!!localized} art={localized ? { ...({...sceneArt1, ...sceneArt2, ...sceneArt3, ...sceneArt4} as Record<string, Record<string, string>>)[lang], ...(wardSigns as Record<string, Record<string, string>>)[lang] } : undefined} />}
        {index === 6 && <EvaluationPortrait alt={slide.alt} step={step} captions={localized?.frames[6]} force={!!localized} art={(evaluationArtTranslations as Record<string, typeof evaluationArtTranslations.kn>)[lang]} />}
        <Box sx={{ position: 'relative', display: mobile && (index === 6 || index === 0 || hasSequencePortrait(index) || hasPanoramaPortrait(index)) ? 'none' : 'block' }}>
          {index === 8 && localized ? <Box sx={{ minHeight: 180, display: 'grid', placeContent: 'center', textAlign: 'center', color: '#0e2d34', p: 3 }}><Typography variant="h4" sx={{ fontWeight: 800 }}>{slide.title}</Typography><Typography sx={{ mt: 1 }}>prajaakeeya.org</Typography></Box> : <img src={`/intro-slides-20261227/Prajaakeeya%20intro%20slides.00${index + 1}.jpeg`} alt={slide.alt} style={{ display: 'block', width: '100%', height: 'auto' }} />}
            {index === 7 && lang !== 'en' && <Box aria-hidden="true" sx={{ position: 'absolute', top: '7%', left: '20%', width: '60%', height: '8%', bgcolor: '#f8f4e9' }} />}
          </Box>

          </>}
        </Box>
        <Typography sx={{ mt: { xs: 1, sm: 2 }, fontSize: { xs: localized ? 13 : 14, sm: 16 }, lineHeight: { xs: localized ? 1.25 : 1.35, sm: 1.5 }, color: '#e1f1ef' }}>{slide.alt}</Typography>
        <Typography aria-live="polite" sx={{ color: '#b4d6d3', mt: { xs: 1, sm: 2 }, mb: 1, fontSize: 14 }}>{localized ? formatCounter(localized.slide, pageIndex + 1, total) : `Slide ${pageIndex + 1} of ${total}`}{!isIdeology && !isPartyNomination && mobile && counts[index] > 1 ? ` · ${localized ? formatCounter(localized.frame, step + 1, counts[index]) : `Frame ${step + 1} of ${counts[index]}`}` : ''}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Button disabled={pageIndex === 0 && (!mobile || step === 0)} onClick={back} sx={{ color: '#e1f1ef', minHeight: 48, '&.Mui-disabled': { color: '#799a98' } }}>{t('pages.constituencyOnboarding.back')}</Button>
          <Button variant="contained" onClick={next} sx={{ backgroundImage: 'none', bgcolor: '#83cfc4', color: '#092b30', fontWeight: 800, minWidth: 120, minHeight: 48, '&:hover': { bgcolor: '#a7e0d9' } }}>{pageIndex === total - 1 ? t('pages.constituencyOnboarding.finish') : t('pages.constituencyOnboarding.next')}</Button>
        </Box>
      </Box>
    </Box>
  );
}
