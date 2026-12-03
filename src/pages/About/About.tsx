import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button/Button';
import { CopyEmailButton } from '../../components/CopyEmail/CopyEmail';
import { LazyVideo } from '../../components/Media/LazyVideo';
import { Reveal } from '../../components/Reveal/Reveal';
import { CLIENT_IDS, SITE } from '../../data/site';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import styles from './About.module.css';

interface Item {
  title: string;
  text: string;
}

export default function About() {
  const { t } = useTranslation();
  useDocumentMeta(t('meta.about.title'), t('meta.about.description'));

  const directions = t('about.directions', { returnObjects: true }) as Item[];
  const approach = t('about.approach', { returnObjects: true }) as Item[];
  const num = (i: number) => String(i + 1).padStart(2, '0');

  // Shown under the portrait on desktop (the column is sticky, so the link stays in view)
  // and with the other CTAs on narrow screens; CSS shows exactly one of the two.
  const dprofile = (
    <Button href={SITE.dprofileUrl} icon="out" variant="ghost">
      {t('about.dprofileCta')}
    </Button>
  );

  return (
    <div className={styles.page}>
      <header className={`container ${styles.head}`}>
        <div className={styles.headText}>
          <p className={`label ${styles.label}`}>(01) {t('about.label')}</p>
          <h1 className={`display ${styles.title}`}>{t('about.title')}</h1>
          <p className={styles.lead}>{t('about.p1')}</p>
          <p className={styles.body}>{t('about.p2')}</p>
          <p className={styles.body}>{t('about.p3')}</p>
          <div className={styles.actions}>
            <Button href={SITE.telegramUrl} icon="telegram">
              {t('contact.ctaTelegram')}
            </Button>
            <CopyEmailButton label={t('contact.ctaEmail')} />
          </div>
          <div className={styles.portfolioInline}>{dprofile}</div>
        </div>

        <div className={styles.media}>
          <div className={styles.frame}>
            <LazyVideo
              name="about-vertical"
              poster="images/posters/about-vertical.webp"
              width={1080}
              height={1334}
              label={t('about.videoLabel')}
            />
          </div>
          <div className={styles.portfolioSide}>{dprofile}</div>
        </div>
      </header>

      <section className={`container ${styles.section}`} aria-labelledby="exp-title">
        <Reveal className={styles.sectionHead}>
          <p className={`label ${styles.label}`}>(02)</p>
          <h2 id="exp-title" className={styles.sectionTitle}>
            {t('about.experienceTitle')}
          </h2>
        </Reveal>
        <Reveal className={styles.experience} delay={0.05}>
          <p className={`display ${styles.period}`}>{t('about.experiencePeriod')}</p>
          <p className={`display ${styles.role}`}>{t('about.experienceRole')}</p>
          <p className={styles.experienceText}>{t('about.experienceText')}</p>
        </Reveal>
      </section>

      <section className={`container ${styles.section}`} aria-labelledby="dir-title">
        <Reveal className={styles.sectionHead}>
          <p className={`label ${styles.label}`}>(03)</p>
          <h2 id="dir-title" className={styles.sectionTitle}>
            {t('about.directionsTitle')}
          </h2>
        </Reveal>
        <ul className={styles.list}>
          {directions.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 0.05} className={styles.listItem}>
              <span className={styles.num} aria-hidden="true">
                {num(i)}
              </span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className={`container ${styles.section}`} aria-labelledby="appr-title">
        <Reveal className={styles.sectionHead}>
          <p className={`label ${styles.label}`}>(04)</p>
          <h2 id="appr-title" className={styles.sectionTitle}>
            {t('about.approachTitle')}
          </h2>
        </Reveal>
        <ul className={`${styles.list} ${styles.three}`}>
          {approach.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 0.06} className={styles.listItem}>
              <span className={styles.num} aria-hidden="true">
                {num(i)}
              </span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className={`container ${styles.section}`} aria-labelledby="clients-title">
        <Reveal className={styles.sectionHead}>
          <p className={`label ${styles.label}`}>(05)</p>
          <h2 id="clients-title" className={styles.sectionTitle}>
            {t('about.clientsTitle')}
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <ul className={styles.brands}>
            {CLIENT_IDS.map((id) => (
              <li key={id}>{t(`clients.${id}`)}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className={`container ${styles.cta}`}>
        <Reveal>
          <h2 className={`display ${styles.ctaTitle}`}>{t('about.ctaTitle')}</h2>
          <div className={styles.actions}>
            <Button href={SITE.telegramUrl} icon="telegram">
              {t('contact.ctaTelegram')}
            </Button>
            <Button to="/work" variant="ghost">
              {t('works.all')}
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
