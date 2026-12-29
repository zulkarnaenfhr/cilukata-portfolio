import { BookOpen, Layers, Map, PenTool, ShieldCheck, Video } from 'lucide-react';
import { COPY, FEATURES, type Lang } from '../../../data/cilukataData';
import { Reveal } from '../../atoms';
import { FeatureCard, SectionHeader } from '../../molecules';

export interface FeaturesSectionProps {
  lang: Lang;
}

function getFeatureIcon(name: (typeof FEATURES)[number]['icon']) {
  switch (name) {
    case 'Map':
      return <Map size={22} />;
    case 'Video':
      return <Video size={22} />;
    case 'PenTool':
      return <PenTool size={22} />;
    case 'BookOpen':
      return <BookOpen size={22} />;
    case 'Layers':
      return <Layers size={22} />;
    case 'ShieldCheck':
      return <ShieldCheck size={22} />;
  }
}

export function FeaturesSection({ lang }: FeaturesSectionProps) {
  return (
    <section id="features" className="section section-alt">
      <div className="container">
        <Reveal variant="up" duration={950}>
          <SectionHeader
            eyebrow={COPY.features.eyebrow[lang]}
            title={COPY.features.title[lang]}
          />
        </Reveal>

        <div className="features-grid">
          {FEATURES.map((feature, index) => (
            <Reveal
              key={feature.id}
              variant="up"
              delay={100 + index * 120}
              duration={950}
              className="reveal-fill"
            >
              <FeatureCard
                icon={getFeatureIcon(feature.icon)}
                color={feature.color}
                bg={feature.bg}
                route={feature.route}
                title={feature.title[lang]}
                desc={feature.desc[lang]}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
