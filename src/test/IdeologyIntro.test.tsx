import { it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import i18n from '../i18n';
import IntroSlides from '../components/IntroSlides';
import { LANGUAGES } from '../components/LanguageSelector';
import ideologyTranslations from '../components/ideologyTranslations.json';

it('starts the public intro with the seven principles and reversible navigation', async () => {
  await i18n.changeLanguage('en');
  render(<IntroSlides onDone={() => {}} />);
  expect(screen.getByRole('heading', { name: ideologyTranslations.en.title })).toBeInTheDocument();
  expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(7);
  expect(screen.getByText('Slide 1 of 11')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.next') }));
  expect(screen.getByRole('heading', { name: 'Candidate selection' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.back') }));
  expect(screen.getByRole('heading', { name: ideologyTranslations.en.title })).toBeInTheDocument();
});

it('renders all seven principles in each supported language', async () => {
  expect(Object.keys(ideologyTranslations).sort()).toEqual(LANGUAGES.map(({ code }) => code).sort());
  await i18n.changeLanguage('en');
  const { unmount } = render(<IntroSlides onDone={() => {}} />);
  for (const { code } of LANGUAGES) {
    const content = (ideologyTranslations as Record<string, { title: string; items: string[] }>)[code];
    expect(content.items).toHaveLength(7);
    expect(content.items.every((item) => item.trim().length > 0)).toBe(true);
    fireEvent.change(screen.getByLabelText('Language'), { target: { value: code } });
    await waitFor(() => expect(screen.getByRole('heading', { name: content.title })).toBeInTheDocument());
    for (const item of content.items) expect(await screen.findByText(item)).toBeInTheDocument();
  }
  unmount();
  await i18n.changeLanguage('en');
});

it('leaves the separate SOP intro unchanged', async () => {
  await i18n.changeLanguage('en');
  render(<IntroSlides includePartyNomination={false} onDone={() => {}} />);
  expect(screen.getByRole('heading', { name: 'Candidate selection' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: ideologyTranslations.en.title })).not.toBeInTheDocument();
});
