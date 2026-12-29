import { Badge } from '../../atoms';

export interface RoadmapCardProps {
  phase: string;
  status: string;
  badgeColor: string;
  badgeBg: string;
  title: string;
  items: readonly string[];
}

export function RoadmapCard({
  phase,
  status,
  badgeColor,
  badgeBg,
  title,
  items,
}: RoadmapCardProps) {
  return (
    <article className="roadmap-card">
      <div className="roadmap-head">
        <span className="phase-label">{phase}</span>
        <Badge variant="status" color={badgeColor} bg={badgeBg}>
          {status}
        </Badge>
      </div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
