import { ArrowUpRight } from 'lucide-react';
import { COPY, LIVE_APP_URL, type Lang } from '../../../data/cilukataData';
import { Button, Reveal } from '../../atoms';

export interface CtaSectionProps {
  lang: Lang;
}

export function CtaSection({ lang }: CtaSectionProps) {
  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <div className="container">
        <Reveal variant="scale" duration={1100}>
          <div className="cta-banner cta-sheen">
            <div>
              <h2>{COPY.cta.title[lang]}</h2>
              <p>{COPY.cta.subtitle[lang]}</p>
            </div>
            <Button href={LIVE_APP_URL} variant="gold" external>
              {COPY.cta.button[lang]}
              <ArrowUpRight size={17} />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
