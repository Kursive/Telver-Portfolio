import { useTranslation } from 'react-i18next';
import { ContactBlock } from '../../components/ContactBlock/ContactBlock';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export default function Contact() {
  const { t } = useTranslation();
  useDocumentMeta(t('meta.contact.title'), t('meta.contact.description'));
  return <ContactBlock variant="page" index="(03)" />;
}
