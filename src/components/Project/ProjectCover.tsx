import { useTranslation } from 'react-i18next';
import type { Project } from '../../data/projects';
import { ResponsiveImage } from '../Media/ResponsiveImage';
import styles from './ProjectCover.module.css';

interface ProjectCoverProps {
  project: Project;
  /** `sizes` hint for the wide cover image */
  sizes: string;
  priority?: boolean;
}

/**
 * Wide cover of a project. When the project has a phone screen it peeks over
 * the bottom-right corner. Hover/focus motion is driven by an ancestor that
 * carries `data-card`.
 */
export function ProjectCover({ project, sizes, priority }: ProjectCoverProps) {
  const { t } = useTranslation();
  const alt = (id: string) => t(`projects.${project.slug}.alt.${id}`);

  return (
    <div className={styles.cover}>
      <ResponsiveImage
        className={styles.main}
        image={project.cover}
        alt={alt(project.cover.id)}
        sizes={sizes}
        priority={priority}
      />
      {project.coverPhone && (
        <div className={styles.phone}>
          <ResponsiveImage
            className={styles.phoneImg}
            image={project.coverPhone}
            alt=""
            sizes="(max-width: 899px) 30vw, 14vw"
          />
        </div>
      )}
    </div>
  );
}
