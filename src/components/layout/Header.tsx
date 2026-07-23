import { useEffect, useState } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { Link, navigate, useRouter } from '@/router';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Lookbook', to: '/lookbook' },
  { label: 'Story', to: '/story' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { count } = useCart();
  const route = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [route.path]);

  const isActive = (to: string) =>
    to === '/' ? route.path === '/' : route.path.startsWith(to);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'glass-dark border-b border-white/[0.06]'
            : 'bg-transparent border-b border-transparent'
        )}
        style={scrolled ? undefined : { background: 'rgba(7,6,11,0.30)', backdropFilter: 'blur(16px)' }}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 md:px-[6%] lg:px-[7%]">
          {/* Left: mobile menu / logo */}
          <div className="flex items-center gap-4">
            <button
              className="md:hidden text-bone hover:text-bronze-light transition-colors"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <Link to="/" className="group">
              <span className="font-display text-2xl font-black tracking-ultra text-bone group-hover:text-bronze-light transition-colors">
                UEST
              </span>
            </Link>
          </div>

          {/* Center: nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'group relative text-xs uppercase tracking-wide2 font-display transition-colors duration-300 py-1',
                  isActive(link.to)
                    ? 'text-bronze-light'
                    : 'text-ivory/70 hover:text-bone'
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute -bottom-0.5 left-0 h-px bg-bronze-light transition-all duration-300',
                    isActive(link.to) ? 'w-full' : 'w-0 group-hover:w-full'
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* Right: actions */}
          <div className="flex items-center gap-4 md:gap-5">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              className="text-ivory/70 hover:text-bone transition-colors"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <Link
              to="/cart"
              className="relative text-ivory/70 hover:text-bone transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={18} />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-blood-glow px-1 text-[9px] font-display text-bone">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="glass-dark border-t border-white/[0.06] animate-fade-in">
            <form
              onSubmit={handleSearch}
              className="mx-auto flex max-w-[1600px] items-center gap-3 px-6 py-4 md:px-[7%]"
            >
              <Search size={18} className="text-stone" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search the archive…"
                className="flex-1 border-none bg-transparent text-sm text-bone placeholder:text-stone focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-stone hover:text-bone transition-colors"
              >
                <X size={18} />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-void/80 backdrop-blur-deep animate-fade-in"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-[80%] max-w-sm glass-dark p-6 animate-fade-up">
            <div className="flex items-center justify-between mb-10">
              <span className="font-display text-2xl tracking-ultra text-bone">UEST</span>
              <button onClick={() => setMenuOpen(false)} className="text-stone hover:text-bone">
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'border-b border-white/[0.05] py-4 font-display text-lg uppercase tracking-wide2 transition-colors',
                    isActive(link.to) ? 'text-bronze-light' : 'text-ivory/80'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-10 flex flex-col gap-3 text-xs uppercase tracking-wide2 text-stone">
              <Link to="/size-guide" className="hover:text-bone">Size Guide</Link>
              <Link to="/shipping" className="hover:text-bone">Shipping & Returns</Link>
              <Link to="/privacy" className="hover:text-bone">Privacy</Link>
              <Link to="/terms" className="hover:text-bone">Terms</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
