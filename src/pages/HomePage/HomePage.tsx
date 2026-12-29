import { useState } from 'react';
import { PortfolioTemplate } from '../../components/templates';
import type { Lang } from '../../data/cilukataData';

export function HomePage() {
  const [lang, setLang] = useState<Lang>('en');
  return <PortfolioTemplate lang={lang} onLangChange={setLang} />;
}
