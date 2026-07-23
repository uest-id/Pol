import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag, X, Check } from 'lucide-react';
import { Link } from '@/router';
import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { ThinDivider } from '@/components/ui/Divider';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { useState } from 'react';

export function CartPage() {
  const { items, updateQuantity, remove, subtotal, count } = useCart();
  const [promo, setPromo] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  const discount = appliedPromo === 'UEST10' ? subtotal * 0.1 : 0;
  const shipping = subtotal > 250 || subtotal === 0 ? 0 : 24;
  const total = subtotal - discount + shipping;

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'UEST10') {
      setAppliedPromo('UEST10');
      setPromoError('');
    } else {
      setPromoError('Invalid code');
      setAppliedPromo(null);
    }
  };

  if (items.length === 0) {
    return (
      <div>
        <PageHeader eyebrow="Your Selection" title="Cart" />
        <div className="px-6 pb-24 md:px-[7%]">
          <GlassCard className="flex flex-col items-center gap-6 p-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-glass glass-sm border border-white/[0.08]">
              <ShoppingBag size={26} className="text-stone" />
            </div>
            <div>
              <h2 className="font-display text-2xl uppercase tracking-wide2 text-bone">Your cart is empty</h2>
              <p className="mt-3 text-sm text-ivory/50">
                The archive is open. Find the pieces that carry your aesthetic.
              </p>
            </div>
            <Link to="/shop">
              <Button variant="primary" size="lg">
                Enter the Archive
                <ArrowRight size={16} />
              </Button>
            </Link>
          </GlassCard>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader eyebrow="Your Selection" title="Cart" subtitle={`${count} ${count === 1 ? 'piece' : 'pieces'} selected`} />

      <section className="px-6 pb-24 md:px-[7%]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
          {/* Items */}
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <GlassCard key={item.id} variant="sm" className="flex gap-4 p-4 md:p-5">
                <Link
                  to={`/product?id=${item.productId}`}
                  className="relative aspect-[4/5] w-24 flex-shrink-0 overflow-hidden rounded-glass-sm border border-white/[0.06] md:w-28"
                >
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link to={`/product?id=${item.productId}`}>
                        <h3 className="font-display text-sm uppercase tracking-wide2 text-bone hover:text-bronze-light transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="mt-1 text-xs text-ivory/50">
                        {item.color} · Size {item.size}
                      </p>
                    </div>
                    <span className="font-display text-sm text-bone">{formatPrice(item.price * item.quantity)}</span>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="inline-flex items-center rounded-glass-sm glass-inset border border-white/[0.08]">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center text-ivory/60 hover:text-bone transition-colors"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center font-display text-xs text-bone">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center text-ivory/60 hover:text-bone transition-colors"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <button
                      onClick={() => remove(item.id)}
                      className="flex items-center gap-1.5 text-xs uppercase tracking-wide2 text-stone hover:text-blood-glow transition-colors"
                    >
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}

            <Link
              to="/shop"
              className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-wide2 text-stone hover:text-bone transition-colors"
            >
              <ArrowRight size={14} className="rotate-180" /> Continue shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <GlassCard className="p-6 md:p-7">
              <h3 className="mb-6 font-display text-sm uppercase tracking-wide2 text-bone">Order Summary</h3>

              {/* Promo */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone" />
                    <input
                      type="text"
                      value={promo}
                      onChange={(e) => setPromo(e.target.value)}
                      placeholder="Promo code"
                      className="w-full rounded-glass-sm glass-inset py-2.5 pl-10 pr-4 text-xs uppercase tracking-wide2 text-bone placeholder:text-stone transition-all"
                    />
                  </div>
                  <Button variant="secondary" size="sm" onClick={applyPromo}>
                    Apply
                  </Button>
                </div>
                {promoError && <p className="mt-2 text-xs text-blood-glow/70">{promoError}</p>}
                {appliedPromo && (
                  <div className="mt-2 flex items-center gap-2 text-xs text-bronze-light">
                    <Check size={13} /> Code {appliedPromo} applied — 10% off
                    <button
                      onClick={() => { setAppliedPromo(null); setPromo(''); }}
                      className="ml-auto text-stone hover:text-bone"
                    >
                      <X size={13} />
                    </button>
                  </div>
                )}
              </div>

              <ThinDivider className="mb-6" />

              <div className="space-y-3 text-sm">
                <Row label="Subtotal" value={formatPrice(subtotal)} />
                {discount > 0 && <Row label="Discount" value={`-${formatPrice(discount)}`} accent />}
                <Row label="Shipping" value={shipping === 0 ? 'Free' : formatPrice(shipping)} />
              </div>

              <ThinDivider className="my-6" />

              <div className="flex items-center justify-between">
                <span className="font-display text-sm uppercase tracking-wide2 text-bone">Total</span>
                <span className="font-display text-xl text-bone">{formatPrice(total)}</span>
              </div>

              <Link to="/checkout" className="mt-6 block">
                <Button variant="primary" size="lg" className="w-full">
                  Checkout as Guest
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <p className="mt-4 text-center text-[10px] uppercase tracking-wide2 text-stone">
                No account required · Secure checkout
              </p>
            </GlassCard>

            {subtotal < 250 && (
              <p className="mt-4 text-center text-xs text-ivory/40">
                Add {formatPrice(250 - subtotal)} more for free worldwide shipping
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ivory/50">{label}</span>
      <span className={accent ? 'text-bronze-light' : 'text-bone'}>{value}</span>
    </div>
  );
}


