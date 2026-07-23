import { cn } from '@/lib/utils';

type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
};

const variants = {
  primary:
    'bg-gradient-to-b from-bronze-light/95 to-bronze/90 text-void font-semibold border border-bronze-glow/30 hover:shadow-glow hover:from-bronze-glow hover:to-bronze-light shadow-glass-sm',
  secondary:
    'glass text-bone border border-white/10 hover:border-white/20 hover:bg-white/[0.06]',
  ghost: 'bg-transparent text-bone hover:bg-white/[0.06] border border-transparent',
  outline:
    'glass-sm text-bone border border-white/12 hover:border-bronze/50 hover:text-bronze-light',
};

const sizes = {
  sm: 'px-5 py-2.5 text-xs rounded-glass-sm',
  md: 'px-7 py-3.5 text-sm rounded-glass',
  lg: 'px-10 py-4 text-sm rounded-glass',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  onClick,
  disabled,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 uppercase tracking-wide2 font-display',
        'transition-all duration-300 active:scale-[0.98] backdrop-blur-glass',
        'disabled:opacity-40 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  );
}
