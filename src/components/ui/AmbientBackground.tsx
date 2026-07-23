export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Deep void base */}
      <div className="absolute inset-0 bg-[#07060b]" />

      {/* Top-left: electric blue */}
      <div
        className="absolute -top-1/4 -left-1/4 h-[70vh] w-[70vh] rounded-full animate-drift"
        style={{ background: 'radial-gradient(circle, rgba(50,100,255,0.18) 0%, rgba(30,60,180,0.10) 40%, transparent 70%)', filter: 'blur(80px)' }}
      />

      {/* Top-right: deep indigo/teal */}
      <div
        className="absolute -top-1/6 right-0 h-[55vh] w-[55vh] rounded-full animate-drift2"
        style={{ background: 'radial-gradient(circle, rgba(40,200,220,0.10) 0%, rgba(20,80,180,0.08) 45%, transparent 70%)', filter: 'blur(100px)' }}
      />

      {/* Center: muted purple */}
      <div
        className="absolute top-1/3 left-1/4 h-[60vh] w-[60vh] rounded-full animate-pulse-slow"
        style={{ background: 'radial-gradient(circle, rgba(100,60,200,0.13) 0%, rgba(60,30,130,0.07) 50%, transparent 70%)', filter: 'blur(90px)' }}
      />

      {/* Bottom-right: blood red */}
      <div
        className="absolute bottom-0 right-0 h-[50vh] w-[50vh] rounded-full animate-drift3"
        style={{ background: 'radial-gradient(circle, rgba(180,30,60,0.14) 0%, rgba(120,20,40,0.08) 45%, transparent 70%)', filter: 'blur(80px)' }}
      />

      {/* Bottom-left: warm bronze */}
      <div
        className="absolute bottom-1/4 -left-1/6 h-[40vh] w-[40vh] rounded-full animate-pulse-slow2"
        style={{ background: 'radial-gradient(circle, rgba(138,106,59,0.10) 0%, rgba(90,60,20,0.05) 50%, transparent 70%)', filter: 'blur(70px)' }}
      />

      {/* Subtle center darkening vignette */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(7,6,11,0.6) 100%)' }}
      />

      {/* Grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
