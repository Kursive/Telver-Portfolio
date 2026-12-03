import { useTranslation } from 'react-i18next';
import { ContactBlock } from '../../components/ContactBlock/ContactBlock';
import { Marquee } from '../../components/Marquee/Marquee';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { AboutTeaser } from './AboutTeaser';
import { Hero } from './Hero';
import { Intro } from './Intro';
import { SelectedWorks } from './SelectedWorks';

export default function Home() {
  const { t } = useTranslation();
  useDocumentMeta(t('meta.home.title'), t('meta.home.description'));

  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <SelectedWorks />
      <Marquee flush />
      <AboutTeaser />
      <ContactBlock index="(04)" />
    </>
  );
}
