import { type ReactNode } from 'react';
import { AmbientBackground } from '@/components/ui/AmbientBackground';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Header />
      <main className="pt-16">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative px-6 py-20 md:px-[7%] md:py-28">
      <div className="hero-glow absolute inset-0 -z-10" />
      {eyebrow && (
        <p className="mb-4 inline-block rounded-glass-sm glass-sm px-3 py-1 text-[10px] uppercase tracking-ultra text-bronze-light animate-fade-in">
          {eyebrow}
        </p>
      )}
      <h1 className="font-display text-4xl uppercase tracking-wide2 text-bone text-balance md:text-6xl lg:text-7xl animate-fade-up">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/60 md:text-lg animate-fade-up">
          {subtitle}
        </p>
      )}
    </section>
  );
}
