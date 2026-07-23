import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';

export function PrivacyPage() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Privacy Policy" subtitle="How UEST collects, uses, and protects your information." />
      <section className="px-6 pb-24 md:px-[7%]">
        <GlassCard className="mx-auto max-w-3xl p-8 md:p-10">
          <div className="space-y-8">
            <Section title="Overview" body="UEST respects your privacy. This policy explains what information we collect during guest checkout, how we use it, and the choices you have. We do not require an account to shop with us." />
            <Section title="Information We Collect" body="When you place an order, we collect your name, email, shipping address, phone number (optional), and payment details. Payment information is processed by our encrypted payment provider and is not stored on our servers. We also collect browsing data through cookies to improve your experience." />
            <Section title="How We Use Information" body="We use your information to process and ship your order, communicate about your purchase, calculate duties and taxes, prevent fraud, and improve our products and services. We do not sell your personal data to third parties." />
            <Section title="Cookies" body="We use essential cookies to operate the site and optional cookies to understand how you use it. You can disable optional cookies in your browser settings without affecting your ability to shop." />
            <Section title="Data Retention" body="We retain order information for as long as necessary to provide our services and comply with legal obligations. You may request deletion of your personal data at any time by contacting us." />
            <Section title="Your Rights" body="Depending on your location, you may have the right to access, correct, export, or delete your personal data. To exercise these rights, contact us through the contact page." />
            <Section title="International Transfers" body="UEST ships worldwide. Your information may be processed in countries with different data protection laws. We take measures to ensure your data is protected in accordance with this policy regardless of where it is processed." />
            <Section title="Security" body="We use encryption and secure protocols to protect your data. However, no method of transmission over the internet is completely secure. We strive to use commercially acceptable means to protect your information." />
            <Section title="Contact" body="For privacy questions or requests, contact us at privacy@uest.studio. We will respond within 30 days." />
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
