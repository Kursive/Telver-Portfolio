import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ru from './locales/ru/translation.json';
import en from './locales/en/translation.json';

export const LANGS = ['ru', 'en'] as const;
export type Lang = (typeof LANGS)[number];
const STORAGE_KEY = 'tv-lang';

const readStored = (): Lang => {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v === 'ru' || v === 'en') return v;
  } catch {
    /* storage can be unavailable (private mode) — fall back to default */
  }
  return 'ru'; // Russian is the default language
};

void i18n.use(initReactI18next).init({
  resources: { ru: { translation: ru }, en: { translation: en } },
  lng: readStored(),
  fallbackLng: 'ru',
  supportedLngs: LANGS as unknown as string[],
  interpolation: { escapeValue: false },
  returnNull: false,
});

const apply = (lng: string) => {
  document.documentElement.lang = lng;
  try {
    window.localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    /* ignore */
  }
};
apply(i18n.language);
i18n.on('languageChanged', apply);

export default i18n;
