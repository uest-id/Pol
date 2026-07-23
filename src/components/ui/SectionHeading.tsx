import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 inline-block rounded-glass-sm glass-sm px-3 py-1 text-[10px] uppercase tracking-ultra text-bronze-light">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl uppercase tracking-wide2 text-bone text-balance md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-sm leading-relaxed text-ivory/55 md:text-base',
            align === 'center' && 'mx-auto max-w-xl'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
