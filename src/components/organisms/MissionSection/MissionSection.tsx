import { HeartHandshake, Sparkles, WifiOff } from 'lucide-react';
import { COPY, type Lang } from '../../../data/cilukataData';
import { Reveal } from '../../atoms';
import { PillarCard, SectionHeader } from '../../molecules';

export interface MissionSectionProps {
  lang: Lang;
}

const PILLAR_ICONS = [
  <Sparkles key="spark" size={20} />,
  <HeartHandshake key="heart" size={20} />,
  <WifiOff key="wifi" size={20} />,
];

export function MissionSection({ lang }: MissionSectionProps) {
  return (
    <section id="overview" className="section section-alt">
      <div className="container mission-grid">
        <Reveal variant="left" duration={1050} className="mission-copy">
          <SectionHeader
            eyebrow={COPY.mission.eyebrow[lang]}
            title={COPY.mission.title[lang]}
          />
          <p>{COPY.mission.p1[lang]}</p>
          <p>{COPY.mission.p2[lang]}</p>
        </Reveal>

        <div className="pillar-list">
          {COPY.mission.pillars.map((pillar, index) => (
            <Reveal
              key={pillar.title.en}
              variant="right"
              delay={140 + index * 160}
              duration={950}
            >
              <PillarCard
                icon={PILLAR_ICONS[index]}
                title={pillar.title[lang]}
                desc={pillar.desc[lang]}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
