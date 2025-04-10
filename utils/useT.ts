import { useTranslations } from '@/components/TranslationProvider';

export function useT() {
  const messages = useTranslations();
  return (key: string, fallback?: string) => messages[key] ?? fallback ?? key;
}
