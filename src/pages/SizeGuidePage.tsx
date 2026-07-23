import { PageHeader } from '@/components/layout/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ThinDivider } from '@/components/ui/Divider';

export function SizeGuidePage() {
  const tops = [
    { size: 'S', chest: 52, length: 68, shoulder: 52, sleeve: 62 },
    { size: 'M', chest: 55, length: 70, shoulder: 54, sleeve: 63 },
    { size: 'L', chest: 58, length: 72, shoulder: 56, sleeve: 64 },
    { size: 'XL', chest: 62, length: 74, shoulder: 59, sleeve: 65 },
    { size: 'XXL', chest: 66, length: 76, shoulder: 62, sleeve: 66 },
  ];

  const bottoms = [
    { size: '28', waist: 72, hip: 96, length: 102 },
    { size: '30', waist: 76, hip: 100, length: 103 },
    { size: '32', waist: 82, hip: 104, length: 104 },
    { size: '34', waist: 88, hip: 108, length: 105 },
    { size: '36', waist: 94, hip: 112, length: 106 },
  ];

  const footwear = [
    { size: '40', eu: 40, uk: 6, cm: 25 },
    { size: '41', eu: 41, uk: 7, cm: 26 },
    { size: '42', eu: 42, uk: 8, cm: 27 },
    { size: '43', eu: 43, uk: 9, cm: 28 },
    { size: '44', eu: 44, uk: 10, cm: 29 },
    { size: '45', eu: 45, uk: 11, cm: 30 },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Reference"
        title="Size Guide"
        subtitle="UEST runs oversized and boxy by design. Measure a piece you already own and compare."
      />

      <section className="px-6 pb-24 md:px-[7%]">
        {/* Fit note */}
        <GlassCard className="mb-8 p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-sm uppercase tracking-wide2 text-bronze-light">How UEST Fits</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ivory/55">
                Most tops are cut oversized with a boxy, dropped-shoulder silhouette. If you prefer a closer fit, size down one. Bottoms run true to size with a wide-leg drape. Footwear is true to size with a roomy toe box.
              </p>
            </div>
          </div>
        </GlassCard>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Tops */}
          <GlassCard className="p-6 md:p-8">
            <SectionHeading eyebrow="Tops · Outerwear" title="Tops" />
            <p className="mb-5 mt-2 text-xs text-stone">Measurements in cm · laid flat</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    {['Size', 'Chest', 'Length', 'Shoulder', 'Sleeve'].map((h) => (
                      <th key={h} className="px-3 py-3 text-left text-[10px] uppercase tracking-wide2 text-stone">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tops.map((row) => (
                    <tr key={row.size} className="border-b border-white/[0.04]">
                      <td className="px-3 py-3 font-display text-bone">{row.size}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.chest}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.length}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.shoulder}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          {/* Bottoms */}
          <GlassCard className="p-6 md:p-8">
            <SectionHeading eyebrow="Bottoms" title="Bottoms" />
            <p className="mb-5 mt-2 text-xs text-stone">Measurements in cm</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    {['Size', 'Waist', 'Hip', 'Length'].map((h) => (
                      <th key={h} className="px-3 py-3 text-left text-[10px] uppercase tracking-wide2 text-stone">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bottoms.map((row) => (
                    <tr key={row.size} className="border-b border-white/[0.04]">
                      <td className="px-3 py-3 font-display text-bone">{row.size}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.waist}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.hip}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>

        {/* Footwear */}
        <div className="mt-8">
          <GlassCard className="p-6 md:p-8">
            <SectionHeading eyebrow="Footwear" title="Footwear" />
            <p className="mb-5 mt-2 text-xs text-stone">True to size · roomy toe box</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm md:max-w-2xl">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    {['Size (EU)', 'UK', 'Foot length (cm)'].map((h) => (
                      <th key={h} className="px-3 py-3 text-left text-[10px] uppercase tracking-wide2 text-stone">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {footwear.map((row) => (
                    <tr key={row.size} className="border-b border-white/[0.04]">
                      <td className="px-3 py-3 font-display text-bone">{row.eu}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.uk}</td>
                      <td className="px-3 py-3 text-ivory/60">{row.cm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>

        {/* How to measure */}
        <div className="mt-12">
          <ThinDivider className="mb-10" />
          <SectionHeading eyebrow="Reference" title="How to Measure" />
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { title: 'Chest', text: 'Lay a garment flat. Measure across the chest, 2cm below the armpits. Double the number.' },
              { title: 'Waist', text: 'Measure around your natural waistline, the narrowest part, keeping the tape relaxed.' },
              { title: 'Length', text: 'For tops: from the highest point of the shoulder to the hem. For bottoms: from waist to ankle.' },
            ].map((item) => (
              <GlassCard key={item.title} variant="sm" className="p-6">
                <h3 className="font-display text-sm uppercase tracking-wide2 text-bronze-light">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/55">{item.text}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
