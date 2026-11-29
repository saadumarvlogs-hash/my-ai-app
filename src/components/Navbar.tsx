import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {BrandLogo} from './BrandLogo';

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About Us', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Industries', href: '#industries'},
  {label: 'Portfolio', href: '#portfolio'},
  {label: 'Why Choose Us', href: '#why-choose-us'},
  {label: 'Contact', href: '#contact'},
];

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({onStartProject}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#05070D]/92 backdrop-blur-md border-b border-[#C8D0DA]/12'
          : 'bg-[#05070D]/75 backdrop-blur-sm border-b border-[#C8D0DA]/8'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Original SAAD ADWORKS Logo + Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="shrink-0 focus-visible:rounded-md"
          aria-label="SAAD ADWORKS Home"
        >
          <BrandLogo size="sm" showWordmark />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 text-sm font-medium text-[#C8D0DA] hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#087BFF] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartProject();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#087BFF] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1E8BFF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Your Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#C8D0DA]/15 bg-[#0B0F1A] text-[#F8FAFC] hover:border-[#087BFF]/50 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#C8D0DA]/12 bg-[#070B14] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#C8D0DA] hover:bg-[#0E1526] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#087BFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E8BFF] transition-colors cursor-pointer"
            >
              Start Your Project
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
