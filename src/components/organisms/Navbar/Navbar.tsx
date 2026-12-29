import { ExternalLink } from 'lucide-react';
import { COPY, LIVE_APP_URL, type Lang } from '../../../data/cilukataData';
import { Button, LangToggle, ScrollProgress } from '../../atoms';

export interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function Navbar({ lang, onLangChange }: NavbarProps) {
  return (
    <header className="nav nav-enter">
      <ScrollProgress />
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <img src="/ikon.svg" alt="Cilukata mascot" className="brand-mascot" />
          <span>Cilukata</span>
          <span className="brand-tag">PWA</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#overview">{COPY.nav.overview[lang]}</a>
          <a href="#languages">{COPY.nav.languages[lang]}</a>
          <a href="#features">{COPY.nav.features[lang]}</a>
          <a href="#architecture">{COPY.nav.architecture[lang]}</a>
          <a href="#roadmap">{COPY.nav.roadmap[lang]}</a>
        </nav>

        <div className="nav-actions">
          <LangToggle lang={lang} onChange={onLangChange} />
          <Button href={LIVE_APP_URL} variant="primary" size="sm" external>
            {COPY.nav.liveApp[lang]}
            <ExternalLink size={14} />
          </Button>
        </div>
      </div>
    </header>
  );
}
