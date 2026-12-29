import { ArrowUpRight, Flame, WifiOff } from 'lucide-react';
import { COPY, GLOBAL_STATS, LIVE_APP_URL, type Lang } from '../../../data/cilukataData';
import { Badge, Button, Reveal } from '../../atoms';
import { StatItem } from '../../molecules';

export interface HeroSectionProps {
  lang: Lang;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const locale = lang === 'id' ? 'id-ID' : 'en-US';

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <Reveal variant="down" delay={60} duration={850}>
            <Badge variant="eyebrow" withDot>
              {COPY.hero.badge[lang]}
            </Badge>
          </Reveal>

          <Reveal variant="up" delay={180} duration={1050}>
            <h1>{COPY.hero.title[lang]}</h1>
          </Reveal>

          <Reveal variant="up" delay={320} duration={1000}>
            <p className="hero-subtitle">{COPY.hero.subtitle[lang]}</p>
          </Reveal>

          <Reveal variant="up" delay={440} duration={950}>
            <div className="hero-cta">
              <Button href={LIVE_APP_URL} variant="primary" external>
                {COPY.hero.ctaPrimary[lang]}
                <ArrowUpRight size={17} />
              </Button>
              <Button href="#languages" variant="secondary">
                {COPY.hero.ctaSecondary[lang]}
              </Button>
            </div>
          </Reveal>

          <Reveal variant="fade" delay={560} duration={1100}>
            <div className="hero-stats">
              <StatItem value={String(GLOBAL_STATS.languages)} label={COPY.hero.statLabels.languages[lang]} />
              <StatItem value={GLOBAL_STATS.units.toLocaleString(locale)} label={COPY.hero.statLabels.units[lang]} />
              <StatItem value={GLOBAL_STATS.lessons.toLocaleString(locale)} label={COPY.hero.statLabels.lessons[lang]} />
              <StatItem value={GLOBAL_STATS.exercises.toLocaleString(locale)} label={COPY.hero.statLabels.exercises[lang]} />
            </div>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={260} duration={1150} className="hero-visual">
          <div className="floating-pill top float-slow-a">
            <WifiOff size={14} color="#0F5257" />
            Offline PWA Ready
          </div>

          <div className="showcase-card float-card">
            <div className="mascot-row">
              <img
                src="/ikon.svg"
                alt="Cilukata panda mascot wearing orange headphones"
                className="mascot-bob"
              />
              <div className="mascot-meta">
                <strong>Cilukata Web</strong>
                <span>Mandarin · English · Japanese</span>
              </div>
            </div>

            <div className="lang-chips">
              <div className="lang-chip chip-hover">
                <span className="glyph">你好</span>
                <div className="meta">
                  <strong>Mandarin</strong>
                  <span>74 units · 634 lessons</span>
                </div>
              </div>
              <div className="lang-chip chip-hover">
                <span className="glyph" style={{ fontFamily: 'var(--font-sans)' }}>
                  Hello
                </span>
                <div className="meta">
                  <strong>English</strong>
                  <span>50 units · 423 lessons</span>
                </div>
              </div>
              <div className="lang-chip chip-hover">
                <span className="glyph" style={{ fontFamily: 'var(--font-jp)' }}>
                  こんにちは
                </span>
                <div className="meta">
                  <strong>Japanese · N5–N1</strong>
                  <span>218 units · 1,107 lessons</span>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-pill bottom float-slow-b">
            <Flame size={14} color="#E9A23B" />
            {lang === 'id' ? 'Hati Tak Terbatas & Mode Anak' : 'Unlimited Hearts & Kids Mode'}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
