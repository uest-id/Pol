import { cn } from '@/lib/utils';

export type ChipOption = {
  label: string;
  value: string;
};

export function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wide2 font-display whitespace-nowrap transition-all duration-300 active:scale-95 rounded-glass-sm backdrop-blur-glass',
        active
          ? 'bg-gradient-to-b from-blood-glow/30 to-blood-deep/40 text-bone border border-blood-glow/40 shadow-blood-glow'
          : 'glass-sm text-muted border border-white/[0.07] hover:border-white/15 hover:text-ivory'
      )}
    >
      {active && <span className="h-1.5 w-1.5 rounded-full bg-bronze-glow shadow-glow" />}
      {label}
    </button>
  );
}

export function FilterGroup({
  title,
  options,
  activeValue,
  onSelect,
}: {
  title: string;
  options: ChipOption[];
  activeValue: string | null;
  onSelect: (value: string | null) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-ultra text-stone">{title}</span>
      <div className="flex flex-wrap gap-2">
        <FilterChip
          label="All"
          active={activeValue === null}
          onClick={() => onSelect(null)}
        />
        {options.map((opt) => (
          <FilterChip
            key={opt.value}
            label={opt.label}
            active={activeValue === opt.value}
            onClick={() =>
              onSelect(activeValue === opt.value ? null : opt.value)
            }
          />
        ))}
      </div>
    </div>
  );
}
