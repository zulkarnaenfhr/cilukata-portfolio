import { COPY, TECH_STACK, type Lang } from '../../../data/cilukataData';
import { Reveal } from '../../atoms';
import { SectionHeader, TechCard } from '../../molecules';

export interface ArchitectureSectionProps {
  lang: Lang;
}

export function ArchitectureSection({ lang }: ArchitectureSectionProps) {
  return (
    <section id="architecture" className="section">
      <div className="container">
        <Reveal variant="up" duration={950}>
          <SectionHeader
            eyebrow={COPY.architecture.eyebrow[lang]}
            title={COPY.architecture.title[lang]}
            subtitle={COPY.architecture.subtitle[lang]}
          />
        </Reveal>

        <div className="tech-grid">
          {TECH_STACK.map((group, index) => (
            <Reveal
              key={group.category.en}
              variant={index % 2 === 0 ? 'left' : 'right'}
              delay={120 + index * 130}
              duration={950}
              className="reveal-fill"
            >
              <TechCard
                category={group.category[lang]}
                items={group.items}
                note={group.note[lang]}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
