import { ArrowRight } from 'lucide-react';
import { Link } from '@/router';
import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CurvedDivider, ThinDivider } from '@/components/ui/Divider';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The House"
        title="About UEST"
        subtitle="A dark luxury streetwear label translating Javanese heritage into a global design language."
      />

      {/* Manifesto image */}
      <section className="px-6 md:px-[7%]">
        <div className="relative aspect-[16/9] overflow-hidden rounded-glass-lg border border-white/10 shadow-float">
          <img
            src="https://images.pexels.com/photos/1040882/pexels-photo-1040882.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="UEST manifesto"
            className="h-full w-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12">
            <p className="font-display text-2xl uppercase tracking-wide2 text-bone md:text-4xl text-balance max-w-xl">
              Heritage is not costume. It is structure.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 py-20 md:px-[7%] md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Philosophy" title="The Weight of Silence" />
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-ivory/60 md:text-base">
              <p>
                UEST was founded on a quiet conviction: that heritage, when
                treated with restraint, becomes the most modern material a
                designer can work with. We do not print flags or repeat motifs
                loudly. We translate.
              </p>
              <p>
                The culture of Java — its temple reliefs carved in volcanic
                stone, the geometry of batik, the shadows of wayang — is the
                grammar beneath every collection. It informs drape, weight,
                finish, and proportion. It is never decoration.
              </p>
              <p>
                The result is streetwear that reads international first, and
                reveals its soul second. A piece that feels expensive before
                it feels familiar. That is the standard we hold.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { src: 'https://images.pexels.com/photos/17176167/pexels-photo-17176167.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Shadow study' },
              { src: 'https://images.pexels.com/photos/14353751/pexels-photo-14353751.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Stone campaign' },
              { src: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Material close' },
              { src: 'https://images.pexels.com/photos/16053912/pexels-photo-16053912.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Batik geometry' },
            ].map((img) => (
              <div key={img.label} className="group relative aspect-[3/4] overflow-hidden rounded-glass border border-white/[0.06]">
                <img src={img.src} alt={img.label} className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-void/70 to-transparent" />
                <p className="absolute bottom-3 left-3 text-[10px] uppercase tracking-wide2 text-ivory/60">{img.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <div className="relative">
        <CurvedDivider color="smoked" flip />
        <section className="bg-smoked px-6 py-20 md:px-[7%] md:py-28">
          <SectionHeading eyebrow="What We Hold" title="The Standard" align="center" className="mx-auto" />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { title: 'Restraint', text: 'We remove before we add. Every detail earns its place or it leaves. Loudness is not luxury.' },
              { title: 'Weight', text: 'Our pieces carry physical and visual weight. Heavyweight fabrics, deep drape, grounded silhouettes.' },
              { title: 'Ritual', text: 'Each garment is hand-finished. The act of making is part of the meaning. We do not mass-produce soul.' },
              { title: 'Heritage', text: 'Javanese culture is our grammar, not our garnish. It shapes structure, proportion, and finish.' },
              { title: 'International', text: 'UEST is built for a global audience. The aesthetic reads worldwide before it reads local.' },
              { title: 'Collectible', text: 'Limited runs. Seasonal drops. Pieces made to be kept, layered, and carried for years.' },
            ].map((v) => (
              <GlassCard key={v.title} className="p-7" hover>
                <h3 className="font-display text-sm uppercase tracking-wide2 text-bronze-light">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/55">{v.text}</p>
              </GlassCard>
            ))}
          </div>
        </section>
        <CurvedDivider color="smoked" />
      </div>

      {/* Atelier */}
      <section className="px-6 py-20 md:px-[7%] md:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <SectionHeading eyebrow="The Process" title="Crafted in Shadow" />
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-ivory/60 md:text-base">
              <p>
                Every collection begins with research into Javanese form —
                temple stone, batik patterns, wayang shadow — and ends in a
                workshop where each piece is cut, washed, and finished by hand.
              </p>
              <p>
                We use volcanic-stone washing to give fabrics a lived, uneven
                depth that no chemical process can replicate. Batik geometry is
                blind-embossed or tonal-woven, visible only to those who look
                closely. The details are private. That is the point.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { num: '04', label: 'Drops' },
                { num: '120', label: 'Max pieces per run' },
                { num: '80+', label: 'Countries shipped' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl text-bronze-light">{s.num}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wide2 text-stone">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-glass-lg border border-white/10 shadow-float">
              <img
                src="https://images.pexels.com/photos/7319146/pexels-photo-7319146.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="UEST atelier"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 md:px-[7%] md:pb-28">
        <ThinDivider className="mb-16" />
        <div className="text-center">
          <h2 className="font-display text-3xl uppercase tracking-wide2 text-bone md:text-4xl">Carry the Aesthetic</h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-ivory/55">Explore the current archive or read the full cultural story.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/shop"><Button variant="primary" size="lg">Shop the Archive <ArrowRight size={16} /></Button></Link>
            <Link to="/story"><Button variant="outline" size="lg">Read the Story</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
