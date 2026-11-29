import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { PRINTS_SECTION, type ArtworkItem } from '../data/portfolio';

interface PrintsSectionProps {
  onOpenLightbox: (items: ArtworkItem[], index: number) => void;
}

export function PrintsSection({ onOpenLightbox }: PrintsSectionProps) {
  const allPrints = [...PRINTS_SECTION.posters, ...PRINTS_SECTION.magazine];

  const openItem = (item: ArtworkItem) => {
    const idx = allPrints.findIndex((p) => p.id === item.id);
    onOpenLightbox(allPrints, idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="prints"
      className="relative bg-[#161212] text-[#F5F5F0] py-24 sm:py-32 px-6 sm:px-10 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/12 pb-10 mb-14"
        >
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-[#F2A2E8]/80 mb-2">
              03 / Diseño Gráfico y Editorial
            </p>
            <h2 className="font-script text-6xl sm:text-8xl text-[#F2A2E8] leading-none">
              {PRINTS_SECTION.scriptTitle}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="font-serif italic text-xl sm:text-2xl text-[#F5F5F0]/85 leading-relaxed">
              {PRINTS_SECTION.introSubtitle}
            </p>
          </div>
        </motion.div>

        {/* Cartelería experimental — asymmetric editorial 3-column showcase */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs tracking-[0.24em] uppercase text-[#F5F5F0]/65">
              Cartelería Experimental
            </h3>
            <span className="text-[11px] font-mono text-[#F2A2E8]/70">
              03 PIEZAS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
            {PRINTS_SECTION.posters.map((poster, idx) => (
              <motion.button
                key={poster.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                onClick={() => openItem(poster)}
                className={`group text-left w-full focus:outline-none ${
                  idx === 1 ? 'md:mt-10' : ''
                }`}
              >
                <div className="relative overflow-hidden bg-[#1F1A1A] border border-white/10">
                  <img
                    src={poster.image}
                    alt={poster.title}
                    loading="lazy"
                    className="w-full aspect-[744/1053] object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161212]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                    <span className="text-xs tracking-[0.18em] uppercase text-[#F5F5F0]">
                      Abrir lámina
                    </span>
                    <Expand
                      className="w-4 h-4 text-[#F2A2E8]"
                      strokeWidth={1.25}
                    />
                  </div>
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-2">
                  <h4 className="font-serif text-lg sm:text-xl text-[#F5F5F0] group-hover:text-[#F2A2E8] transition-colors">
                    {poster.title}
                  </h4>
                  <span className="font-mono text-[10px] text-[#F5F5F0]/45">
                    0{idx + 1}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Revista Ficticia ("Dinosaur Designs / Hands On") Bento Layout */}
        <div className="pt-14 border-t border-white/12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-5">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#F2A2E8] mb-2">
                Proyecto Editorial · Revista Ficticia
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#F5F5F0] mb-4">
                Dinosaur Designs / Hands On
              </h3>
              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#F5F5F0]/75">
                {PRINTS_SECTION.magazineSubtitle}
              </p>
            </div>

            {/* Wide open spread featured card */}
            <div className="lg:col-span-7">
              {(() => {
                const spread = PRINTS_SECTION.magazine[3];
                return (
                  <button
                    type="button"
                    onClick={() => openItem(spread)}
                    className="group relative w-full text-left overflow-hidden border border-white/12 bg-[#1A1515] focus:outline-none"
                  >
                    <img
                      src={spread.image}
                      alt={spread.title}
                      loading="lazy"
                      className="w-full aspect-[1947/1380] object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    />
                    <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="font-serif text-base text-[#F5F5F0] group-hover:text-[#F2A2E8] transition-colors">
                        {spread.title}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#F5F5F0]/60">
                        <Expand className="w-3.5 h-3.5" strokeWidth={1.25} />
                        Doble página
                      </span>
                    </div>
                  </button>
                );
              })()}
            </div>
          </div>

          {/* 3 individual magazine pages */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PRINTS_SECTION.magazine.slice(0, 3).map((pageItem, idx) => (
              <motion.button
                key={pageItem.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => openItem(pageItem)}
                className="group text-left focus:outline-none"
              >
                <div className="relative overflow-hidden border border-white/10 bg-[#1F1A1A]">
                  <img
                    src={pageItem.image}
                    alt={pageItem.title}
                    loading="lazy"
                    className="w-full aspect-[744/1053] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#161212]/0 group-hover:bg-[#161212]/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-[#161212]/80 text-[#F5F5F0] p-2.5">
                      <Expand className="w-4 h-4" strokeWidth={1.25} />
                    </span>
                  </div>
                </div>
                <p className="mt-3 font-serif text-base text-[#F5F5F0] group-hover:text-[#F2A2E8] transition-colors">
                  {pageItem.title}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
