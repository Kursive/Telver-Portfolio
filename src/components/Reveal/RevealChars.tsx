import { m, useReducedMotion } from 'framer-motion';
import styles from './RevealChars.module.css';

interface RevealCharsProps {
  /** Words are kept together; each word is its own inline-block. */
  text: string;
  delay?: number;
  stagger?: number;
}

/**
 * Letter-by-letter rise inside a mask. The visible letters are aria-hidden;
 * the parent heading should carry an aria-label with the plain text.
 */
export function RevealChars({ text, delay = 0, stagger = 0.035 }: RevealCharsProps) {
  const reduce = useReducedMotion();
  let index = 0;
  return (
    <>
      {text.split(' ').map((word, w) => (
        <span className={styles.word} aria-hidden="true" key={`${word}-${w}`}>
          {Array.from(word).map((ch, i) => {
            const d = delay + index++ * stagger;
            return (
              <span className={styles.mask} key={`${ch}-${i}`}>
                <m.span
                  className={styles.char}
                  initial={reduce ? false : { y: '112%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: d, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </m.span>
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}
