import { describe, expect, it } from 'vitest';
import i18n from './index';

describe('ward guidance translations', () => {
  it('loads the guidance in every supported language', async () => {
    const locales = (i18n.options.supportedLngs || []).filter(locale => locale !== 'cimode');
    const key = 'pages.constituencyOnboarding.wardGuidance';
    expect(locales.length).toBeGreaterThan(0);
    await i18n.changeLanguage('en');
    const english = i18n.t(key);
    expect(english).toBe('Find out your ward number and enter your details.');
    for (const locale of locales) {
      await i18n.changeLanguage(locale);
      const ownTranslation = i18n.getResource(locale, 'translation', key);
      expect(typeof ownTranslation).toBe('string');
      expect(ownTranslation.trim()).not.toBe('');
      expect(i18n.t(key)).toBe(ownTranslation);
      if (locale !== 'en') expect(ownTranslation).not.toBe(english);
    }
    await i18n.changeLanguage('en');
  });
});
