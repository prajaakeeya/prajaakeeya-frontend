import headlines from '../components/partyNominationHeadlines.json';
import { LANGUAGES } from '../components/LanguageSelector';
import i18n from '../i18n';
import { waitFor } from '@testing-library/react';
import { it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import IntroSlides from '../components/IntroSlides';
it('places Party nomination between candidate selection and the regular election, with reversible navigation', async () => {
  await i18n.changeLanguage('en');
  render(<IntroSlides onDone={() => {}} />);
  const next = () => fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.next') }));
  const back = () => fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.back') }));
  expect(screen.getByRole('heading', { name: 'Prajaakeeya ideology' })).toBeInTheDocument();
  next();
  expect(screen.getByRole('heading', { name: 'Candidate selection' })).toBeInTheDocument();
  next();
  expect(screen.getByRole('heading', { name: 'Party nomination' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /Illustration: Upendra hands a party nomination document/ })).toHaveAttribute('src', '/intro-slides-20261227/upp-party-nomination.png');
  expect(screen.getByText('Slide 3 of 11')).toBeInTheDocument();
  next();
  expect(screen.getByRole('heading', { name: 'Regular election' })).toBeInTheDocument();
  back();
  expect(screen.getByRole('heading', { name: 'Party nomination' })).toBeInTheDocument();
  back();
  expect(screen.getByRole('heading', { name: 'Candidate selection' })).toBeInTheDocument();
});

it('renders the nomination headline in every supported language', async () => {
  expect(Object.keys(headlines).sort()).toEqual(LANGUAGES.map(({ code }) => code).sort());
  await i18n.changeLanguage('en');
  const { unmount } = render(<IntroSlides onDone={() => {}} />);
  fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.next') }));
  fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.next') }));
  for (const { code } of LANGUAGES) {
    const headline = (headlines as Record<string, string>)[code];
    expect(headline.trim()).not.toBe('');
    fireEvent.change(screen.getByLabelText('Language'), { target: { value: code } });
    await waitFor(() => expect(screen.getByText(headline)).toBeInTheDocument());
    }
    unmount();
    await i18n.changeLanguage('en');
  });
