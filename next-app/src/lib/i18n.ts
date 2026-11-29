import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enCommon from '../locales/en/common.json';
import enHome from '../locales/en/home.json';

const SUPPORTED_LOCALES = new Set([
  'en',
  'sw',
  'es',
  'pl',
  'zh',
  'fr',
  'hi',
  'ar',
  'pt',
  'de',
  'ja',
  'ko',
]);

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { common: enCommon, home: enHome },
    },
    lng: 'en',
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common', 'home'],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
}

export async function loadLocale(lang: string): Promise<void> {
  const base = (lang || 'en').split('-')[0].toLowerCase();
  const code = SUPPORTED_LOCALES.has(base) ? base : 'en';

  if (code !== 'en' && !i18n.hasResourceBundle(code, 'common')) {
    try {
      const [commonMod, homeMod] = await Promise.all([
        import(`../locales/${code}/common.json`),
        import(`../locales/${code}/home.json`),
      ]);
      i18n.addResourceBundle(code, 'common', commonMod.default || commonMod, true, true);
      i18n.addResourceBundle(code, 'home', homeMod.default || homeMod, true, true);
    } catch {
      // Fallback to English if locale chunk fails to load
    }
  }

  if (i18n.language !== code) {
    await i18n.changeLanguage(code);
  }
}

export default i18n;
