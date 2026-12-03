import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/Reveal/Reveal';
import styles from './Intro.module.css';

function Word({ word, index, count, progress }: { word: string; index: number; count: number; progress: MotionValue<number> }) {
  const start = index / count;
  const end = Math.min(1, start + 2.2 / count);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  return (
    <>
      <m.span style={{ opacity }}>{word}</m.span>{' '}
    </>
  );
}

/** Statement whose words light up as the section scrolls through the viewport. */
function ScrollWords({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.55'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={styles.statement}>
      {words.map((w, i) =>
        reduce ? (
          <span key={`${i}-${w}`}>{w} </span>
        ) : (
          <Word key={`${i}-${w}`} word={w} index={i} count={words.length} progress={scrollYProgress} />
        ),
      )}
    </p>
  );
}

export function Intro() {
  const { t } = useTranslation();
  const facts = t('intro.facts', { returnObjects: true }) as Array<{ value: string; text: string }>;

  return (
    <section className={styles.intro} aria-labelledby="intro-label">
      <div className={`container ${styles.grid}`}>
        <p id="intro-label" className={`label ${styles.label}`}>
          (01) {t('intro.label')}
        </p>
        <ScrollWords text={t('intro.statement')} />
      </div>

      <dl className={`container ${styles.facts}`}>
        {facts.map((f, i) => (
          <Reveal key={f.value} delay={i * 0.08} className={styles.fact}>
            <dt>{f.value}</dt>
            <dd>{f.text}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
