import { useTranslation } from 'react-i18next';
import type { Project } from '../../data/projects';
import { Button } from '../Button/Button';
import { Reveal } from '../Reveal/Reveal';
import { ProjectCover } from './ProjectCover';
import styles from './FeaturedProject.module.css';

interface FeaturedProjectProps {
  project: Project;
  index: number;
  total: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Home «Кейсы» row: big cover on one side, text on the other, alternating.
 * There is no case-study page: with a Dprofile link the cover, the title and the button open it in a new tab,
 * without one the row is a plain cover with its text.
 */
export function FeaturedProject({ project, index, total }: FeaturedProjectProps) {
  const { t } = useTranslation();
  const tags = t(`projects.${project.slug}.tags`, { returnObjects: true }) as string[];
  const flipped = index % 2 === 1;
  const url = project.dprofileUrl;
  const cover = <ProjectCover project={project} sizes="(max-width: 899px) 100vw, 64vw" priority={index === 0} />;

  return (
    <article className={styles.row} data-flipped={flipped}>
      <Reveal className={styles.media}>
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.coverLink}
            data-card="true"
            tabIndex={-1}
            aria-hidden="true"
          >
            {cover}
          </a>
        ) : (
          <div className={styles.coverLink}>{cover}</div>
        )}
      </Reveal>

      <Reveal className={styles.text} delay={0.1}>
        <p className={styles.index}>
          {pad(index + 1)} / {pad(total)}
        </p>
        <h3 className={styles.title}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className={styles.summary}>{t(`projects.${project.slug}.summary`)}</p>
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {url && (
          <Button href={url} icon="out" variant="ghost">
            {t('works.view')}
          </Button>
        )}
      </Reveal>
    </article>
  );
}
