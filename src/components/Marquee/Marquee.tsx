import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './Marquee.module.css';

/** How many times the phrase repeats inside one group; one group is always wider than a 4K screen. */
const COPIES = 6;

interface MarqueeProps {
  /** Scroll to the right instead of the left (alternate it between neighbours) */
  reverse?: boolean;
  /** Drop the bottom hairline when the next section already draws its own top border */
  flush?: boolean;
}

/**
 * Slow, seamless ticker that ties the home-page sections together.
 * Two identical groups sit side by side and the track slides exactly one group-width, so the loop
 * restarts on an identical frame — no jump, no gap. Pure CSS (compositor-only transform),
 * decorative (aria-hidden) and static under prefers-reduced-motion.
 */
export function Marquee({ reverse = false, flush = false }: MarqueeProps) {
  const { t } = useTranslation();
  const parts = t('marquee').split(' · ');

  const group = (id: string) => (
    <div className={styles.group} key={id}>
      {Array.from({ length: COPIES }, (_, i) => (
        <span className={styles.item} key={i}>
          {parts.map((part, j) => (
            <Fragment key={j}>
              <span className={j === parts.length - 1 ? styles.accent : undefined}>{part}</span>
              <span className={styles.dot}>·</span>
            </Fragment>
          ))}
        </span>
      ))}
    </div>
  );

  return (
    <div className={styles.marquee} data-reverse={reverse} data-flush={flush} aria-hidden="true">
      <div className={styles.track}>
        {group('a')}
        {group('b')}
      </div>
    </div>
  );
}
