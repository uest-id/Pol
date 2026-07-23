import { useState } from 'react';
import { Mail, MapPin, Globe, Send, Check, Instagram, Twitter } from 'lucide-react';
import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ThinDivider } from '@/components/ui/Divider';
import { cn } from '@/lib/utils';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General', message: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (key: string, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!form.name) err.name = 'Required';
    if (!form.email.includes('@')) err.email = 'Valid email required';
    if (!form.message) err.message = 'Required';
    setErrors(err);
    if (Object.keys(err).length === 0) {
      setSent(true);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact"
        subtitle="Questions about an order, a piece, or a collaboration. We respond within 48 hours."
      />

      <section className="px-6 pb-24 md:px-[7%]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          {/* Form */}
          <GlassCard className="p-6 md:p-8">
            {sent ? (
              <div className="flex flex-col items-center gap-6 py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-glass glass-sm border border-bronze/30 bg-bronze/[0.08]">
                  <Check size={28} className="text-bronze-light" />
                </div>
                <div>
                  <h3 className="font-display text-2xl uppercase tracking-wide2 text-bone">Message Sent</h3>
                  <p className="mt-3 text-sm text-ivory/55">
                    Thank you, {form.name}. We have received your message and will respond to{' '}
                    <span className="text-bronze-light">{form.email}</span> within 48 hours.
                  </p>
                </div>
                <Button variant="outline" size="md" onClick={() => { setSent(false); setForm({ name: '', email: '', subject: 'General', message: '' }); }}>
                  Send Another
                </Button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3 className="mb-6 font-display text-sm uppercase tracking-wide2 text-bone">Send a Message</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[10px] uppercase tracking-ultra text-stone">Name</label>
                    <input
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className={inputClass(errors.name)}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-blood-glow/70">{errors.name}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[10px] uppercase tracking-ultra text-stone">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={inputClass(errors.email)}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-blood-glow/70">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[10px] uppercase tracking-ultra text-stone">Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => update('subject', e.target.value)}
                      className={inputClass()}
                    >
                      {['General', 'Order Inquiry', 'Returns & Exchanges', 'Shipping', 'Collaboration', 'Press'].map((s) => (
                        <option key={s} value={s} className="bg-charcoal">{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[10px] uppercase tracking-ultra text-stone">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      rows={6}
                      className={cn(inputClass(errors.message), 'resize-none')}
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-blood-glow/70">{errors.message}</p>}
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <Button type="submit" variant="primary" size="lg">
                    Send Message
                    <Send size={15} />
                  </Button>
                </div>
              </form>
            )}
          </GlassCard>

          {/* Contact info */}
          <div className="flex flex-col gap-5">
            <GlassCard className="p-6">
              <h3 className="mb-5 font-display text-sm uppercase tracking-wide2 text-bone">Direct</h3>
              <div className="space-y-5">
                <InfoRow icon={Mail} label="Email" value="studio@uest.studio" />
                <InfoRow icon={MapPin} label="Atelier" value="Jakarta · Worldwide" />
                <InfoRow icon={Globe} label="Hours" value="Mon–Fri · 09–18 WIB" />
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="mb-5 font-display text-sm uppercase tracking-wide2 text-bone">Follow</h3>
              <div className="flex gap-3">
                <a href="#" className="flex h-11 w-11 items-center justify-center rounded-glass-sm glass-sm text-ivory/60 hover:border-bronze/30 hover:text-bronze-light transition-all">
                  <Instagram size={17} />
                </a>
                <a href="#" className="flex h-11 w-11 items-center justify-center rounded-glass-sm glass-sm text-ivory/60 hover:border-bronze/30 hover:text-bronze-light transition-all">
                  <Twitter size={17} />
                </a>
                <a href="mailto:studio@uest.studio" className="flex h-11 w-11 items-center justify-center rounded-glass-sm glass-sm text-ivory/60 hover:border-bronze/30 hover:text-bronze-light transition-all">
                  <Mail size={17} />
                </a>
              </div>
            </GlassCard>

            <GlassCard variant="dark" className="p-6">
              <SectionHeading eyebrow="Press" title="Collaborations" />
              <p className="mt-3 text-sm leading-relaxed text-ivory/50">
                For press, collaborations, or wholesale inquiries, reach out with your portfolio and proposal. We review select partnerships each season.
              </p>
              <a href="mailto:press@uest.studio" className="mt-4 inline-block text-xs uppercase tracking-wide2 text-bronze-light hover:text-bronze-glow transition-colors">
                press@uest.studio →
              </a>
            </GlassCard>
          </div>
        </div>

        <ThinDivider className="mt-20" />
        <p className="mt-8 text-center text-xs text-stone">
          UEST — Crafted in shadow · Shipped worldwide
        </p>
      </section>
    </div>
  );
}

function inputClass(error?: string) {
  return cn(
    'w-full rounded-glass-sm glass-inset px-4 py-3 text-sm text-bone placeholder:text-stone transition-all',
    error ? 'border-blood/40' : ''
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-glass-sm glass-sm border border-white/[0.08]">
        <Icon size={16} className="text-bronze-light" />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-ultra text-stone">{label}</p>
        <p className="mt-0.5 text-sm text-bone">{value}</p>
      </div>
    </div>
  );
}
