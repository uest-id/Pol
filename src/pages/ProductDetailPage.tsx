import { useState } from 'react';
import { ArrowLeft, Plus, Minus, Truck, Shield, RefreshCw, Check } from 'lucide-react';
import { Link, navigate, useRouter } from '@/router';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/ui/ProductCard';
import { ThinDivider } from '@/components/ui/Divider';
import { getProduct, getRelated } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { formatPrice, cn } from '@/lib/utils';

export function ProductDetailPage() {
  const route = useRouter();
  const product = getProduct(route.params.id);
  const { add } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string>(product?.colors[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="px-6 py-32 text-center md:px-[7%]">
        <h1 className="font-display text-3xl uppercase tracking-wide2 text-bone">Piece not found</h1>
        <Link to="/shop" className="mt-6 inline-block">
          <Button variant="outline">Return to Archive</Button>
        </Link>
      </div>
    );
  }

  const related = getRelated(product, 4);

  const handleAdd = () => {
    if (!size) return;
    add(product, size, color, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (!size) return;
    add(product, size, color, quantity);
    navigate('/checkout');
  };

  return (
    <div className="px-6 pb-24 md:px-[7%]">
      {/* Breadcrumb */}
      <div className="py-6">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wide2 text-stone hover:text-bone transition-colors"
        >
          <ArrowLeft size={14} /> Back to Archive
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-glass-xl glass-highlight border border-white/10 shadow-glass-lg">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent" />
            {/* badges */}
            <div className="absolute left-4 top-4 flex flex-col gap-1.5">
              {product.isNew && (
                <span className="rounded-glass-sm glass-dark px-3 py-1 text-[9px] uppercase tracking-ultra text-bronze-light">
                  New
                </span>
              )}
              {product.limited && (
                <span className="rounded-glass-sm glass-dark px-3 py-1 text-[9px] uppercase tracking-ultra text-blood-glow">
                  Limited
                </span>
              )}
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    'relative aspect-square w-20 overflow-hidden rounded-glass-sm border transition-all',
                    activeImage === i
                      ? 'border-bronze/40 opacity-100'
                      : 'border-white/[0.06] opacity-60 hover:opacity-100'
                  )}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:py-4">
          <p className="text-[11px] uppercase tracking-ultra text-bronze/70">{product.drop}</p>
          <h1 className="mt-3 font-display text-4xl uppercase tracking-wide2 text-bone md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-ivory/55">{product.subtitle}</p>
          <p className="mt-6 font-display text-3xl text-bone">{formatPrice(product.price)}</p>

          <ThinDivider className="my-8" />

          <p className="text-sm leading-relaxed text-ivory/65">{product.description}</p>

          {/* Color */}
          <div className="mt-8">
            <p className="mb-3 text-[10px] uppercase tracking-ultra text-stone">
              Color — <span className="text-ivory/70">{color}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn(
                    'rounded-glass-sm px-4 py-2 text-xs uppercase tracking-wide2 transition-all backdrop-blur-glass-sm',
                    color === c
                      ? 'glass border border-bronze/40 bg-bronze/[0.10] text-bone'
                      : 'glass-sm border border-white/[0.08] text-ivory/60 hover:border-white/15'
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-ultra text-stone">Size</p>
              <Link to="/size-guide" className="text-[10px] uppercase tracking-wide2 text-bronze/60 hover:text-bronze-light">
                Size Guide
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    'min-w-12 rounded-glass-sm px-4 py-2.5 text-xs uppercase tracking-wide2 font-display transition-all backdrop-blur-glass-sm',
                    size === s
                      ? 'glass border border-blood-glow/40 bg-blood-deep/30 text-bone shadow-blood-glow'
                      : 'glass-sm border border-white/[0.08] text-ivory/60 hover:border-white/15'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            {!size && (
              <p className="mt-3 text-xs text-blood-glow/70">Select a size to continue</p>
            )}
          </div>

          {/* Quantity */}
          <div className="mt-6">
            <p className="mb-3 text-[10px] uppercase tracking-ultra text-stone">Quantity</p>
            <div className="inline-flex items-center rounded-glass glass-inset border border-white/[0.08]">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-10 w-10 items-center justify-center text-ivory/60 hover:text-bone transition-colors"
              >
                <Minus size={15} />
              </button>
              <span className="w-10 text-center font-display text-sm text-bone">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-10 w-10 items-center justify-center text-ivory/60 hover:text-bone transition-colors"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="secondary"
              size="lg"
              className="flex-1"
              onClick={handleAdd}
              disabled={!size}
            >
              {added ? (
                <>
                  <Check size={16} /> Added to Cart
                </>
              ) : (
                'Add to Cart'
              )}
            </Button>
            <Button
              variant="primary"
              size="lg"
              className="flex-1"
              onClick={handleBuyNow}
              disabled={!size}
            >
              Buy Now
            </Button>
          </div>

          {/* Trust */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { icon: Truck, text: 'Worldwide express' },
              { icon: RefreshCw, text: '30-day returns' },
              { icon: Shield, text: 'Secure checkout' },
            ].map((t) => (
              <div key={t.text} className="flex flex-col items-center gap-2 rounded-glass-sm glass-sm p-4 text-center">
                <t.icon size={16} className="text-bronze-light" />
                <span className="text-[10px] uppercase tracking-wide2 text-ivory/50">{t.text}</span>
              </div>
            ))}
          </div>

          {/* Details accordion */}
          <div className="mt-8 space-y-1">
            {[
              { label: 'Fit', value: product.fit },
              { label: 'Material', value: product.material },
              { label: 'Care', value: product.care },
              { label: 'Shipping', value: 'Express worldwide. Duties calculated at checkout. Dispatched within 48 hours.' },
            ].map((row) => (
              <DetailRow key={row.label} label={row.label} value={row.value} />
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="mt-24">
        <h2 className="mb-8 font-display text-2xl uppercase tracking-wide2 text-bone md:text-3xl">
          You May Also Carry
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  const [open, setOpen] = useState(false);
  return (
    <GlassCard variant="sm" className="overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between p-4 text-left"
      >
        <span className="font-display text-xs uppercase tracking-wide2 text-bone">{label}</span>
        {open ? <Minus size={15} className="text-stone" /> : <Plus size={15} className="text-stone" />}
      </button>
      {open && (
        <p className="px-4 pb-4 text-sm leading-relaxed text-ivory/55 animate-fade-in">{value}</p>
      )}
    </GlassCard>
  );
}
