import { Instagram, Twitter, Mail, Globe } from 'lucide-react';
import { Link } from '@/router';
import { ThinDivider } from '@/components/ui/Divider';

export function Footer() {
  return (
    <footer className="relative mt-32">
      <div className="px-6 md:px-[6%] lg:px-[7%]">
        <div className="glass rounded-glass-lg glass-highlight grain p-8 md:p-14">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-4">
              <h3 className="font-display text-3xl tracking-ultra text-bone">UEST</h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/50">
                Dark luxury streetwear. Javanese heritage translated into a global
                design language. Ritual silence, volcanic stone, temple relief.
              </p>
              <div className="mt-6 flex items-center gap-3">
                {[
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Twitter, label: 'Twitter' },
                  { icon: Mail, label: 'Email' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-glass-sm glass-sm text-ivory/60 hover:border-bronze/30 hover:text-bronze-light transition-all"
                    aria-label={s.label}
                  >
                    <s.icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Shop */}
            <div className="md:col-span-2">
              <h4 className="mb-4 text-[10px] uppercase tracking-ultra text-stone">Shop</h4>
              <ul className="space-y-3 text-sm text-ivory/60">
                <li><Link to="/shop" className="hover:text-bone transition-colors">All Products</Link></li>
                <li><Link to="/shop?drop=DROP%2004%20%E2%80%94%20ASH" className="hover:text-bone transition-colors">New Drop</Link></li>
                <li><Link to="/lookbook" className="hover:text-bone transition-colors">Lookbook</Link></li>
                <li><Link to="/size-guide" className="hover:text-bone transition-colors">Size Guide</Link></li>
              </ul>
            </div>

            {/* Info */}
            <div className="md:col-span-2">
              <h4 className="mb-4 text-[10px] uppercase tracking-ultra text-stone">House</h4>
              <ul className="space-y-3 text-sm text-ivory/60">
                <li><Link to="/about" className="hover:text-bone transition-colors">About UEST</Link></li>
                <li><Link to="/story" className="hover:text-bone transition-colors">Story / Culture</Link></li>
                <li><Link to="/contact" className="hover:text-bone transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div className="md:col-span-2">
              <h4 className="mb-4 text-[10px] uppercase tracking-ultra text-stone">Legal</h4>
              <ul className="space-y-3 text-sm text-ivory/60">
                <li><Link to="/shipping" className="hover:text-bone transition-colors">Shipping & Returns</Link></li>
                <li><Link to="/privacy" className="hover:text-bone transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-bone transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>

            {/* Shipping note */}
            <div className="md:col-span-2">
              <h4 className="mb-4 text-[10px] uppercase tracking-ultra text-stone">Worldwide</h4>
              <div className="flex items-center gap-2 text-sm text-ivory/60">
                <Globe size={14} className="text-bronze/60" />
                <span>International shipping</span>
              </div>
              <p className="mt-3 text-xs text-stone leading-relaxed">
                Express delivery to 80+ countries. Duties calculated at checkout.
              </p>
            </div>
          </div>

          <ThinDivider className="my-10" />

          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs text-stone">© {new Date().getFullYear()} UEST. All rights reserved.</p>
            <p className="text-xs text-stone tracking-wide2 uppercase">Crafted in shadow · Shipped worldwide</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
