import { Suspense } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Footer } from '../components/Footer/Footer';
import { Header } from '../components/Header/Header';
import styles from './MainLayout.module.css';

/**
 * Page chrome + route transitions. `useOutlet()` captures the element per render, so the
 * outgoing page keeps showing its own content while it fades out (mode="wait").
 */
export function MainLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();

  return (
    <>
      <a className="skip-link" href="#main">
        {t('nav.skip')}
      </a>
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <m.main
          id="main"
          key={pathname}
          tabIndex={-1}
          className={styles.main}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<div className={styles.loading} role="status" aria-label={t('loading')} />}>
            {outlet}
          </Suspense>
        </m.main>
      </AnimatePresence>
      <Footer />
    </>
  );
}
