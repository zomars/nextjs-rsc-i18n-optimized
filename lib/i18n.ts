import { createTranslator } from 'next-intl';
import en from '../messages/en.json';
import es from '../messages/es.json';

type MessageType = typeof en;
type Messages = {
  en: MessageType;
  es: MessageType;
};

const messages: Messages = { en, es };

export function getMessages(locale: keyof Messages | string): Record<string, string> {
  return messages[locale as keyof Messages] ?? messages['en'];
}

export function getTranslator(locale: string) {
  return createTranslator({ locale, messages: getMessages(locale) });
}

export function getNamespacedTranslator(locale: string, namespace: 'home' | 'about') {
  const baseTranslator = getTranslator(locale);
  return (key: string) => baseTranslator(`${namespace}.${key}`);
}
