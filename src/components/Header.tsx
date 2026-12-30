import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/catalog';

interface HeaderProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#precos', label: 'Preços' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Header({ onOpenQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Company logo */}
        <a
          href="#topo"
          className="flex items-center gap-2.5 shrink-0"
          aria-label={STUDIO_INFO.fullName}
        >
          <img
            src={STUDIO_IMAGES.logo}
            alt={STUDIO_INFO.fullName}
            className="h-8 sm:h-10 w-auto rounded-sm object-contain"
          />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-on-surface hover:after:w-full after:transition-all after:duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu trigger on small viewports) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center justify-center bg-primary text-on-primary px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-sm font-headline text-[11px] sm:text-xs font-bold tracking-wider uppercase hover:bg-on-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] sm:min-h-[40px]"
          >
            Agendar
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-outline-variant bg-surface-container-low px-4 py-4"
        >
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-base text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-sm transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-base text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-sm transition-colors duration-150"
            >
              Contato
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
