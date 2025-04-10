import { getTranslator } from '@/lib/i18n';

export default async function Home({ params: { locale } }: { params: { locale: string } }) {
  const t = getTranslator(locale);
  return <h1>{t('home.title')}</h1>;
}
