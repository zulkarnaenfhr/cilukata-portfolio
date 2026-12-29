import type { ReactNode } from 'react';

export interface PillarCardProps {
  icon: ReactNode;
  title: string;
  desc: string;
}

export function PillarCard({ icon, title, desc }: PillarCardProps) {
  return (
    <article className="pillar-card">
      <div className="pillar-icon">{icon}</div>
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </article>
  );
}
