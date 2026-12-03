import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const setContent = (selector: string, value: string) => {
  const el = document.head.querySelector<HTMLMetaElement>(selector);
  if (el) el.content = value;
};

/** Sets <title>, description, Open Graph text and locale for the current route + language. */
export function useDocumentMeta(title: string, description: string): void {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  useEffect(() => {
    document.title = title;
    setContent('meta[name="description"]', description);
    setContent('meta[property="og:title"]', title);
    setContent('meta[property="og:description"]', description);
    setContent('meta[property="og:locale"]', lang === 'en' ? 'en_US' : 'ru_RU');
    setContent('meta[property="og:locale:alternate"]', lang === 'en' ? 'ru_RU' : 'en_US');
  }, [title, description, lang]);
}
