import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { WIP_SECTION, type ArtworkItem } from '../data/portfolio';
import { EditorialStar } from './EditorialStar';

interface WipSectionProps {
  onOpenLightbox: (items: ArtworkItem[], index: number) => void;
}

const MARQUEE_TEXT =
  'WORK IN PROGRESS · TFG · WORK IN PROGRESS · EN DESARROLLO · ';

export function WipSection({ onOpenLightbox }: WipSectionProps) {
  const allWipItems: ArtworkItem[] = [
    ...WIP_SECTION.conceptRefs,
    ...WIP_SECTION.researchPlates,
    WIP_SECTION.moodboard,
    ...WIP_SECTION.experimentation,
    WIP_SECTION.prototype,
  ];

  const openItem = (item: ArtworkItem) => {
    const idx = allWipItems.findIndex((w) => w.id === item.id);
    onOpenLightbox(allWipItems, idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="in-progress"
      className="relative bg-[#161212] text-[#F5F5F0] pt-24 sm:pt-32 pb-20 overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header with subtle animated WORK IN PROGRESS tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F2A2E8]/40 bg-[#F2A2E8]/10 px-4 py-1.5 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F2A2E8] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F2A2E8]" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#F2A2E8]">
              WORK IN PROGRESS · 05
            </span>
          </div>

          <div className="flex justify-center mb-4">
            <EditorialStar className="w-8 h-8" color="#F2A2E8" />
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl tracking-[0.06em] uppercase font-normal text-[#F2A2E8] leading-[1.02]">
            {WIP_SECTION.title}
          </h2>
          <p className="mt-2 text-xs tracking-[0.32em] uppercase text-[#F5F5F0]/75">
            {WIP_SECTION.subtitle}
          </p>
          <p className="font-script text-5xl text-[#F5F5F0] -mt-1">
            {WIP_SECTION.scriptTag}
          </p>
        </motion.div>

        {/* Stage 1: Concepto (Page 15) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-20 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#F5F5F0]/45">
              01 · Planteamiento
            </span>
            <h3 className="font-script text-5xl sm:text-7xl text-[#F2A2E8] leading-none">
              {WIP_SECTION.conceptTitle}
            </h3>
            <p className="font-sans text-sm sm:text-base leading-[1.85] text-[#F5F5F0]/85">
              {WIP_SECTION.conceptDescription}
            </p>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
            {WIP_SECTION.conceptRefs.map((ref, idx) => (
              <motion.button
                key={ref.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                onClick={() => openItem(ref)}
                className="group relative overflow-hidden border border-white/10 bg-[#1F1A1A] focus:outline-none"
              >
                <img
                  src={ref.image}
                  alt={ref.title}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-[1.05] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#161212]/0 group-hover:bg-[#161212]/35 transition-colors flex items-center justify-center">
                  <Expand
                    className="w-4 h-4 text-[#F2A2E8] opacity-0 group-hover:opacity-100 transition-opacity"
                    strokeWidth={1.25}
                  />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Stage 2: Visual Research (Pages 16 & 17) */}
        <div className="py-20 border-b border-white/10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#F5F5F0]/45 block mb-2">
                02 · Referentes 90s / 2000s & Prerrafaelismo
              </span>
              <h3 className="font-script text-5xl sm:text-7xl text-[#F2A2E8] leading-none">
                {WIP_SECTION.researchTitle}
              </h3>
            </div>
            <div className="lg:col-span-6">
              <p className="font-sans text-sm sm:text-base leading-[1.85] text-[#F5F5F0]/82">
                {WIP_SECTION.researchDescription}
              </p>
            </div>
          </div>

          {/* Cher Sanctuary & 90s magazines */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {WIP_SECTION.researchPlates.map((plate, idx) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => openItem(plate)}
                className={`group relative overflow-hidden border border-white/10 bg-[#1F1A1A] text-left focus:outline-none ${
                  idx === 2 ? 'md:col-span-6' : 'md:col-span-3'
                }`}
              >
                <img
                  src={plate.image}
                  alt={plate.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-600"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#161212]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
                  <span className="text-xs font-serif text-[#F5F5F0]">
                    {plate.title}
                  </span>
                  <Expand
                    className="w-3.5 h-3.5 text-[#F2A2E8]"
                    strokeWidth={1.25}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Full Moodboard Collage (Page 17) */}
          <button
            type="button"
            onClick={() => openItem(WIP_SECTION.moodboard)}
            className="group relative w-full overflow-hidden border border-white/12 bg-[#1A1515] text-left block focus:outline-none"
          >
            <img
              src={WIP_SECTION.moodboard.image}
              alt={WIP_SECTION.moodboard.title}
              loading="lazy"
              className="w-full aspect-[16/9] object-cover group-hover:scale-[1.015] transition-transform duration-700"
            />
            <div className="p-4 sm:p-5 border-t border-white/10 flex items-center justify-between gap-4 bg-[#1A1515]">
              <div>
                <p className="font-serif text-lg text-[#F5F5F0] group-hover:text-[#F2A2E8] transition-colors">
                  {WIP_SECTION.moodboard.title}
                </p>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#F5F5F0]/55">
                  {WIP_SECTION.moodboard.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#F2A2E8]">
                <Expand className="w-4 h-4" strokeWidth={1.25} />
                Explorar collage
              </span>
            </div>
          </button>
        </div>

        {/* Stage 3: Experimentación y dirección de arte (Page 18) */}
        <div className="py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#F5F5F0]/45 block mb-2">
                03 · Bocetos, texturas & tipografía
              </span>
              <h3 className="font-script text-5xl sm:text-6xl text-[#F2A2E8] leading-tight">
                {WIP_SECTION.experimentationTitle}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Fatum Fortes Adiuvat */}
            <button
              type="button"
              onClick={() => openItem(WIP_SECTION.experimentation[0])}
              className="md:col-span-4 group text-left focus:outline-none"
            >
              <div className="overflow-hidden border border-white/10 bg-[#1F1A1A]">
                <img
                  src={WIP_SECTION.experimentation[0].image}
                  alt={WIP_SECTION.experimentation[0].title}
                  loading="lazy"
                  className="w-full aspect-[600/840] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <p className="mt-3 font-serif text-lg text-[#F5F5F0] group-hover:text-[#F2A2E8] transition-colors">
                {WIP_SECTION.experimentation[0].title}
              </p>
            </button>

            {/* Helmet + filigree */}
            <button
              type="button"
              onClick={() => openItem(WIP_SECTION.experimentation[1])}
              className="md:col-span-4 md:mt-12 group text-left focus:outline-none"
            >
              <div className="overflow-hidden border border-white/10 bg-[#1F1A1A]">
                <img
                  src={WIP_SECTION.experimentation[1].image}
                  alt={WIP_SECTION.experimentation[1].title}
                  loading="lazy"
                  className="w-full aspect-[840/600] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <p className="mt-3 font-serif text-lg text-[#F5F5F0] group-hover:text-[#F2A2E8] transition-colors">
                {WIP_SECTION.experimentation[1].title}
              </p>
            </button>

            {/* Fashion figurin & exact PDF caption */}
            <div className="md:col-span-4 space-y-4">
              <button
                type="button"
                onClick={() => openItem(WIP_SECTION.experimentation[2])}
                className="w-full group text-left focus:outline-none"
              >
                <div className="overflow-hidden border border-white/10 bg-white">
                  <img
                    src={WIP_SECTION.experimentation[2].image}
                    alt={WIP_SECTION.experimentation[2].title}
                    loading="lazy"
                    className="w-full aspect-[744/1053] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <p className="mt-3 font-serif text-lg text-[#F5F5F0] group-hover:text-[#F2A2E8] transition-colors">
                  {WIP_SECTION.experimentation[2].title}
                </p>
              </button>
              <p className="font-sans text-xs sm:text-sm leading-relaxed text-[#F5F5F0]/75 border-l border-[#F2A2E8]/40 pl-3">
                {WIP_SECTION.figurinCaption}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stage 4: Prototipo gráfico framed by WORK IN PROGRESS marquee (Page 19) */}
      <div className="mt-6">
        <div className="border-y border-[#F2A2E8]/35 py-2.5 overflow-hidden bg-[#1A1515]">
          <div className="animate-marquee text-[11px] tracking-[0.28em] uppercase text-[#F2A2E8] font-mono whitespace-nowrap">
            <span>{MARQUEE_TEXT.repeat(4)}</span>
            <span aria-hidden="true">{MARQUEE_TEXT.repeat(4)}</span>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 sm:px-10 py-14">
          <button
            type="button"
            onClick={() => openItem(WIP_SECTION.prototype)}
            className="group relative w-full text-left overflow-hidden border border-white/15 bg-[#1A1515] shadow-[0_24px_70px_rgba(0,0,0,0.45)] focus:outline-none"
          >
            <img
              src={WIP_SECTION.prototype.image}
              alt={WIP_SECTION.prototype.title}
              loading="lazy"
              className="w-full aspect-[992/1404] object-cover group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="p-5 border-t border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="font-serif text-xl text-[#F5F5F0] group-hover:text-[#F2A2E8] transition-colors">
                  {WIP_SECTION.prototype.title}
                </p>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#F5F5F0]/55 mt-0.5">
                  {WIP_SECTION.prototype.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#F2A2E8]">
                <Expand className="w-4 h-4" strokeWidth={1.25} />
                Ampliar
              </span>
            </div>
          </button>
        </div>

        <div className="border-y border-[#F2A2E8]/35 py-2.5 overflow-hidden bg-[#1A1515]">
          <div className="animate-marquee text-[11px] tracking-[0.28em] uppercase text-[#F2A2E8] font-mono whitespace-nowrap">
            <span>{MARQUEE_TEXT.repeat(4)}</span>
            <span aria-hidden="true">{MARQUEE_TEXT.repeat(4)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
