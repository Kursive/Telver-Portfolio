import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE } from '../../data/site';
import { CopyEmailLink } from '../CopyEmail/CopyEmail';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.name}>{SITE.name}</p>
          <p className={styles.tagline}>{t('footer.tagline')}</p>
        </div>

        <nav className={styles.col} aria-label={t('footer.navigation')}>
          <p className="label">{t('footer.navigation')}</p>
          <ul>
            <li>
              <Link to="/work">{t('nav.work')}</Link>
            </li>
            <li>
              <Link to="/about">{t('nav.about')}</Link>
            </li>
            <li>
              <Link to="/contact">{t('nav.contact')}</Link>
            </li>
          </ul>
        </nav>

        <div className={styles.col}>
          <p className="label">{t('footer.contacts')}</p>
          <ul>
            <li>
              <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer">
                Telegram {SITE.telegramHandle}
              </a>
            </li>
            <li>
              <CopyEmailLink />
            </li>
            <li>
              <a href={SITE.telegramChannelUrl} target="_blank" rel="noopener noreferrer">
                {t('footer.telegramChannel')} {SITE.telegramChannelHandle}
              </a>
            </li>
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram {SITE.instagramHandle}
              </a>
            </li>
            <li>
              <a href={SITE.dprofileUrl} target="_blank" rel="noopener noreferrer">
                {t('footer.dprofile')}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>{t('footer.rights', { year })}</p>
        <button type="button" className={styles.top} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {t('footer.top')}
          <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
