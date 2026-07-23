import { ArrowRight, Truck, Shield, Sparkles, Ruler } from 'lucide-react';
import { Link } from '@/router';
import { Hero } from '@/components/ui/Hero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/ui/ProductCard';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { CurvedDivider, ThinDivider } from '@/components/ui/Divider';
import { products, lookbookImages } from '@/data/products';

export function HomePage() {
  const newDrop = products.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 3);
  const featuredCollection = products.filter((p) => p.drop === 'DROP 03 — STONE').slice(0, 2);

  return (
    <div>
      <Hero variant="center" />

      {/* Featured products */}
      <section className="relative px-6 py-20 md:px-[7%] md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Curated Selection"
            title="Featured Pieces"
            subtitle="A measured edit of the current archive — each piece weighted, draped, and finished with intention."
          />
          <Link to="/shop">
            <Button variant="outline" size="sm">
              View All
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 5).map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}
            />
          ))}
        </div>
      </section>

      {/* New drop / limited release */}
      <div className="relative">
        <CurvedDivider color="smoked" flip />
        <section className="relative bg-smoked px-6 py-20 md:px-[7%] md:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Just Released"
                title="Drop 04 — Ash"
                subtitle="The newest chapter. Volcanic-stone washed fleece, blind-embossed batik, and ceremonial drape. Limited quantities."
              />
              <Link to="/shop" className="mt-8 inline-block">
                <Button variant="primary" size="md">
                  Shop the Drop
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-5 lg:col-span-8">
              {newDrop.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
        <CurvedDivider color="smoked" />
      </div>

      {/* Brand story */}
      <section className="relative px-6 py-20 md:px-[7%] md:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-radial from-blue/[0.10] to-transparent blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-glass-xl glass-highlight border border-white/10 shadow-float-lg">
              <img
                src="https://images.pexels.com/photos/1040882/pexels-photo-1040882.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="UEST heritage"
                className="h-full w-full object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="The Heritage"
              title="Stone, Shadow, Silence"
              subtitle="UEST draws from the quiet weight of Javanese culture — temple relief carved in volcanic stone, the geometry of batik, the silhouettes of wayang. We translate heritage not as costume, but as a modern design language for an international audience."
            />
            <div className="mt-8 space-y-4">
              {[
                { label: 'Ritual', text: 'Each piece is finished by hand — a quiet act of making.' },
                { label: 'Heritage', text: 'Batik geometry and wayang shadow, reimagined in restraint.' },
                { label: 'Stone', text: 'Volcanic-stone washing gives every garment lived depth.' },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-bronze/60 shadow-glow" />
                  <div>
                    <p className="font-display text-xs uppercase tracking-wide2 text-bronze-light">{item.label}</p>
                    <p className="mt-1 text-sm text-ivory/55">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/story" className="mt-8 inline-block">
              <Button variant="outline" size="md">
                Read the Full Story
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured collection */}
      <div className="relative">
        <CurvedDivider color="charcoal" flip />
        <section className="relative bg-charcoal px-6 py-20 md:px-[7%] md:py-28">
          <SectionHeading
            eyebrow="Collection"
            title="Drop 03 — Stone"
            subtitle="The structural chapter. Waxed cotton, debossed temple lines, and clean ceremonial silhouettes."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredCollection.map((p) => (
              <ProductCard key={p.id} product={p} featured />
            ))}
          </div>
        </section>
        <CurvedDivider color="charcoal" />
      </div>

      {/* Lookbook teaser */}
      <section className="relative px-6 py-20 md:px-[7%] md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Editorial"
            title="The Lookbook"
            subtitle="A full-screen fashion editorial. Dark campaign atmosphere, minimal captions, cinematic restraint."
          />
          <Link to="/lookbook">
            <Button variant="outline" size="sm">
              View Full Lookbook
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {lookbookImages.slice(0, 4).map((img, i) => (
            <Link
              key={i}
              to="/lookbook"
              className={`group relative overflow-hidden rounded-glass glass-highlight border border-white/[0.08] ${
                i === 0 ? 'col-span-2 row-span-2 aspect-square md:aspect-auto' : 'aspect-[3/4]'
              }`}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="h-full w-full object-cover object-center opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3 text-[10px] uppercase tracking-wide2 text-ivory/70">
                {img.caption}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <div className="relative">
        <CurvedDivider color="smoked" flip />
        <section className="relative bg-smoked px-6 py-20 md:px-[7%] md:py-28">
          <SectionHeading
            eyebrow="Most Worn"
            title="Best Sellers"
            subtitle="The pieces that endure — chosen again and again by those who carry the aesthetic."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
        <CurvedDivider color="smoked" />
      </div>

      {/* Size guide teaser */}
      <section className="relative px-6 py-20 md:px-[7%] md:py-28">
        <GlassCard className="flex flex-col items-center gap-8 p-10 text-center md:flex-row md:justify-between md:p-14 md:text-left">
          <div className="flex items-center gap-5">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-glass glass-sm border border-bronze/20">
              <Ruler size={22} className="text-bronze-light" />
            </div>
            <div>
              <h3 className="font-display text-2xl uppercase tracking-wide2 text-bone">Find Your Fit</h3>
              <p className="mt-2 text-sm text-ivory/55">
                UEST runs oversized and boxy by design. Consult the guide before you order.
              </p>
            </div>
          </div>
          <Link to="/size-guide">
            <Button variant="secondary" size="md">
              Size Guide
              <ArrowRight size={16} />
            </Button>
          </Link>
        </GlassCard>
      </section>

      {/* Shipping section */}
      <section className="relative px-6 pb-20 md:px-[7%] md:pb-28">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { icon: Truck, title: 'Worldwide Express', text: 'Tracked delivery to 80+ countries. Duties calculated at checkout.' },
            { icon: Shield, title: 'Secure Checkout', text: 'Guest checkout only. No account required. Encrypted end to end.' },
            { icon: Sparkles, title: 'Crafted in Shadow', text: 'Every piece hand-finished. Limited runs. Made to be collected.' },
          ].map((item) => (
            <GlassCard key={item.title} className="p-8" hover>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-glass glass-sm border border-white/[0.08]">
                <item.icon size={20} className="text-bronze-light" />
              </div>
              <h3 className="font-display text-sm uppercase tracking-wide2 text-bone">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/50">{item.text}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative px-6 pb-20 md:px-[7%] md:pb-32">
        <div className="relative overflow-hidden rounded-glass-xl glass-lg glass-highlight grain p-12 md:p-20">
          <div className="absolute inset-0 bg-gradient-radial from-blue/[0.08] to-transparent" />
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blood/[0.08] blur-[80px]" />
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <p className="mb-4 inline-block rounded-glass-sm glass-sm px-3 py-1 text-[10px] uppercase tracking-ultra text-bronze-light">The Archive Awaits</p>
            <h2 className="font-display text-4xl uppercase tracking-wide2 text-bone text-balance md:text-6xl">
              Enter the House of UEST
            </h2>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-ivory/55 md:text-base">
              A global streetwear label with Javanese soul. Explore the current
              archive before the next drop lands.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/shop">
                <Button size="lg" variant="primary">
                  Shop All
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline">
                  About UEST
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
