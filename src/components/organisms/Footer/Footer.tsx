import { COPY, type Lang } from '../../../data/cilukataData';
import { Reveal } from '../../atoms';

export interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="footer">
      <Reveal variant="fade" duration={1000}>
        <div className="container footer-inner">
          <div className="footer-left">
            <img src="/ikon.svg" alt="Cilukata logo" />
            <div>
              <strong style={{ color: 'var(--ink)' }}>Cilukata</strong>
              <div>{COPY.footer.tagline[lang]}</div>
            </div>
          </div>
          <div>{COPY.footer.note[lang]}</div>
        </div>
      </Reveal>
    </footer>
  );
}
