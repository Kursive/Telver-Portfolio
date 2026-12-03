import { ArrowUpRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE } from '../../data/site';
import { useCopyText } from '../../hooks/useCopyText';
import { CopyFeedback, SwapText } from '../CopyEmail/CopyEmail';
import { Reveal } from '../Reveal/Reveal';
import styles from './ContactBlock.module.css';

/** Outbound channels shown under the email row. */
const LINKS = [
  { key: 'telegramChannel', url: SITE.telegramChannelUrl, value: SITE.telegramChannelHandle },
  { key: 'instagram', url: SITE.instagramUrl, value: SITE.instagramHandle },
  { key: 'dprofile', url: SITE.dprofileUrl, value: SITE.dprofileHandle },
] as const;

interface ContactBlockProps {
  /** `page` renders the title as <h1> and adds room under the fixed header */
  variant?: 'section' | 'page';
  index?: string;
}

/**
 * Call to collaborate + the confirmed contact channels. There is no backend, so there is
 * deliberately no form: Telegram, the channel, Instagram and Dprofile are real links, the email row copies
 * the address to the clipboard.
 */
export function ContactBlock({ variant = 'section', index = '(04)' }: ContactBlockProps) {
  const { t } = useTranslation();
  const { state, copy, reset } = useCopyText(SITE.email);
  const done = state === 'copied';
  const Title = variant === 'page' ? 'h1' : 'h2';

  return (
    <section className={styles.section} data-variant={variant} aria-labelledby="contact-title" id="contact">
      <div className="container">
        <Reveal>
          <p className={`label ${styles.label}`}>
            {index} {t('contact.label')}
          </p>
          <Title id="contact-title" className={`display ${styles.title}`}>
            {t('contact.title')}
          </Title>
          <p className={styles.text}>{t('contact.text')}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className={styles.rows}>
            <li>
              <a className={styles.row} href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer">
                <span className={`label ${styles.rowLabel}`}>{t('contact.telegram')}</span>
                <span className={styles.rowValue}>{SITE.telegramHandle}</span>
                <span className={styles.arrow} aria-hidden="true">
                  <ArrowUpRight size={26} strokeWidth={1.5} />
                </span>
                <span className="sr-only">{t('contact.ctaTelegram')}</span>
              </a>
            </li>
            <li className={styles.copyItem}>
              <button
                type="button"
                className={styles.row}
                onClick={copy}
                data-state={done ? 'done' : undefined}
              >
                <span className={`label ${styles.rowLabel}`}>{t('contact.email')}</span>
                <span className={styles.rowValue}>
                  <SwapText idle={SITE.email} done={t('copy.done')} on={done} />
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  {done ? <Check size={26} strokeWidth={1.75} /> : <ArrowUpRight size={26} strokeWidth={1.5} />}
                </span>
                <span className="sr-only">
                  {t('contact.ctaEmail')} — {t('copy.hint')}
                </span>
              </button>
              <CopyFeedback state={state} onDismiss={reset} />
            </li>
            {LINKS.map((l) => (
              <li key={l.key}>
                <a className={styles.row} href={l.url} target="_blank" rel="noopener noreferrer">
                  <span className={`label ${styles.rowLabel}`}>{t(`contact.${l.key}`)}</span>
                  <span className={styles.rowValue}>{l.value}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowUpRight size={26} strokeWidth={1.5} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
