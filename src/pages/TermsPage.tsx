import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';

export function TermsPage() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" subtitle="The terms that govern your use of the UEST store and your purchases." />
      <section className="px-6 pb-24 md:px-[7%]">
        <GlassCard className="mx-auto max-w-3xl p-8 md:p-10">
          <div className="space-y-8">
            <Section title="Acceptance of Terms" body="By accessing or purchasing from the UEST store, you agree to these terms and conditions. If you do not agree, please do not use the site or make a purchase." />
            <Section title="Guest Checkout" body="UEST operates a guest-only checkout. No account is required or offered. You provide your details at the point of purchase, and we process your order without creating a user profile." />
            <Section title="Orders & Payment" body="All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order. Payment is processed at checkout. Prices are listed in USD and may change without notice. Duties and taxes are calculated at checkout based on your destination." />
            <Section title="Shipping" body="We ship worldwide with tracked delivery. Estimated delivery times are provided at checkout but are not guaranteed. UEST is not responsible for delays caused by customs, carriers, or events beyond our control. Risk of loss passes to you upon delivery." />
            <Section title="Returns & Exchanges" body="Returns are accepted within 30 days of delivery, subject to the conditions outlined on our Shipping & Returns page. Limited and final sale pieces are not eligible for return. Exchanges are subject to availability." />
            <Section title="Product Representation" body="We make every effort to display our products accurately. However, colors and details may vary slightly from what appears on your screen due to monitor settings, photography, and the handmade nature of our finishing process." />
            <Section title="Intellectual Property" body="All content on this site — including imagery, text, designs, logos, and the UEST name — is the property of UEST and protected by intellectual property laws. You may not reproduce, distribute, or use our content without written permission." />
            <Section title="Limitation of Liability" body="UEST is not liable for indirect, incidental, or consequential damages arising from your use of the site or products. Our total liability for any claim is limited to the amount you paid for the relevant order." />
            <Section title="Governing Law" body="These terms are governed by the laws applicable in our operating jurisdiction. Any disputes will be resolved in accordance with those laws." />
            <Section title="Changes to Terms" body="We may update these terms at any time. Continued use of the site after changes constitutes acceptance of the updated terms." />
            <p className="text-xs text-stone border-t border-white/[0.05] pt-6">Last updated: {new Date().getFullYear()}</p>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-display text-sm uppercase tracking-wide2 text-bronze-light">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ivory/60">{body}</p>
    </div>
  );
}
