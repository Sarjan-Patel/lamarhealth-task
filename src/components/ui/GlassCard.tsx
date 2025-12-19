import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'light';
}

export function GlassCard({ children, className = '', variant = 'default' }: GlassCardProps) {
  const baseStyles = variant === 'default' ? 'glass-card' : 'glass-card-light';

  return (
    <div className={`${baseStyles} ${className}`}>
      {children}
    </div>
  );
}
