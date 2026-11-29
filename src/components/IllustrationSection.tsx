import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { ILLUSTRATION_SECTION, type ArtworkItem } from '../data/portfolio';
import { EditorialStar } from './EditorialStar';

interface IllustrationSectionProps {
  onOpenLightbox: (items: ArtworkItem[], index: number) => void;
}

export function IllustrationSection({
  onOpenLightbox,
}: IllustrationSectionProps) {
  const allSectionItems = [
    ...ILLUSTRATION_SECTION.editionItems,
    ...ILLUSTRATION_SECTION.plates,
  ];

  const openItem = (item: ArtworkItem) => {
    const idx = allSectionItems.findIndex((i) => i.id === item.id);
    onOpenLightbox(allSectionItems, idx >= 0 ? idx : 0);
  };

  return (
    <section id="illustration" className="relative bg-[#161212] text-[#F5F5F0]">
      {/* Dark editorial hero for Lady of Shalott */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-24 sm:pt-32 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#C5A869]/85 border-b border-white/10 pb-4 mb-14">
          <span>02 / ILLUSTRATION</span>
          <span className="hidden sm:inline">
            {ILLUSTRATION_SECTION.eyebrow}
          </span>
          <span>PRE-RAPHAELITE · MEDIEVALISM</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left copy column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <h2 className="font-serif text-4xl sm:text-6xl tracking-[0.06em] uppercase font-normal text-[#F2A2E8] leading-[0.98]">
                {ILLUSTRATION_SECTION.title}
              </h2>
              <p className="font-script text-5xl sm:text-6xl text-[#F5F5F0] -mt-2">
                {ILLUSTRATION_SECTION.scriptTitle}
              </p>
            </div>

            <div className="h-px w-16 bg-[#C5A869]/60" />

            <p className="font-sans text-sm sm:text-base leading-[1.85] text-[#F5F5F0]/80">
              {ILLUSTRATION_SECTION.description}
            </p>

            {/* Cover & Endpaper cards */}
            <div className="pt-4">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#C5A869] mb-4">
                Cubierta y contraguarda
              </p>
              <div className="grid grid-cols-2 gap-4">
                {ILLUSTRATION_SECTION.editionItems.slice(0, 2).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openItem(item)}
                    className="group relative text-left overflow-hidden border border-[#C5A869]/25 bg-[#1F1A1A] focus:outline-none focus:ring-1 focus:ring-[#C5A869]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full aspect-[525/744] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-[#161212]/0 group-hover:bg-[#161212]/40 transition-colors flex items-end p-3">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#F5F5F0] bg-[#161212]/80 px-2.5 py-1">
                        <Expand className="w-3 h-3" strokeWidth={1.25} />
                        Ver detalle
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right featured book mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            {(() => {
              const mockup = ILLUSTRATION_SECTION.editionItems[2];
              return (
                <button
                  type="button"
                  onClick={() => openItem(mockup)}
                  className="group relative w-full text-left overflow-hidden border border-[#C5A869]/25 bg-[#1F1A1A] block focus:outline-none focus:ring-1 focus:ring-[#C5A869]"
                >
                  <img
                    src={mockup.image}
                    alt={mockup.title}
                    loading="lazy"
                    className="w-full aspect-[1650/1101] object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                  <div className="p-5 border-t border-white/10 flex items-center justify-between gap-4 bg-[#1A1515]">
                    <div>
                      <p className="font-serif text-lg tracking-wide text-[#F5F5F0]">
                        {mockup.title}
                      </p>
                      <p className="text-xs text-[#C5A869]/85 tracking-[0.16em] uppercase mt-0.5">
                        {mockup.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#F5F5F0]/75 group-hover:text-[#C5A869] transition-colors">
                      <Expand className="w-4 h-4" strokeWidth={1.25} />
                      Ampliar
                    </span>
                  </div>
                </button>
              );
            })()}
          </motion.div>
        </div>
      </div>

      {/* Warm paper sub-band for illustrations + original Tennyson fragments */}
      <div className="bg-[#F4F1EA] text-[#181818] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-[#181818]/15 pb-5">
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#8A6D3B] mb-2">
                Pliegos interiores · Alfred Tennyson
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl tracking-[0.04em] uppercase">
                {ILLUSTRATION_SECTION.subGalleryTitle}
              </h3>
            </div>
            <EditorialStar className="w-8 h-8 shrink-0" color="#C5A869" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6">
            {ILLUSTRATION_SECTION.plates.map((plate, index) => (
              <motion.button
                key={plate.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25) }}
                onClick={() => openItem(plate)}
                className="group text-left focus:outline-none"
              >
                <div className="relative overflow-hidden bg-[#EAE2D3] border border-[#181818]/10 shadow-[0_10px_28px_rgba(22,18,18,0.08)]">
                  <img
                    src={plate.image}
                    alt={plate.title}
                    loading="lazy"
                    className="w-full aspect-[525/744] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#161212]/0 group-hover:bg-[#161212]/25 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-[#161212]/80 text-[#F5F5F0] p-2.5">
                      <Expand className="w-4 h-4" strokeWidth={1.25} />
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 font-serif text-sm sm:text-base text-[#181818] group-hover:text-[#8A6D3B] transition-colors leading-snug">
                  {plate.title}
                </p>
                <p className="text-[10px] tracking-[0.16em] uppercase text-[#181818]/55 mt-0.5">
                  {plate.subtitle}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
