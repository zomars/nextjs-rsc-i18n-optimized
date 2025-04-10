import { getTranslator } from '@/lib/i18n';
import ClientButton from '@/components/ClientButton';

export default async function About({ params: { locale } }: { params: { locale: string } }) {
  const t = getTranslator(locale);
  const btnLabel = t('about.cta');

  return (
    <div>
      <h1>{t('about.title')}</h1>
      <ClientButton label={btnLabel} />
    </div>
  );
}
