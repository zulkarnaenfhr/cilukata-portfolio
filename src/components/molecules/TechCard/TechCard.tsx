import { Badge } from '../../atoms';

export interface TechCardProps {
  category: string;
  items: readonly string[];
  note: string;
}

export function TechCard({ category, items, note }: TechCardProps) {
  return (
    <article className="tech-card">
      <h3>{category}</h3>
      <div className="pill-group">
        {items.map((item) => (
          <Badge key={item} variant="pill">
            {item}
          </Badge>
        ))}
      </div>
      <p>{note}</p>
    </article>
  );
}
