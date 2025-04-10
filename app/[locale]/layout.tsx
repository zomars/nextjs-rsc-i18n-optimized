import { ReactNode } from 'react';
import { getMessages } from '@/lib/i18n';
import { TranslationProvider } from '@/components/TranslationProvider';

export default async function LocaleLayout({ children, params: { locale } }: { children: ReactNode; params: { locale: string } }) {
  const messages = getMessages(locale);
  return <TranslationProvider messages={messages}>{children}</TranslationProvider>;
}
