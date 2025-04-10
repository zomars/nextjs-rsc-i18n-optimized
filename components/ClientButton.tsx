'use client';
import { useT } from '@/utils/useT';

export default function ClientButton({ label }: { label?: string }) {
  const t = useT();
  return <button>{label ?? t('about.cta')}</button>;
}
