import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button/Button';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import styles from './NotFound.module.css';

export default function NotFound() {
  const { t } = useTranslation();
  useDocumentMeta(t('meta.notFound.title'), t('meta.notFound.description'));

  return (
    <section className={`container ${styles.section}`}>
      <p className={`display ${styles.code}`} aria-hidden="true">
        404
      </p>
      <h1 className={`display ${styles.title}`}>{t('notFound.title')}</h1>
      <p className={styles.text}>{t('notFound.text')}</p>
      <div className={styles.actions}>
        <Button to="/" icon="arrow">
          {t('notFound.home')}
        </Button>
        <Button to="/work" icon="arrow" variant="ghost">
          {t('notFound.work')}
        </Button>
      </div>
    </section>
  );
}
