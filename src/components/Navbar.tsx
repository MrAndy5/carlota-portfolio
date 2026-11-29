import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ARTIST_INFO, NAV_ITEMS } from '../data/portfolio';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('about');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#161212]/80 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#161212]/70 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-xs tracking-[0.22em] uppercase text-[#F5F5F0]/90 hover:text-[#F2A2E8] transition-colors"
        >
          <span className="inline-block w-2 h-2 rotate-45 bg-[#F2A2E8] group-hover:scale-125 transition-transform" />
          <span className="font-medium whitespace-nowrap">
            {ARTIST_INFO.shortName}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Índice del portfolio"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative text-[11px] tracking-[0.18em] uppercase transition-colors py-1 ${
                  isActive
                    ? 'text-[#F2A2E8]'
                    : 'text-[#F5F5F0]/70 hover:text-[#F5F5F0]'
                }`}
              >
                <span className="text-[#F2A2E8]/60 mr-1.5 font-mono text-[10px]">
                  {item.num}.
                </span>
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#F2A2E8]"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={ARTIST_INFO.pdfPath}
            download={ARTIST_INFO.pdfDownloadName}
            className="inline-flex items-center gap-2 rounded-full border border-[#F2A2E8]/45 bg-[#F2A2E8]/10 hover:bg-[#F2A2E8] text-[#F5F5F0] hover:text-[#161212] px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase font-medium transition-all duration-300"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.25} />
            <span className="hidden sm:inline">PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden p-2 text-[#F5F5F0]/85 hover:text-[#F2A2E8] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.25} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.25} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Navegación móvil"
            className="lg:hidden overflow-hidden bg-[#161212]/95 backdrop-blur-lg border-b border-white/10"
          >
            <div className="px-6 py-5 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-white/5 text-xs tracking-[0.2em] uppercase text-[#F5F5F0]/85 hover:text-[#F2A2E8]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-[#F2A2E8]/75">
                    {item.num}
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
