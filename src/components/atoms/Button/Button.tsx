import type { ReactNode } from 'react';

export interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'gold';
  size?: 'md' | 'sm';
  external?: boolean;
  onClick?: () => void;
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  external = false,
  onClick,
}: ButtonProps) {
  const className = `btn btn-${variant}${size === 'sm' ? ' btn-sm' : ''}`;

  if (href) {
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}
