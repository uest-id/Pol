import { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { PageHeader } from '@/components/layout/Layout';
import { ProductCard } from '@/components/ui/ProductCard';
import { FilterGroup, FilterChip, type ChipOption } from '@/components/ui/FilterChip';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { products } from '@/data/products';
import { useRouter } from '@/router';
import { cn } from '@/lib/utils';

const sizeOptions: ChipOption[] = [
  { label: 'S', value: 'S' },
  { label: 'M', value: 'M' },
  { label: 'L', value: 'L' },
  { label: 'XL', value: 'XL' },
  { label: 'XXL', value: 'XXL' },
  { label: '28', value: '28' },
  { label: '30', value: '30' },
  { label: '32', value: '32' },
  { label: '34', value: '34' },
];

const colorOptions: ChipOption[] = [
  { label: 'Void Black', value: 'Void Black' },
  { label: 'Ash Grey', value: 'Ash Grey' },
  { label: 'Stone', value: 'Stone' },
  { label: 'Graphite', value: 'Graphite' },
  { label: 'Dark Brown', value: 'Dark Brown' },
  { label: 'Bone White', value: 'Bone White' },
];

const categoryOptions: ChipOption[] = [
  { label: 'Tops', value: 'Tops' },
  { label: 'Bottoms', value: 'Bottoms' },
  { label: 'Outerwear', value: 'Outerwear' },
  { label: 'Accessories', value: 'Accessories' },
  { label: 'Footwear', value: 'Footwear' },
];

const dropOptions: ChipOption[] = [
  { label: 'Drop 04 — Ash', value: 'DROP 04 — ASH' },
  { label: 'Drop 03 — Stone', value: 'DROP 03 — STONE' },
];

const sortOptions = ['Newest', 'Price: Low', 'Price: High', 'Best Seller'];

export function ShopPage() {
  const route = useRouter();
  const initialQuery = route.params.q || '';

  const [search, setSearch] = useState(initialQuery);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [drop, setDrop] = useState<string | null>(route.params.drop || null);
  const [priceMax, setPriceMax] = useState<string | null>(null);
  const [quickFilters, setQuickFilters] = useState<string[]>([]);
  const [sort, setSort] = useState('Newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const priceOptions: ChipOption[] = [
    { label: 'Under $100', value: '100' },
    { label: 'Under $200', value: '200' },
    { label: 'Under $400', value: '400' },
  ];

  const quickOptions = ['New', 'Best Seller', 'Limited', 'Oversized', 'Boxy Fit'];

  const filtered = useMemo(() => {
    let result = [...products];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (size) result = result.filter((p) => p.sizes.includes(size));
    if (color) result = result.filter((p) => p.colors.includes(color));
    if (category) result = result.filter((p) => p.category === category);
    if (drop) result = result.filter((p) => p.drop === drop);
    if (priceMax) result = result.filter((p) => p.price <= Number(priceMax));

    if (quickFilters.length) {
      result = result.filter((p) =>
        quickFilters.every((f) => {
          if (f === 'New') return p.isNew;
          if (f === 'Best Seller') return p.bestSeller;
          if (f === 'Limited') return p.limited;
          if (f === 'Oversized') return p.tags.includes('Oversized');
          if (f === 'Boxy Fit') return p.tags.includes('Boxy Fit');
          return true;
        })
      );
    }

    if (sort === 'Price: Low') result.sort((a, b) => a.price - b.price);
    else if (sort === 'Price: High') result.sort((a, b) => b.price - a.price);
    else if (sort === 'Best Seller') result.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
    else result.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    return result;
  }, [search, size, color, category, drop, priceMax, quickFilters, sort]);

  const toggleQuick = (f: string) =>
    setQuickFilters((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));

  const clearAll = () => {
    setSearch('');
    setSize(null);
    setColor(null);
    setCategory(null);
    setDrop(null);
    setPriceMax(null);
    setQuickFilters([]);
  };

  const activeCount = [size, color, category, drop, priceMax].filter(Boolean).length + quickFilters.length;

  const FilterPanel = () => (
    <div className="flex flex-col gap-7">
      <FilterGroup title="Category" options={categoryOptions} activeValue={category} onSelect={setCategory} />
      <FilterGroup title="Size" options={sizeOptions} activeValue={size} onSelect={setSize} />
      <FilterGroup title="Color" options={colorOptions} activeValue={color} onSelect={setColor} />
      <FilterGroup title="Drop" options={dropOptions} activeValue={drop} onSelect={setDrop} />
      <FilterGroup title="Price" options={priceOptions} activeValue={priceMax} onSelect={setPriceMax} />

      <div className="flex flex-col gap-2">
        <span className="text-[10px] uppercase tracking-ultra text-stone">Quick Filters</span>
        <div className="flex flex-wrap gap-2">
          {quickOptions.map((f) => (
            <FilterChip key={f} label={f} active={quickFilters.includes(f)} onClick={() => toggleQuick(f)} />
          ))}
        </div>
      </div>

      {activeCount > 0 && (
        <button
          onClick={clearAll}
          className="flex items-center gap-2 text-xs uppercase tracking-wide2 text-stone hover:text-blood-glow transition-colors"
        >
          <X size={13} /> Clear all ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <div>
      <PageHeader
        eyebrow="The Archive"
        title="All Products"
        subtitle="Every piece in the current UEST archive. Filter by fit, color, drop, and availability."
      />

      <section className="px-6 pb-24 md:px-[7%]">
        {/* Search + sort bar */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search the archive…"
            className="w-full max-w-sm rounded-glass-sm glass-inset px-5 py-3 text-sm text-bone placeholder:text-stone transition-all"
          />
          <div className="flex items-center gap-3">
            <button
              className="flex items-center gap-2 rounded-glass-sm glass-sm px-4 py-2.5 text-xs uppercase tracking-wide2 text-ivory/70 md:hidden"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal size={14} /> Filters
              {activeCount > 0 && <span className="text-bronze-light">{activeCount}</span>}
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-glass-sm glass-sm px-5 py-2.5 text-xs uppercase tracking-wide2 text-ivory/70 transition-all"
            >
              {sortOptions.map((s) => (
                <option key={s} value={s} className="bg-charcoal text-bone">
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
          {/* Desktop filters */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <GlassCard variant="sm" className="p-6">
                <h3 className="mb-6 font-display text-sm uppercase tracking-wide2 text-bone">Filters</h3>
                <FilterPanel />
              </GlassCard>
            </div>
          </aside>

          {/* Product grid */}
          <div>
            <p className="mb-6 text-xs uppercase tracking-wide2 text-stone">
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </p>
            {filtered.length === 0 ? (
              <GlassCard className="flex flex-col items-center gap-4 p-16 text-center">
                <p className="font-display text-lg uppercase tracking-wide2 text-bone">No pieces found</p>
                <p className="text-sm text-ivory/50">Try adjusting your filters.</p>
                <Button variant="outline" size="sm" onClick={clearAll}>
                  Clear Filters
                </Button>
              </GlassCard>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p, i) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    className={cn(
                      i === 0 && filtered.length > 4 && 'sm:col-span-2 xl:col-span-1'
                    )}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-void/80 backdrop-blur-deep"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto glass-dark border-l border-white/10 p-6 animate-fade-up scrollbar-hide">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="font-display text-lg uppercase tracking-wide2 text-bone">Filters</h3>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-stone hover:text-bone">
                <X size={22} />
              </button>
            </div>
            <FilterPanel />
            <div className="mt-8">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {filtered.length} Results
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
