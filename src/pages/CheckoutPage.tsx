import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Lock, Truck, CreditCard, Globe } from 'lucide-react';
import { Link, navigate } from '@/router';
import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { ThinDivider } from '@/components/ui/Divider';
import { useCart } from '@/context/CartContext';
import { formatPrice, cn } from '@/lib/utils';

type Step = 'shipping' | 'payment' | 'confirm';

export function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [step, setStep] = useState<Step>('shipping');
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postal: '',
    country: 'United States',
    phone: '',
    shippingMethod: 'express',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (items.length === 0 && step !== 'confirm') {
    return (
      <div>
        <PageHeader eyebrow="Guest Checkout" title="Checkout" />
        <div className="px-6 pb-24 md:px-[7%]">
          <GlassCard className="flex flex-col items-center gap-6 p-16 text-center">
            <h2 className="font-display text-2xl uppercase tracking-wide2 text-bone">Nothing to check out</h2>
            <p className="text-sm text-ivory/50">Your cart is empty.</p>
            <Link to="/shop"><Button variant="primary" size="lg">Enter the Archive</Button></Link>
          </GlassCard>
        </div>
      </div>
    );
  }

  const shippingCost = form.shippingMethod === 'express' ? 24 : subtotal > 250 ? 0 : 12;
  const total = subtotal + shippingCost;

  const update = (key: string, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validateShipping = () => {
    const e: Record<string, string> = {};
    if (!form.email.includes('@')) e.email = 'Valid email required';
    if (!form.firstName) e.firstName = 'Required';
    if (!form.lastName) e.lastName = 'Required';
    if (!form.address) e.address = 'Required';
    if (!form.city) e.city = 'Required';
    if (!form.postal) e.postal = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    const e: Record<string, string> = {};
    if (!form.cardName) e.cardName = 'Required';
    if (form.cardNumber.replace(/\s/g, '').length < 12) e.cardNumber = 'Valid card number required';
    if (!form.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = 'MM/YY';
    if (form.cvc.length < 3) e.cvc = '3+ digits';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 'shipping' && validateShipping()) setStep('payment');
    else if (step === 'payment' && validatePayment()) {
      setStep('confirm');
      clear();
    }
  };

  const back = () => {
    if (step === 'payment') setStep('shipping');
  };

  if (step === 'confirm') {
    return (
      <div>
        <PageHeader eyebrow="Order Complete" title="Thank You" />
        <section className="px-6 pb-24 md:px-[7%]">
          <GlassCard className="mx-auto max-w-xl p-12 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-glass glass-sm border border-bronze/30 bg-bronze/[0.08]">
              <Check size={28} className="text-bronze-light" />
            </div>
            <h2 className="font-display text-3xl uppercase tracking-wide2 text-bone">Order Confirmed</h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/55">
              Your selection has been received. A confirmation has been sent to{' '}
              <span className="text-bronze-light">{form.email}</span>. Your pieces will be
              dispatched within 48 hours with tracked worldwide delivery.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/shop"><Button variant="primary" size="md">Continue Shopping</Button></Link>
              <Link to="/"><Button variant="outline" size="md">Return Home</Button></Link>
            </div>
          </GlassCard>
        </section>
      </div>
    );
  }

  const steps: { key: Step; label: string; icon: typeof Truck }[] = [
    { key: 'shipping', label: 'Shipping', icon: Truck },
    { key: 'payment', label: 'Payment', icon: CreditCard },
  ];

  return (
    <div>
      <PageHeader eyebrow="Guest Checkout" title="Checkout" subtitle="No account required. Your details are encrypted and never stored." />

      <section className="px-6 pb-24 md:px-[7%]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
          {/* Form */}
          <div>
            {/* Step indicator */}
            <div className="mb-8 flex items-center gap-4">
              {steps.map((s, i) => {
                const isActive = step === s.key;
                const isDone = step === 'payment' && s.key === 'shipping';
                return (
                  <div key={s.key} className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-full border transition-all',
                        isActive
                          ? 'border-bronze/40 bg-bronze/[0.08] text-bronze-light'
                          : isDone
                          ? 'border-bronze/30 text-bronze-light'
                          : 'border-white/[0.08] text-stone'
                      )}
                    >
                      {isDone ? <Check size={15} /> : <s.icon size={15} />}
                    </div>
                    <span className={cn('text-xs uppercase tracking-wide2 font-display', isActive ? 'text-bone' : 'text-stone')}>
                      {s.label}
                    </span>
                    {i < steps.length - 1 && <div className="h-px w-8 bg-white/[0.08]" />}
                  </div>
                );
              })}
            </div>

            {step === 'shipping' && (
              <GlassCard className="p-6 md:p-8">
                <h3 className="mb-6 font-display text-sm uppercase tracking-wide2 text-bone">Contact & Shipping</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Email" full error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={inputClass(errors.email)}
                      placeholder="you@email.com"
                    />
                  </Field>
                  <Field label="First Name" error={errors.firstName}>
                    <input value={form.firstName} onChange={(e) => update('firstName', e.target.value)} className={inputClass(errors.firstName)} />
                  </Field>
                  <Field label="Last Name" error={errors.lastName}>
                    <input value={form.lastName} onChange={(e) => update('lastName', e.target.value)} className={inputClass(errors.lastName)} />
                  </Field>
                  <Field label="Address" full error={errors.address}>
                    <input value={form.address} onChange={(e) => update('address', e.target.value)} className={inputClass(errors.address)} />
                  </Field>
                  <Field label="City" error={errors.city}>
                    <input value={form.city} onChange={(e) => update('city', e.target.value)} className={inputClass(errors.city)} />
                  </Field>
                  <Field label="Postal Code" error={errors.postal}>
                    <input value={form.postal} onChange={(e) => update('postal', e.target.value)} className={inputClass(errors.postal)} />
                  </Field>
                  <Field label="Country" full>
                    <select value={form.country} onChange={(e) => update('country', e.target.value)} className={inputClass()}>
                      {['United States', 'United Kingdom', 'Japan', 'Singapore', 'Indonesia', 'Germany', 'France', 'Australia', 'Canada', 'South Korea'].map((c) => (
                        <option key={c} value={c} className="bg-charcoal">{c}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Phone" full>
                    <input value={form.phone} onChange={(e) => update('phone', e.target.value)} className={inputClass()} placeholder="Optional" />
                  </Field>
                </div>

                <ThinDivider className="my-6" />

                <p className="mb-3 text-[10px] uppercase tracking-ultra text-stone">Shipping Method</p>
                <div className="space-y-2">
                  {[
                    { key: 'express', label: 'Express Worldwide', desc: '2-5 business days', price: 24 },
                    { key: 'standard', label: 'Standard International', desc: '7-14 business days', price: subtotal > 250 ? 0 : 12 },
                  ].map((m) => (
                    <button
                      key={m.key}
                      onClick={() => update('shippingMethod', m.key)}
                      className={cn(
                        'flex w-full items-center justify-between rounded-glass-sm glass-sm border p-4 transition-all',
                        form.shippingMethod === m.key
                          ? 'border-bronze/40 bg-bronze/[0.08]'
                          : 'border-white/[0.07] hover:border-white/15'
                      )}
                    >
                      <div className="flex items-center gap-3 text-left">
                        <div className={cn('flex h-5 w-5 items-center justify-center rounded-full border', form.shippingMethod === m.key ? 'border-bronze/40' : 'border-white/15')}>
                          {form.shippingMethod === m.key && <div className="h-2 w-2 rounded-full bg-bronze-light" />}
                        </div>
                        <div>
                          <p className="text-sm text-bone">{m.label}</p>
                          <p className="text-xs text-ivory/40">{m.desc}</p>
                        </div>
                      </div>
                      <span className="font-display text-sm text-bone">{m.price === 0 ? 'Free' : formatPrice(m.price)}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-8 flex justify-end">
                  <Button variant="primary" size="lg" onClick={next}>
                    Continue to Payment
                    <ArrowRight size={16} />
                  </Button>
                </div>
              </GlassCard>
            )}

            {step === 'payment' && (
              <GlassCard className="p-6 md:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="font-display text-sm uppercase tracking-wide2 text-bone">Payment Details</h3>
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide2 text-stone">
                    <Lock size={12} /> Encrypted
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Name on Card" full error={errors.cardName}>
                    <input value={form.cardName} onChange={(e) => update('cardName', e.target.value)} className={inputClass(errors.cardName)} />
                  </Field>
                  <Field label="Card Number" full error={errors.cardNumber}>
                    <input
                      value={form.cardNumber}
                      onChange={(e) => update('cardNumber', formatCardNumber(e.target.value))}
                      className={inputClass(errors.cardNumber)}
                      placeholder="0000 0000 0000 0000"
                      inputMode="numeric"
                    />
                  </Field>
                  <Field label="Expiry" error={errors.expiry}>
                    <input
                      value={form.expiry}
                      onChange={(e) => update('expiry', formatExpiry(e.target.value))}
                      className={inputClass(errors.expiry)}
                      placeholder="MM/YY"
                    />
                  </Field>
                  <Field label="CVC" error={errors.cvc}>
                    <input
                      value={form.cvc}
                      onChange={(e) => update('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))}
                      className={inputClass(errors.cvc)}
                      placeholder="123"
                      inputMode="numeric"
                    />
                  </Field>
                </div>

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                  <Button variant="ghost" size="md" onClick={back}>
                    <ArrowLeft size={15} /> Back
                  </Button>
                  <Button variant="primary" size="lg" onClick={next}>
                    <Lock size={15} /> Pay {formatPrice(total)}
                  </Button>
                </div>
              </GlassCard>
            )}
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <GlassCard className="p-6">
              <h3 className="mb-5 font-display text-sm uppercase tracking-wide2 text-bone">Order Summary</h3>
              <div className="flex flex-col gap-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative h-16 w-14 flex-shrink-0 overflow-hidden rounded-glass-sm border border-white/[0.06]">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-void/80 px-1 text-[10px] text-bone border border-white/10">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col">
                      <p className="text-xs font-display uppercase tracking-wide2 text-bone">{item.name}</p>
                      <p className="text-[10px] text-ivory/40">{item.color} · {item.size}</p>
                      <span className="mt-auto text-sm text-bone">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <ThinDivider className="my-5" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-ivory/50">Subtotal</span><span className="text-bone">{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-ivory/50">Shipping</span><span className="text-bone">{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</span></div>
              </div>

              <ThinDivider className="my-5" />

              <div className="flex justify-between">
                <span className="font-display text-sm uppercase tracking-wide2 text-bone">Total</span>
                <span className="font-display text-xl text-bone">{formatPrice(total)}</span>
              </div>

              <div className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-wide2 text-stone">
                <Globe size={12} /> Duties calculated at checkout
              </div>
            </GlassCard>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, children, full, error }: { label: string; children: React.ReactNode; full?: boolean; error?: string }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 block text-[10px] uppercase tracking-ultra text-stone">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-blood-glow/70">{error}</p>}
    </div>
  );
}

function inputClass(error?: string) {
  return cn(
    'w-full rounded-glass-sm glass-inset px-4 py-3 text-sm text-bone placeholder:text-stone transition-all',
    error ? 'border-blood/40' : ''
  );
}

function formatCardNumber(v: string) {
  return v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(v: string) {
  const digits = v.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}
