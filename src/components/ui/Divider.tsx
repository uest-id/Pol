export function CurvedDivider({
  className,
  flip = false,
  color = 'charcoal',
}: {
  className?: string;
  flip?: boolean;
  color?: 'void' | 'charcoal' | 'smoked' | 'graphite';
}) {
  const fill = {
    void: '#07060b',
    charcoal: '#0f0e16',
    smoked: '#14131e',
    graphite: '#1c1b28',
  }[color];

  return (
    <div className={cn('pointer-events-none relative w-full overflow-hidden', className)}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={cn('w-full h-[50px] md:h-[100px]', flip && 'rotate-180')}
      >
        <path
          d="M0,40 C240,110 480,0 720,30 C960,60 1200,120 1440,50 L1440,120 L0,120 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

function cn(...inputs: (string | false | null | undefined)[]) {
  return inputs.filter(Boolean).join(' ');
}

export function OrganicDivider({ className }: { className?: string }) {
  return (
    <div className={cn('pointer-events-none relative w-full overflow-hidden', className)}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-[50px] md:h-[100px]">
        <path d="M0,50 C180,20 360,80 540,50 C720,20 900,85 1080,55 C1260,25 1380,60 1440,45 L1440,100 L0,100 Z" fill="#0f0e16" />
      </svg>
    </div>
  );
}

export function SmokeDivider({ className }: { className?: string }) {
  return (
    <div className={cn('pointer-events-none absolute inset-x-0 h-32', className)}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/60 to-void" />
    </div>
  );
}

export function ThinDivider({ className }: { className?: string }) {
  return (
    <div className={cn('h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent', className)} />
  );
}
