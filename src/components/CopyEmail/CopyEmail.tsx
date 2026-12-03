import { useEffect, useRef, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE } from '../../data/site';
import { useCopyText, type CopyState } from '../../hooks/useCopyText';
import { Button } from '../Button/Button';
import styles from './CopyEmail.module.css';

/**
 * Two labels stacked in one grid cell: the box is as wide as the longer one, so swapping
 * "Написать на почту" ↔ "Скопировано!" never moves the layout around it.
 */
export function SwapText({ idle, done, on }: { idle: ReactNode; done: ReactNode; on: boolean }) {
  return (
    <span className={styles.swap} data-on={on}>
      <span className={styles.a} aria-hidden={on}>
        {idle}
      </span>
      <span className={styles.b} aria-hidden={!on}>
        {done}
      </span>
    </span>
  );
}

/** Screen-reader announcement + the manual-copy fallback chip, shared by every email control. */
export function CopyFeedback({ state, onDismiss }: { state: CopyState; onDismiss: () => void }) {
  const { t } = useTranslation();
  const addr = useRef<HTMLSpanElement>(null);

  // Copy was refused: pre-select the address so Ctrl/⌘+C (or long-press → Copy) just works.
  useEffect(() => {
    if (state !== 'error' || !addr.current) return;
    const sel = window.getSelection();
    if (!sel) return;
    const range = document.createRange();
    range.selectNodeContents(addr.current);
    sel.removeAllRanges();
    sel.addRange(range);
  }, [state]);

  // The hint is transient: Escape or a press outside it closes it
  useEffect(() => {
    if (state !== 'error') return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onDismiss();
    const onDown = (e: PointerEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest('[role="alert"]')) onDismiss();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [state, onDismiss]);

  return (
    <>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'copied' ? t('copy.done') : ''}
      </span>
      {state === 'error' && (
        <span className={styles.fallback} role="alert">
          {t('copy.error')} <span ref={addr} className={styles.addr}>{SITE.email}</span>
        </span>
      )}
    </>
  );
}

interface CopyEmailButtonProps {
  /** Visible label while idle. Defaults to the address itself. */
  label?: ReactNode;
  variant?: 'primary' | 'ghost';
}

/** CTA button: copies the address, flips to "Скопировано! ✓", then returns on its own. */
export function CopyEmailButton({ label, variant = 'ghost' }: CopyEmailButtonProps) {
  const { t } = useTranslation();
  const { state, copy, reset } = useCopyText(SITE.email);
  const done = state === 'copied';

  return (
    <span className={styles.wrap}>
      <Button
        variant={variant}
        icon={done ? 'check' : 'mail'}
        onClick={copy}
        state={done ? 'done' : undefined}
      >
        <SwapText idle={label ?? SITE.email} done={t('copy.done')} on={done} />
      </Button>
      <CopyFeedback state={state} onDismiss={reset} />
    </span>
  );
}

/** Text-link flavour for the footer and the mobile menu: the address, swapped for "Скопировано!". */
export function CopyEmailLink({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { state, copy, reset } = useCopyText(SITE.email);
  const done = state === 'copied';

  return (
    <span className={`${styles.wrap} ${styles.inlineWrap}`}>
      <button type="button" className={className} onClick={copy} data-state={done ? 'done' : undefined}>
        <SwapText
          idle={SITE.email}
          done={
            <span className={styles.doneInline}>
              <Check size={16} strokeWidth={2} aria-hidden="true" />
              {t('copy.done')}
            </span>
          }
          on={done}
        />
        <span className="sr-only"> — {t('copy.hint')}</span>
      </button>
      <CopyFeedback state={state} onDismiss={reset} />
    </span>
  );
}
