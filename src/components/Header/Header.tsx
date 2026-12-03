import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE } from '../../data/site';
import { CopyEmailLink } from '../CopyEmail/CopyEmail';
import { LangSwitch } from './LangSwitch';
import styles from './Header.module.css';

const NAV = [
  { to: '/work', key: 'work' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
] as const;

export function Header() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Scroll lock, Esc to close and a small focus trap while the menu is open
  useEffect(() => {
    if (!open) return;
    document.body.classList.add('is-locked');
    const focusables = () =>
      Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href], button') ?? []).concat(
        toggleRef.current ? [toggleRef.current] : [],
      );
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  return (
    <header className={styles.header} data-scrolled={scrolled || open}>
      <div className={styles.bar}>
        <Link to="/" className={styles.logo} aria-label={t('nav.home')}>
          <span className={styles.mark} aria-hidden="true">
            VT
          </span>
          <span className={styles.logoText}>{SITE.name}</span>
        </Link>

        <nav className={styles.nav} aria-label={t('nav.main')}>
          <ul>
            {NAV.map((item, i) => (
              <li key={item.to}>
                <NavLink to={item.to} className={styles.link}>
                  <span className={styles.num} aria-hidden="true">
                    0{i + 1}
                  </span>
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.tools}>
          <LangSwitch />
          <button
            ref={toggleRef}
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={menuRef}
            className={styles.sheet}
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className={styles.sheetList}>
              {NAV.map((item, i) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={styles.sheetLink} onClick={() => setOpen(false)}>
                    <span className={styles.num} aria-hidden="true">
                      0{i + 1}
                    </span>
                    {t(`nav.${item.key}`)}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className={styles.sheetContacts}>
              <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer">
                Telegram {SITE.telegramHandle}
              </a>
              <CopyEmailLink />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
