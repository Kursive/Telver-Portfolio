import { useRef, type MouseEvent } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button/Button';
import { HeroVideo, useHeroPlayback } from '../../components/HeroVideo/HeroVideo';
import { RevealChars } from '../../components/Reveal/RevealChars';
import { HERO_VARIANT } from '../../data/hero';
import { HERO_CLIENT_IDS, SITE } from '../../data/site';
import styles from './Hero.module.css';

/**
 * First screen. A full-bleed 16:9 portrait video is the centre of the composition;
 * the text sits on the left / right / bottom edges around the face:
 *   - bottom-left: role, positioning, CTAs
 *   - bottom-right: experience + clients
 *   - bottom edge: the name, set edge to edge
 */
export function Hero() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const opacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.25]);

  const playback = useHeroPlayback();
  const clients = HERO_CLIENT_IDS.map((id) => t(`clients.${id}`));
  const year = new Date().getFullYear();

  const toWorks = (e: MouseEvent<HTMLElement>) => {
    const target = document.getElementById('works');
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const [first, last] = SITE.name.split(' ');

  return (
    <section ref={ref} className={styles.hero} data-variant={HERO_VARIANT} aria-labelledby="hero-title">
      <m.div className={styles.media} style={reduce ? undefined : { scale, opacity }}>
        <HeroVideo playback={playback} />
      </m.div>
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.inner}>
        <p className={styles.eyebrow}>
          ({t('hero.eyebrow')} {year})
        </p>

        <div className={styles.lead}>
          <p className="label">{t('hero.role')}</p>
          <p className={styles.tagline}>{t('hero.tagline')}</p>
          <div className={styles.ctas}>
            <Button href="#works" icon="down" onClick={toWorks}>
              {t('hero.ctaWorks')}
            </Button>
            <Button href={SITE.telegramUrl} icon="telegram" variant="ghost">
              {t('hero.ctaTelegram')}
            </Button>
          </div>
        </div>

        <dl className={styles.facts}>
          <div className={styles.fact}>
            <dt className="label">{t('hero.experienceLabel')}</dt>
            <dd>
              <span className={styles.role}>{t('hero.experienceYears')}</span>
            </dd>
          </div>
          <div className={`${styles.fact} ${styles.brandsRow}`}>
            <dt className="label">{t('hero.clientsLabel')}</dt>
            <dd>
              <ul className={styles.brandList}>
                {clients.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <h1 id="hero-title" className={styles.name} aria-label={SITE.name}>
          <RevealChars text={first} delay={0.15} />
          <RevealChars text={last} delay={0.45} />
        </h1>
      </div>
    </section>
  );
}
