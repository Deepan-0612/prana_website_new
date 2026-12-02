import type { HTMLAttributes, ReactNode } from 'react';

interface GlassSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
  children: ReactNode;
}

export function GlassSurface({
  elevated = false,
  interactive = false,
  className = '',
  children,
  ...rest
}: GlassSurfaceProps) {
  return (
    <div
      className={`${elevated ? 'prana-glass-elevated' : 'prana-glass'} ${
        interactive ? 'prana-glass-interactive' : ''
      } rounded-[1.5rem] ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
