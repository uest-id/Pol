import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { Link } from '@/router';
import { GlassCard } from '@/components/ui/GlassCard';
import { useCart } from '@/context/CartContext';
import { formatPrice, cn } from '@/lib/utils';
import type { Product } from '@/data/products';

export function ProductCard({
  product,
  className,
  featured = false,
}: {
  product: Product;
  className?: string;
  featured?: boolean;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    add(product, product.sizes[Math.min(1, product.sizes.length - 1)], product.colors[0], 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <Link to={`/product?id=${product.id}`} className={cn('group block', className)}>
      <GlassCard
        hover
        className={cn('flex flex-col', featured ? 'md:flex-row' : '')}
      >
        {/* Image */}
        <div
          className={cn(
            'relative overflow-hidden bg-gradient-to-br from-graphite to-void',
            featured ? 'md:w-1/2 aspect-[4/5] md:aspect-auto' : 'aspect-[4/5]'
          )}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-center opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="rounded-glass-sm glass-dark px-2.5 py-1 text-[9px] uppercase tracking-ultra text-bronze-light">
                New
              </span>
            )}
            {product.limited && (
              <span className="rounded-glass-sm glass-dark px-2.5 py-1 text-[9px] uppercase tracking-ultra text-blood-glow">
                Limited
              </span>
            )}
            {product.bestSeller && (
              <span className="rounded-glass-sm glass-dark px-2.5 py-1 text-[9px] uppercase tracking-ultra text-bone">
                Best Seller
              </span>
            )}
          </div>

          {/* Quick add */}
          <button
            onClick={handleAdd}
            className={cn(
              'absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-glass transition-all duration-300 backdrop-blur-glass',
              added
                ? 'glass bg-bronze/20 text-bronze-glow border border-bronze/40'
                : 'glass-dark text-bone border border-white/10 opacity-0 group-hover:opacity-100 hover:bg-void/80 hover:border-bronze/30'
            )}
            aria-label="Quick add to cart"
          >
            {added ? <Check size={16} /> : <Plus size={16} />}
          </button>
        </div>

        {/* Info */}
        <div className={cn('flex flex-1 flex-col p-5', featured && 'md:p-8 md:justify-center')}>
          {featured && (
            <span className="mb-3 text-[10px] uppercase tracking-ultra text-bronze/70">Featured</span>
          )}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base uppercase tracking-wide2 text-bone group-hover:text-bronze-light transition-colors">
                {product.name}
              </h3>
              <p className="mt-1 text-xs text-muted">{product.subtitle}</p>
            </div>
            <span className="font-display text-base text-bone whitespace-nowrap">
              {formatPrice(product.price)}
            </span>
          </div>

          <p className={cn('mt-3 text-sm leading-relaxed text-ivory/70', featured ? 'line-clamp-none' : 'line-clamp-2')}>
            {product.description}
          </p>

          <div className="mt-auto flex items-center gap-3 pt-4">
            <span className="rounded-glass-sm glass-sm px-2.5 py-1 text-[10px] uppercase tracking-wide2 text-stone-light">
              {product.fit.split('.')[0]}
            </span>
            <span className="text-[10px] uppercase tracking-wide2 text-stone">
              {product.drop}
            </span>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}
