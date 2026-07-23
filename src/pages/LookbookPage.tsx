import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageHeader } from '@/components/layout/Layout';
import { lookbookImages } from '@/data/products';
import { cn } from '@/lib/utils';

export function LookbookPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const open = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i === null ? null : (i - 1 + lookbookImages.length) % lookbookImages.length));
  const next = () => setLightbox((i) => (i === null ? null : (i + 1) % lookbookImages.length));

  return (
    <div>
      <PageHeader
        eyebrow="Editorial"
        title="Lookbook"
        subtitle="A full-screen fashion editorial. Dark campaign atmosphere, minimal captions, cinematic restraint."
      />

      {/* Intro full-bleed */}
      <section className="px-6 md:px-[7%]">
        <div className="relative aspect-[16/9] overflow-hidden rounded-glass-lg border border-white/10 shadow-float md:aspect-[21/9]">
          <img
            src={lookbookImages[0].src}
            alt="UEST lookbook"
            className="h-full w-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/10 to-transparent" />
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
            <p className="text-[11px] uppercase tracking-ultra text-bronze/70">Drop 04 — Ash · The Campaign</p>
            <p className="mt-2 font-display text-2xl uppercase tracking-wide2 text-bone md:text-4xl text-balance max-w-lg">
              Shadow as silhouette. Stone as surface.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial grid */}
      <section className="px-6 py-20 md:px-[7%] md:py-28">
        <div className="grid auto-rows-[280px] grid-cols-2 gap-3 md:auto-rows-[360px] md:grid-cols-4 md:gap-4">
          {lookbookImages.map((img, i) => (
            <button
              key={i}
              onClick={() => open(i)}
              className={cn(
                'group relative overflow-hidden rounded-glass border border-white/[0.06] transition-all duration-500 hover:border-white/15',
                img.span
              )}
            >
              <img
                src={img.src}
                alt={img.caption}
                loading="lazy"
                className="h-full w-full object-cover object-center opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 text-[10px] uppercase tracking-wide2 text-ivory/60">
                {img.caption}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-void/95 backdrop-blur-deep animate-fade-in" onClick={close}>
          <button className="absolute right-6 top-6 text-ivory/60 hover:text-bone transition-colors" onClick={close}>
            <X size={26} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-glass glass-sm border border-white/10 text-ivory/60 hover:text-bone hover:border-white/20 transition-all md:left-8"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft size={22} />
          </button>
          <div className="relative max-h-[85vh] max-w-4xl px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={lookbookImages[lightbox].src}
              alt={lookbookImages[lightbox].caption}
              className="max-h-[85vh] w-auto rounded-glass-lg object-contain"
            />
            <p className="mt-4 text-center text-xs uppercase tracking-wide2 text-ivory/60">
              {lookbookImages[lightbox].caption}
            </p>
          </div>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-glass glass-sm border border-white/10 text-ivory/60 hover:text-bone hover:border-white/20 transition-all md:right-8"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
