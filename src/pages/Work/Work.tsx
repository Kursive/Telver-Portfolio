import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button/Button';
import { ProjectCard } from '../../components/Project/ProjectCard';
import { CATEGORY_ORDER, PROJECTS, usedCategories, type CategoryId } from '../../data/projects';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import styles from './Work.module.css';

const isCategory = (v: string | null): v is CategoryId => v !== null && (CATEGORY_ORDER as string[]).includes(v);

export default function Work() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [params, setParams] = useSearchParams();
  useDocumentMeta(t('meta.work.title'), t('meta.work.description'));

  const raw = params.get('category');
  const active: CategoryId | 'all' = isCategory(raw) ? raw : 'all';
  const filters = usedCategories(); // only disciplines that really contain work
  const visible = active === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(active));
  const countFor = (c: CategoryId) => PROJECTS.filter((p) => p.categories.includes(c)).length;

  const select = (c: CategoryId | 'all') => {
    const next = new URLSearchParams(params);
    if (c === 'all') next.delete('category');
    else next.set('category', c);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <div className={styles.page}>
      <header className={`container ${styles.head}`}>
        <p className={`label ${styles.label}`}>({t('work.label')})</p>
        <h1 className={`display ${styles.title}`}>{t('work.title')}</h1>
        <p className={styles.intro}>{t('work.intro')}</p>
      </header>

      <div className={`container ${styles.bar}`}>
        <div className={styles.filters} role="group" aria-label={t('work.filterLabel')}>
          <button type="button" className={styles.filter} aria-pressed={active === 'all'} onClick={() => select('all')}>
            {t('work.all')}
            <sup>{PROJECTS.length}</sup>
          </button>
          {filters.map((c) => (
            <button key={c} type="button" className={styles.filter} aria-pressed={active === c} onClick={() => select(c)}>
              {t(`categories.${c}`)}
              <sup>{countFor(c)}</sup>
            </button>
          ))}
        </div>
        <p className={styles.count} aria-live="polite">
          {t('work.count', { count: visible.length })}
        </p>
      </div>

      <div className="container">
        <AnimatePresence mode="wait" initial={false}>
          {visible.length > 0 ? (
            <m.ul
              key={active}
              className={styles.grid}
              initial={reduce ? false : 'hidden'}
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              variants={{ show: { transition: { staggerChildren: 0.09 } } }}
            >
              {visible.map((project, i) => (
                <m.li
                  key={project.id}
                  className={styles.item}
                  variants={{
                    hidden: { opacity: 0, y: 28 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  <ProjectCard project={project} index={i} />
                </m.li>
              ))}
            </m.ul>
          ) : (
            <m.div
              key="empty"
              className={styles.empty}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="display">{t('work.emptyTitle')}</h2>
              <p>{t('work.emptyText')}</p>
              <Button variant="ghost" onClick={() => select('all')}>
                {t('work.reset')}
              </Button>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
