import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'sm' | 'lg' | 'dark' | 'inset';
  hover?: boolean;
  onClick?: () => void;
};

const variantClasses = {
  default: 'glass',
  sm: 'glass-sm',
  lg: 'glass-lg',
  dark: 'glass-dark',
  inset: 'glass-inset',
};

export function GlassCard({
  children,
  className,
  variant = 'default',
  hover = false,
  onClick,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'relative overflow-hidden rounded-glass glass-highlight grain',
        variantClasses[variant],
        hover &&
          'transition-all duration-500 hover:-translate-y-1.5 hover:border-white/15 hover:shadow-glass-lg',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}
