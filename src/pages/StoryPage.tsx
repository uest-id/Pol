import { ArrowRight } from 'lucide-react';
import { Link } from '@/router';
import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CurvedDivider, ThinDivider } from '@/components/ui/Divider';

export function StoryPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Culture"
        title="Story"
        subtitle="The symbols beneath the surface. A quiet meditation on Javanese heritage and how it shapes every UEST piece."
      />

      {/* Opening image */}
      <section className="px-6 md:px-[7%]">
        <div className="relative aspect-[21/9] overflow-hidden rounded-glass-lg border border-white/10 shadow-float">
          <img
            src="https://images.pexels.com/photos/17176167/pexels-photo-17176167.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="UEST culture"
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/10 to-transparent" />
        </div>
      </section>

      {/* Ritual Silence */}
      <section className="px-6 py-20 md:px-[7%] md:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Chapter One" title="Ritual Silence" align="center" className="mx-auto" />
          <div className="mt-8 space-y-6 text-center text-base leading-relaxed text-ivory/60">
            <p>
              In the highlands of Java, silence is not emptiness. It is the space
              where ritual lives — the pause before the shadow moves, the breath
              between the strike of the batik stamp and the lift of the cloth.
            </p>
            <p>
              UEST begins here. We design for the person who understands that
              presence does not require volume. A garment can carry weight
              without shouting. A silhouette can hold history without performing it.
            </p>
          </div>
        </div>
      </section>

      {/* Volcanic Stone */}
      <div className="relative">
        <CurvedDivider color="charcoal" flip />
        <section className="bg-charcoal px-6 py-20 md:px-[7%] md:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-radial from-stone/[0.08] to-transparent blur-3xl" />
              <div className="relative aspect-square overflow-hidden rounded-glass-lg border border-white/10">
                <img
                  src="https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=1000"
                  alt="Volcanic stone"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
              </div>
            </div>
            <div>
              <SectionHeading eyebrow="Chapter Two" title="Volcanic Stone" />
              <div className="mt-6 space-y-5 text-sm leading-relaxed text-ivory/60 md:text-base">
                <p>
                  The volcanoes of Java give the island its soil and its stone.
                  That stone — pumice, basalt, andesite — is the texture beneath
                  our fabrics. We wash cotton in volcanic stone to give it a
                  depth that chemical finishing cannot touch.
                </p>
                <p>
                  The result is a surface that holds shadow. A fabric that looks
                  like it has already lived. Every piece carries a faint,
                  uneven memory of the process — no two are identical.
                </p>
              </div>
            </div>
          </div>
        </section>
        <CurvedDivider color="charcoal" />
      </div>

      {/* Temple Relief */}
      <section className="px-6 py-20 md:px-[7%] md:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <SectionHeading eyebrow="Chapter Three" title="Temple Relief" />
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-ivory/60 md:text-base">
              <p>
                The temples of Java — Borobudur, Prambanan — are wrapped in
                relief carved directly into stone. Figures emerge from the
                surface, neither fully raised nor fully hidden. They exist in
                the threshold between presence and absence.
              </p>
              <p>
                We translate this into debossing and blind-embossing. Details
                that appear only when light rakes across them. Patterns that
                reward the viewer who steps closer. The decoration is not
                obvious. It is discovered.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative aspect-square overflow-hidden rounded-glass-lg border border-white/10">
              <img
                src="https://images.pexels.com/photos/16053912/pexels-photo-16053912.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Temple relief"
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Batik & Wayang */}
      <div className="relative">
        <CurvedDivider color="smoked" flip />
        <section className="bg-smoked px-6 py-20 md:px-[7%] md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Chapter Four" title="Batik Geometry" />
              <div className="mt-6 space-y-5 text-sm leading-relaxed text-ivory/60 md:text-base">
                <p>
                  Batik is a system of signs. Each pattern carries meaning —
                  fertility, protection, the cosmos, the ancestors. The wax is
                  applied in negative: the dye fills the space around it, and
                  the pattern emerges as the absence of color.
                </p>
                <p>
                  We borrow this logic. Our geometry is often tonal — the same
                  color, woven or printed in two densities, so the pattern
                  appears only under direct light. A private grid. A quiet code.
                </p>
              </div>
            </div>
            <div>
              <SectionHeading eyebrow="Chapter Five" title="Wayang Shadow" />
              <div className="mt-6 space-y-5 text-sm leading-relaxed text-ivory/60 md:text-base">
                <p>
                  The wayang is a shadow theatre. A flat leather puppet is held
                  behind a screen, lit from behind, and the audience sees only
                  its silhouette. The form is reduced to its essential outline.
                </p>
                <p>
                  This is how we treat the figure in our campaigns. We show
                  shadow, drape, and silhouette before we show detail. The
                  garment is read as a shape, a presence, a weight — before it
                  is read as a product.
                </p>
              </div>
            </div>
          </div>
        </section>
        <CurvedDivider color="smoked" />
      </div>

      {/* Ash & Shadow closing */}
      <section className="px-6 py-20 md:px-[7%] md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading eyebrow="Closing" title="Ash and Shadow" align="center" className="mx-auto" />
          <div className="mt-8 space-y-6 text-base leading-relaxed text-ivory/60">
            <p>
              Ash is what remains after the ritual. Shadow is what remains after
              the light. UEST works in these remains — the quiet, durable
              residue of culture, translated into garments made to be worn,
              layered, and carried for years.
            </p>
            <p>
              This is not nostalgia. This is not costume. This is heritage
              treated as a living material, shaped by a modern hand, for an
              international audience that understands restraint as luxury.
            </p>
          </div>
        </div>

        <ThinDivider className="my-16" />

        <div className="text-center">
          <h2 className="font-display text-2xl uppercase tracking-wide2 text-bone md:text-3xl">Wear the Story</h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-ivory/55">The archive is open. Every piece carries the culture quietly.</p>
          <div className="mt-8">
            <Link to="/shop"><Button variant="primary" size="lg">Enter the Archive <ArrowRight size={16} /></Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
