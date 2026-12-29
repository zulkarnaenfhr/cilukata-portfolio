import type { ReactNode } from 'react';
import { Badge } from '../../atoms';

export interface FeatureCardProps {
  icon: ReactNode;
  color: string;
  bg: string;
  route: string;
  title: string;
  desc: string;
}

export function FeatureCard({ icon, color, bg, route, title, desc }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <div className="feature-top">
        <div className="feature-icon" style={{ backgroundColor: bg, color }}>
          {icon}
        </div>
        <Badge variant="route">{route}</Badge>
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </article>
  );
}
