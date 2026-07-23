import { ArrowRight } from 'lucide-react';
import { Link } from '@/router';
import { Button } from '@/components/ui/Button';
import { heroImages } from '@/data/products';

type HeroVariant = 'center' | 'left' | 'right';

export function Hero({ variant = 'center' }: { variant?: HeroVariant }) {
  const image = heroImages[0];

  if (variant === 'center') {
    return (
      <section className="relative min-h-[88vh] overflow-hidden px-6 pb-20 pt-12 md:px-[7%] md:pt-24">
        <div className="hero-glow absolute inset-0 -z-10" />

        {/* Centered visual */}
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute -inset-8 bg-gradient-radial from-blue/10 to-transparent blur-3xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-glass-xl glass-highlight shadow-float-lg md:aspect-[16/10]">
            <img src={image} alt="UEST campaign" className="h-full w-full object-cover object-center opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-void/10 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-void/40 via-transparent to-void/40" />
          </div>
        </div>

        {/* Centered copy below */}
        <div className="relative z-10 mx-auto mt-12 max-w-2xl text-center">
          <p className="mb-5 inline-block rounded-glass-sm glass-sm px-3 py-1 text-[10px] uppercase tracking-ultra text-bronze-light animate-fade-in">
            DROP 04 — ASH
          </p>
          <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-wide2 text-bone text-balance md:text-7xl lg:text-8xl animate-fade-up">
            Ritual Silence
          </h1>
          <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-ivory/60 md:text-lg animate-fade-up">
            Heritage cast in shadow. Volcanic stone, temple relief, and the
            geometry of batik — translated into modern streetwear.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up">
            <Link to="/shop">
              <Button size="lg" variant="primary">
                Enter the Archive
                <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/lookbook">
              <Button size="lg" variant="outline">
                View Lookbook
              </Button>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const Copy = () => (
    <div className="relative z-10">
      <p className="mb-5 inline-block rounded-glass-sm glass-sm px-3 py-1 text-[10px] uppercase tracking-ultra text-bronze-light animate-fade-in">
        DROP 04 — ASH
      </p>
      <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-wide2 text-bone text-balance md:text-7xl lg:text-8xl animate-fade-up">
        Ritual<br />Silence
      </h1>
      <p className="mt-7 max-w-md text-base leading-relaxed text-ivory/60 md:text-lg animate-fade-up">
        Heritage cast in shadow. Volcanic stone, temple relief, and the geometry
        of batik — translated into modern streetwear for a global audience.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row animate-fade-up">
        <Link to="/shop">
          <Button size="lg" variant="primary">
            Enter the Archive
            <ArrowRight size={16} />
          </Button>
        </Link>
        <Link to="/lookbook">
          <Button size="lg" variant="outline">
            View Lookbook
          </Button>
        </Link>
      </div>
    </div>
  );

  const Visual = () => (
    <div className="relative">
      <div className="absolute -inset-10 bg-gradient-radial from-blue/[0.10] to-transparent blur-3xl" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-glass-xl glass-highlight border border-white/10 shadow-float-lg">
        <img src={image} alt="UEST campaign" className="h-full w-full object-cover object-center opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/[0.06] to-transparent" />
      </div>
      <div className="absolute -bottom-6 -left-6 hidden md:block animate-float-slow">
        <div className="glass-dark rounded-glass glass-highlight px-5 py-4 shadow-float">
          <p className="text-[9px] uppercase tracking-ultra text-bronze/70">Limited Release</p>
          <p className="mt-1 font-display text-sm uppercase tracking-wide2 text-bone">120 pieces</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="relative min-h-[88vh] overflow-hidden px-6 pb-20 pt-12 md:px-[7%] md:pt-24">
      <div className="hero-glow absolute inset-0 -z-10" />
      <div
        className={`mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-2 ${
          variant === 'left' ? '' : 'md:[&>*:first-child]:order-2'
        }`}
      >
        <Copy />
        <Visual />
      </div>
    </section>
  );
}
