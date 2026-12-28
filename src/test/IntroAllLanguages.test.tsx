import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import i18n from '../i18n';
import IntroSlides from '../components/IntroSlides';
import { LANGUAGES } from '../components/LanguageSelector';
import { wardTranslations } from '../components/wardTranslations';
import one from '../components/introTranslations1.json';
import two from '../components/introTranslations2.json';
import three from '../components/introTranslations3.json';
import four from '../components/introTranslations4.json';
import partyNominationTranslations from '../components/partyNominationTranslations';
import art1 from '../components/sceneArt1.json';
import art2 from '../components/sceneArt2.json';
import art3 from '../components/sceneArt3.json';
import art4 from '../components/sceneArt4.json';
import signs from '../components/wardSigns.json';
import evaluation from '../components/evaluationArtTranslations.json';

type Intro = { titles: string[]; descriptions: string[]; frames: string[][]; slide: string; frame: string };
const translations: Record<string, Intro> = { ...one, ...two, ...three, ...four };
const counts = [3, 3, 2, 2, 2, 3, 4, 2, 1];
const frameCounts = [3, 3, 2, 0, 2, 3, 4, 0, 0];
const artwork = { ...art1, ...art2, ...art3, ...art4 } as Record<string, Record<string, string>>;
const wardArtwork = signs as Record<string, Record<string, string>>;
const evaluationArtwork = evaluation as Record<string, Record<string, string>>;
const artKeys: Record<number, string[]> = {
  1: ['candidate', 'ballot', 'rep'],
  2: ['community', 'plan'],
  3: ['roadFix', 'water', 'streetlights', 'resolved', 'rep'],
  4: ['options', 'option1', 'option2', 'option3', 'pollBanner', 'verdict', 'option3short', 'wardPoll', 'selected1'],
  5: ['repairs', 'roadDone', 'lightsWorking', 'live', 'reportBanner', 'report'],
  7: ['hotel', 'inn', 'welcome', 'garden'],
};

import ideologyTranslations from '../components/ideologyTranslations.json';

describe('all intro languages', () => {
  it('covers every supported non-English language and follows the selector through the slides', async () => {
    const codes = LANGUAGES.map(({ code }) => code).filter(code => code !== 'en');
    expect(Object.keys(translations).sort()).toEqual([...codes].sort());
    expect(Object.keys(partyNominationTranslations).sort()).toEqual([...codes, 'en'].sort());
    for (const set of [artwork, wardArtwork, evaluationArtwork]) expect(Object.keys(set).sort()).toEqual([...codes].sort());
    for (const code of codes) {
      const data = translations[code];
      expect(data.titles).toHaveLength(9);
      expect(data.descriptions).toHaveLength(9);
      expect(data.frames.map(frames => frames.length)).toEqual(frameCounts);
      expect([...data.titles, ...data.descriptions, ...data.frames.flat(), data.slide, data.frame].every(s => s.trim().length > 0)).toBe(true);
      await i18n.changeLanguage('en');
      const { unmount } = render(<IntroSlides onDone={() => {}} />);
      fireEvent.change(screen.getByLabelText('Language'), { target: { value: code } });
      await waitFor(() => expect(screen.getByRole('heading', { name: (ideologyTranslations as Record<string, { title: string }>)[code].title })).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.next') }));
    await waitFor(() => expect(screen.getByRole('heading', { name: data.titles[0] })).toBeInTheDocument());
      for (let slide = 0; slide < counts.length; slide++) {
        const title = slide === 7 ? wardTranslations[code].title : data.titles[slide];
        const description = slide === 7 ? wardTranslations[code].alt : data.descriptions[slide];
        expect(screen.getAllByRole('heading', { name: title }).length).toBeGreaterThan(0);
        expect(screen.getAllByText(description).length).toBeGreaterThan(0);
        const labels = { ...artwork[code], ...wardArtwork[code] };
        for (const key of artKeys[slide] ?? []) {
          expect(labels[key]?.trim().length).toBeGreaterThan(0);
          expect(screen.getAllByText(labels[key]).length).toBeGreaterThan(0);
        }
        if (slide === 6) {
          for (const key of ['poll', 'banner']) expect(screen.getAllByText(evaluationArtwork[code][key]).length).toBeGreaterThan(0);
        }
        for (let step = 0; step < counts[slide]; step++) {
          const caption = data.frames[slide][step];
          if (caption) expect(screen.getAllByText(caption).length).toBeGreaterThan(0);
          if (slide < counts.length - 1) fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.next') }));
        }
        if (slide === 0) {
          expect(screen.getByRole('heading', { name: partyNominationTranslations[code].title })).toBeInTheDocument();
          expect(screen.getByRole('img', { name: partyNominationTranslations[code].alt })).toHaveAttribute('src', '/intro-slides-20261227/upp-party-nomination.png');
          fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.next') }));
        }
      }
      unmount();
    }
    await i18n.changeLanguage('en');
  }, 60000);
});
