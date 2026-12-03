import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Project } from '../../data/projects';
import { ProjectCover } from './ProjectCover';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  index: number;
}

/**
 * Catalog card on /work: the cover with its name underneath.
 * With a Dprofile link the cover and the name open the case in a new tab; without one the card is a
 * plain picture with its caption (no hover effect, nothing that looks clickable).
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const { t } = useTranslation();
  const url = project.dprofileUrl;
  const cover = <ProjectCover project={project} sizes="(max-width: 899px) 100vw, 58vw" priority={index === 0} />;

  return (
    <article className={styles.card}>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className={styles.cover} data-card="true" tabIndex={-1} aria-hidden="true">
          {cover}
        </a>
      ) : (
        <div className={styles.cover}>{cover}</div>
      )}

      <div className={styles.caption}>
        <h3 className={styles.title}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} — ${t('work.openCase')}`}>
              {project.title}
              <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : (
            project.title
          )}
        </h3>
      </div>
    </article>
  );
}
