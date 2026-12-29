import type { ReactNode } from 'react';

export interface BadgeProps {
  children: ReactNode;
  variant?: 'eyebrow' | 'status' | 'route' | 'pill';
  color?: string;
  bg?: string;
  withDot?: boolean;
}

export function Badge({ children, variant = 'eyebrow', color, bg, withDot = false }: BadgeProps) {
  const className =
    variant === 'status'
      ? 'status-badge'
      : variant === 'route'
        ? 'route-pill'
        : variant === 'pill'
          ? 'tech-pill'
          : 'eyebrow';

  return (
    <span
      className={className}
      style={color || bg ? { color, backgroundColor: bg } : undefined}
    >
      {withDot && <span className="dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
