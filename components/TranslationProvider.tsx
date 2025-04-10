'use client';
import { createContext, useContext } from 'react';

const TranslationContext = createContext<Record<string, string>>({});

export const TranslationProvider = ({ messages, children }: { messages: Record<string, string>; children: React.ReactNode }) => {
  return (
    <TranslationContext.Provider value={messages}>{children}</TranslationContext.Provider>
  );
};

export const useTranslations = () => useContext(TranslationContext);
