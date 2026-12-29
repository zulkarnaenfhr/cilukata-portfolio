import { COPY, ROADMAP, type Lang } from '../../../data/cilukataData';
import { Reveal } from '../../atoms';
import { RoadmapCard, SectionHeader } from '../../molecules';

export interface RoadmapSectionProps {
  lang: Lang;
}

export function RoadmapSection({ lang }: RoadmapSectionProps) {
  return (
    <section id="roadmap" className="section section-alt">
      <div className="container">
        <Reveal variant="up" duration={950}>
          <SectionHeader
            eyebrow={COPY.roadmap.eyebrow[lang]}
            title={COPY.roadmap.title[lang]}
          />
        </Reveal>

        <div className="roadmap-grid">
          {ROADMAP.map((phase, index) => (
            <Reveal
              key={phase.phase}
              variant="up"
              delay={120 + index * 180}
              duration={1000}
              className="reveal-fill"
            >
              <RoadmapCard
                phase={phase.phase}
                status={phase.status[lang]}
                badgeColor={phase.badgeColor}
                badgeBg={phase.badgeBg}
                title={phase.title[lang]}
                items={phase.items[lang]}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
