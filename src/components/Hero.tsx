import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { ARTIST_INFO, NAV_ITEMS } from '../data/portfolio';
import { EditorialStar, LaceBorder } from './EditorialStar';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#161212] text-[#F5F5F0] pt-24 pb-6"
    >
      {/* Botanical background photo from Page 1 */}
      <div className="absolute inset-0">
        <img
          src={ARTIST_INFO.heroBg}
          alt="Fondo botánico de la portada del portfolio"
          className="w-full h-full object-cover opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#161212]/80 via-[#161212]/45 to-[#161212]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#161212_95%)]" />
      </div>

      {/* Editorial top meta line */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 pt-4 flex items-center justify-between text-[11px] tracking-[0.26em] uppercase text-[#F5F5F0]/80">
        <span>{ARTIST_INFO.name}</span>
        <span className="font-mono text-[#F2A2E8]">{ARTIST_INFO.years}</span>
      </div>

      {/* Central monumental composition */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 my-auto py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-block w-full"
        >
          <p className="text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#F5F5F0]/75 mb-6">
            [{ARTIST_INFO.role}] — PORTFOLIO {ARTIST_INFO.years}
          </p>

          <h1 className="font-serif font-light tracking-[0.06em] uppercase text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.02] text-[#F5F5F0]">
            CARLOTA SÁNCHEZ
            <span className="block italic font-normal text-[#F5F5F0]/90 mt-1">
              DE ÁGREDA
            </span>
          </h1>

          {/* Calligraphic pink "Portfolio" accent */}
          <motion.span
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="block font-script text-6xl sm:text-8xl md:text-9xl text-[#F2A2E8] -mt-4 sm:-mt-7 drop-shadow-[0_6px_28px_rgba(242,162,232,0.28)] select-none"
          >
            Portfolio
          </motion.span>
        </motion.div>

        {/* Editorial Contents Strip (inspired by Page 2) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 sm:mt-14 max-w-3xl mx-auto border-t border-b border-white/15 py-4 px-2"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] tracking-[0.2em] uppercase">
            {NAV_ITEMS.slice(0, 5).map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="group inline-flex items-center gap-2 text-[#F5F5F0]/75 hover:text-[#F2A2E8] transition-colors"
              >
                <span className="font-mono text-[#F2A2E8]/70 group-hover:text-[#F2A2E8]">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator + delicate lace divider */}
      <div className="relative z-10 w-full flex flex-col items-center gap-5">
        <a
          href="#about"
          aria-label="Desplazar hacia About Me"
          className="group flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[#F5F5F0]/65 hover:text-[#F2A2E8] transition-colors"
        >
          <EditorialStar className="w-5 h-5 opacity-80 group-hover:rotate-45 transition-transform duration-500" />
          <span>Explorar</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.25} />
          </motion.div>
        </a>
        <LaceBorder />
      </div>
    </section>
  );
}
