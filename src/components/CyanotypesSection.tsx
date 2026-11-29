import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { CYANOTYPES_SECTION, type ArtworkItem } from '../data/portfolio';
import { EditorialStar } from './EditorialStar';

interface CyanotypesSectionProps {
  onOpenLightbox: (items: ArtworkItem[], index: number) => void;
}

export function CyanotypesSection({ onOpenLightbox }: CyanotypesSectionProps) {
  const allCyanotypes = [
    ...CYANOTYPES_SECTION.references,
    ...CYANOTYPES_SECTION.archive,
  ];

  const openItem = (item: ArtworkItem) => {
    const idx = allCyanotypes.findIndex((c) => c.id === item.id);
    onOpenLightbox(allCyanotypes, idx >= 0 ? idx : 0);
  };

  const mainHighlights = CYANOTYPES_SECTION.archive.slice(0, 5);
  const textileHearts = CYANOTYPES_SECTION.archive.slice(5, 8);
  const sacredMotifs = CYANOTYPES_SECTION.archive.slice(8, 11);

  return (
    <section
      id="cyanotypes"
      className="relative bg-[#13171D] text-[#F5F5F0] py-24 sm:py-32 px-6 sm:px-10 overflow-hidden border-t border-[#2B547E]/30"
    >
      {/* Subtle Prussian Blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[34rem] h-[34rem] rounded-full bg-[#2B547E]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#2B547E]/15 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-[#7CA5CC]/20 pb-12 mb-14"
        >
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#7CA5CC]">
                04 / Cyanotypes · Experimental Works
              </span>
              <EditorialStar className="w-5 h-5" color="#F2A2E8" />
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl tracking-[0.06em] uppercase font-normal text-[#F2A2E8] leading-[0.98]">
              {CYANOTYPES_SECTION.title}
            </h2>
            <p className="font-script text-3xl sm:text-4xl text-[#7CA5CC] leading-snug pt-1">
              {CYANOTYPES_SECTION.scriptSubtitle}
            </p>
          </div>

          <div className="lg:col-span-6 lg:pt-4">
            <p className="font-sans text-sm sm:text-base leading-[1.85] text-[#F5F5F0]/82">
              {CYANOTYPES_SECTION.description}
            </p>
          </div>
        </motion.div>

        {/* Visual References strip (Page 11) */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[11px] tracking-[0.25em] uppercase text-[#7CA5CC]">
              Archivo de Referentes · Devoción & Indumentaria
            </h3>
            <span className="font-mono text-[10px] text-[#F5F5F0]/45">
              04 PLACAS
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CYANOTYPES_SECTION.references.map((ref, idx) => (
              <motion.button
                key={ref.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => openItem(ref)}
                className="group relative overflow-hidden border border-[#2B547E]/40 bg-[#0E1217] text-left focus:outline-none"
              >
                <img
                  src={ref.image}
                  alt={ref.title}
                  loading="lazy"
                  className="w-full aspect-square object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#0E1217]/0 group-hover:bg-[#0E1217]/45 transition-colors flex items-end p-3">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#F5F5F0] bg-[#13171D]/85 px-2.5 py-1 border border-[#7CA5CC]/30">
                    <Expand className="w-3 h-3 text-[#7CA5CC]" strokeWidth={1.25} />
                    {ref.title}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Negatives, Portada & Raw Textile Archive */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] tracking-[0.25em] uppercase text-[#F2A2E8]/85">
              Negativos, Portada y Pruebas en Cianotipia
            </h3>
            <span className="font-mono text-[10px] text-[#7CA5CC]">
              AZUL DE PRUSIA · TEJIDO
            </span>
          </div>

          {/* Top 5 square-ish plates: burlap, negativos, veil, seal, portada */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {mainHighlights.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => openItem(item)}
                className="group text-left focus:outline-none"
              >
                <div className="relative overflow-hidden border border-[#7CA5CC]/25 bg-[#0E1217]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full aspect-[10/11] object-cover group-hover:scale-[1.04] transition-transform duration-600"
                  />
                  <div className="absolute inset-0 bg-[#13171D]/0 group-hover:bg-[#13171D]/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-[#13171D]/85 p-2.5 border border-[#7CA5CC]/40">
                      <Expand className="w-4 h-4 text-[#7CA5CC]" strokeWidth={1.25} />
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 font-serif text-sm sm:text-base text-[#F5F5F0] group-hover:text-[#7CA5CC] transition-colors">
                  {item.title}
                </p>
              </motion.button>
            ))}
          </div>

          {/* 3 wide textile sacred heart proofs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {textileHearts.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onClick={() => openItem(item)}
                className="group text-left focus:outline-none"
              >
                <div className="relative overflow-hidden border border-[#7CA5CC]/25 bg-[#0E1217]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full aspect-[16/11] object-cover group-hover:scale-[1.03] transition-transform duration-600"
                  />
                </div>
                <p className="mt-2.5 font-serif text-base text-[#F5F5F0] group-hover:text-[#7CA5CC] transition-colors">
                  {item.title}
                </p>
              </motion.button>
            ))}
          </div>

          {/* 3 vertical cross & mitre proofs from Page 13 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
            {sacredMotifs.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onClick={() => openItem(item)}
                className="group text-left focus:outline-none"
              >
                <div className="relative overflow-hidden border border-[#7CA5CC]/25 bg-[#0E1217]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover group-hover:scale-[1.03] transition-transform duration-600"
                  />
                </div>
                <p className="mt-2.5 font-serif text-base text-[#F5F5F0] group-hover:text-[#7CA5CC] transition-colors">
                  {item.title}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
