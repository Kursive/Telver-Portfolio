import { useTranslation } from 'react-i18next';
import { LANGS, type Lang } from '../../i18n';
import styles from './LangSwitch.module.css';

/** RU / EN toggle. Switches instantly (no reload); the choice is persisted by i18n.ts. */
export function LangSwitch() {
  const { t, i18n } = useTranslation();
  const current = (i18n.resolvedLanguage ?? i18n.language) as Lang;

  return (
    <div className={styles.switch} role="group" aria-label={t('nav.language')}>
      {LANGS.map((lng, i) => (
        <span className={styles.item} key={lng}>
          {i > 0 && (
            <span className={styles.sep} aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            lang={lng}
            className={styles.btn}
            aria-pressed={current === lng}
            aria-label={lng === 'ru' ? t('nav.langRu') : t('nav.langEn')}
            onClick={() => void i18n.changeLanguage(lng)}
          >
            {lng.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
