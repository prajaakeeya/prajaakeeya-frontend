import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import i18n from '../i18n';
import IntroSlides from '../components/IntroSlides';
import { LANGUAGES } from '../components/LanguageSelector';
import { wardTranslations } from '../components/wardTranslations';

describe('intro ward localization', () => {
  it('covers the app languages and follows the selected language', async () => {
    expect(Object.keys(wardTranslations).sort()).toEqual(LANGUAGES.map(({ code }) => code).sort());
    await i18n.changeLanguage('en');
    const { unmount } = render(<IntroSlides onDone={() => {}} />);
    for (let i = 0; i < 7; i++) {
      fireEvent.click(screen.getByRole('button', { name: i18n.t('pages.constituencyOnboarding.next') }));
    }
    for (const { code } of LANGUAGES) {
      fireEvent.change(screen.getByLabelText('Language'), { target: { value: code } });
      await waitFor(() => expect(screen.getByRole('heading', { name: wardTranslations[code].title })).toBeInTheDocument());
      const image = screen.getByAltText(wardTranslations[code].alt);
      expect(screen.getByText(wardTranslations[code].alt)).toBeInTheDocument();
      if (code === 'en') expect(image.nextElementSibling).toBeNull();
      else expect(image.nextElementSibling).toHaveAttribute('aria-hidden', 'true');
    }
    unmount();
    await i18n.changeLanguage('en');
  });
});
