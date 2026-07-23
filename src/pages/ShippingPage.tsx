import { Truck, RefreshCw, Globe, Package, Clock, Shield } from 'lucide-react';
import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ThinDivider } from '@/components/ui/Divider';

export function ShippingPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Information"
        title="Shipping & Returns"
        subtitle="Worldwide delivery and a straightforward returns process. Everything you need to know before you order."
      />

      <section className="px-6 pb-24 md:px-[7%]">
        {/* Shipping overview */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { icon: Truck, title: 'Express Worldwide', text: '2-5 business days with full tracking. $24 flat rate. Free over $250.' },
            { icon: Globe, title: '80+ Countries', text: 'We ship internationally. Duties and taxes are calculated at checkout — no surprises on delivery.' },
            { icon: Package, title: 'Dispatch', text: 'Orders dispatched within 48 hours. Each piece is hand-checked and wrapped before it leaves the atelier.' },
          ].map((item) => (
            <GlassCard key={item.title} className="p-7" hover>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-glass glass-sm border border-white/[0.08]">
                <item.icon size={20} className="text-bronze-light" />
              </div>
              <h3 className="font-display text-sm uppercase tracking-wide2 text-bone">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/55">{item.text}</p>
            </GlassCard>
          ))}
        </div>

        {/* Shipping rates table */}
        <div className="mt-12">
          <GlassCard className="p-6 md:p-8">
            <SectionHeading eyebrow="Rates" title="Shipping Methods" />
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    {['Method', 'Delivery Time', 'Cost'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-[10px] uppercase tracking-wide2 text-stone">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { method: 'Express Worldwide', time: '2-5 business days', cost: '$24 (free over $250)' },
                    { method: 'Standard International', time: '7-14 business days', cost: '$12 (free over $250)' },
                    { method: 'Duties & Taxes', time: 'Calculated at checkout', cost: 'Varies by destination' },
                  ].map((row) => (
                    <tr key={row.method} className="border-b border-white/[0.04]">
                      <td className="px-4 py-4 font-display text-bone">{row.method}</td>
                      <td className="px-4 py-4 text-ivory/60">{row.time}</td>
                      <td className="px-4 py-4 text-ivory/60">{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>

        {/* Returns */}
        <div className="mt-12">
          <ThinDivider className="mb-10" />
          <SectionHeading eyebrow="Returns" title="30-Day Returns" />
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <GlassCard className="p-7">
              <div className="mb-4 flex items-center gap-3">
                <RefreshCw size={18} className="text-bronze-light" />
                <h3 className="font-display text-sm uppercase tracking-wide2 text-bone">How to Return</h3>
              </div>
              <ol className="space-y-4 text-sm leading-relaxed text-ivory/55">
                <li className="flex gap-3"><span className="font-display text-bronze/70">01</span>Request a return within 30 days of delivery via the contact page.</li>
                <li className="flex gap-3"><span className="font-display text-bronze/70">02</span>We send a prepaid return label for international shipping.</li>
                <li className="flex gap-3"><span className="font-display text-bronze/70">03</span>Pack the piece unworn, with tags, in its original wrapping.</li>
                <li className="flex gap-3"><span className="font-display text-bronze/70">04</span>Refund processed within 5 business days of receipt.</li>
              </ol>
            </GlassCard>
            <GlassCard className="p-7">
              <div className="mb-4 flex items-center gap-3">
                <Shield size={18} className="text-bronze-light" />
                <h3 className="font-display text-sm uppercase tracking-wide2 text-bone">Return Conditions</h3>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-ivory/55">
                <li className="flex gap-3"><span className="text-bronze/60">—</span>Items must be unworn, unwashed, and with original tags.</li>
                <li className="flex gap-3"><span className="text-bronze/60">—</span>Footwear must be returned in the original box.</li>
                <li className="flex gap-3"><span className="text-bronze/60">—</span>Final sale and limited pieces are not eligible for return.</li>
                <li className="flex gap-3"><span className="text-bronze/60">—</span>Original shipping costs are non-refundable.</li>
              </ul>
            </GlassCard>
          </div>
        </div>

        {/* Exchanges */}
        <div className="mt-12">
          <GlassCard className="flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-glass glass-sm border border-bronze/20">
                <Clock size={20} className="text-bronze-light" />
              </div>
              <div>
                <h3 className="font-display text-lg uppercase tracking-wide2 text-bone">Need a Different Size?</h3>
                <p className="mt-2 text-sm text-ivory/55">Exchanges are free within 30 days. Contact us and we will hold your size while you return the original.</p>
              </div>
            </div>
            <a href="#/contact" className="font-display text-xs uppercase tracking-wide2 text-bronze-light hover:text-bronze-glow transition-colors whitespace-nowrap">
              Contact Us →
            </a>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
