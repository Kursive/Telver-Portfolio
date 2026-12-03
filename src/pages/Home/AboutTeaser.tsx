import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button/Button';
import { LazyVideo } from '../../components/Media/LazyVideo';
import { Reveal } from '../../components/Reveal/Reveal';
import { SITE } from '../../data/site';
import styles from './AboutTeaser.module.css';

/** Short About block on the home page; the vertical video lives here, below the Hero and the works. */
export function AboutTeaser() {
  const { t } = useTranslation();

  return (
    <section className={styles.section} aria-labelledby="about-teaser-title">
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.media}>
          <div className={styles.frame}>
            <LazyVideo
              name="about-vertical"
              poster="images/posters/about-vertical.webp"
              width={1080}
              height={1334}
              label={t('aboutTeaser.videoLabel')}
            />
          </div>
        </Reveal>

        <Reveal className={styles.text} delay={0.1}>
          <p className={`label ${styles.label}`}>(03) {t('aboutTeaser.label')}</p>
          <h2 id="about-teaser-title" className={`display ${styles.title}`}>
            {t('aboutTeaser.title')}
          </h2>
          <p className={styles.lead}>{t('aboutTeaser.p1')}</p>
          <p className={styles.body}>{t('aboutTeaser.p2')}</p>
          <p className={styles.body}>{t('aboutTeaser.p3')}</p>
          <div className={styles.actions}>
            <Button to="/about">{t('aboutTeaser.more')}</Button>
            <Button href={SITE.telegramUrl} variant="ghost" icon="telegram">
              {t('aboutTeaser.contact')}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
