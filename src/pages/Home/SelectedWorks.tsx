import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/Reveal/Reveal';
import { FeaturedProject } from '../../components/Project/FeaturedProject';
import { FEATURED_PROJECTS } from '../../data/projects';
import styles from './SelectedWorks.module.css';

export function SelectedWorks() {
  const { t } = useTranslation();
  const featured = FEATURED_PROJECTS();

  return (
    <section id="works" className={styles.section} aria-labelledby="works-title">
      <div className="container">
        <Reveal className={styles.head}>
          <p className={`label ${styles.label}`}>(02) {t('works.label')}</p>
          <div className={styles.titleBlock}>
            <h2 id="works-title" className={`display ${styles.title}`}>
              {t('works.title')}
            </h2>
            <p className={styles.sub}>{t('works.sub')}</p>
          </div>
          <Link to="/work" className={styles.all}>
            {t('works.all')}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className={styles.list}>
          {featured.map((project, i) => (
            <FeaturedProject key={project.id} project={project} index={i} total={featured.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
