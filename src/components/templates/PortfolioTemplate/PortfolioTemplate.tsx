import type { Lang } from '../../../data/cilukataData';
import {
  ArchitectureSection,
  CtaSection,
  FeaturesSection,
  Footer,
  HeroSection,
  LanguagesSection,
  MissionSection,
  Navbar,
  RoadmapSection,
} from '../../organisms';

export interface PortfolioTemplateProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function PortfolioTemplate({ lang, onLangChange }: PortfolioTemplateProps) {
  return (
    <>
      <Navbar lang={lang} onLangChange={onLangChange} />
      <main>
        <HeroSection lang={lang} />
        <MissionSection lang={lang} />
        <LanguagesSection lang={lang} />
        <FeaturesSection lang={lang} />
        <ArchitectureSection lang={lang} />
        <RoadmapSection lang={lang} />
        <CtaSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
