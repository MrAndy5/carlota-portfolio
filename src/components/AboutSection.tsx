import { motion } from 'framer-motion';
import { ARTIST_INFO, SKILLS } from '../data/portfolio';
import { EditorialStar } from './EditorialStar';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#F4F1EA] text-[#181818] py-24 sm:py-32 px-6 sm:px-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-14 sm:mb-18 border-b border-[#181818]/15 pb-5"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-[#181818]/60">
            01
          </span>
          <div className="h-px w-8 bg-[#181818]/25" />
          <h2 className="font-serif text-3xl sm:text-5xl tracking-[0.06em] uppercase font-normal">
            About{' '}
            <span className="font-script text-5xl sm:text-6xl text-[#B952AD] lowercase -ml-1">
              Me
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Polaroid-framed portrait inspired by Page 3 */}
          <motion.div
            initial={{ opacity: 0, x: -24, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: -1.5 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative max-w-sm w-full bg-[#FAF8F3] p-4 pb-12 shadow-[0_24px_60px_rgba(22,18,18,0.16)] border border-[#181818]/10">
              {/* Minimalist metallic pin motif */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-8 w-8 h-8 rounded-full border border-[#181818]/25 bg-gradient-to-br from-white to-stone-300 shadow-sm flex items-center justify-center"
              >
                <span className="w-2 h-2 rounded-full bg-[#F2A2E8]" />
              </div>

              <div className="overflow-hidden aspect-[9/14] bg-[#161212]">
                <img
                  src={ARTIST_INFO.portrait}
                  alt="Carlota Sánchez de Ágreda en un claustro gótico"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              <div className="mt-4 flex items-center justify-between px-1 text-[11px] tracking-[0.2em] uppercase text-[#181818]/65">
                <span>{ARTIST_INFO.name}</span>
                <span className="font-mono">{ARTIST_INFO.years}</span>
              </div>
            </div>
          </motion.div>

          {/* Bio + Skills editorial index */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 space-y-10"
          >
            <div className="relative">
              <EditorialStar
                className="w-9 h-9 mb-5 opacity-90"
                color="#E598D8"
              />
              <div className="space-y-5 font-serif text-xl sm:text-2xl leading-[1.6] text-[#181818]/90">
                {ARTIST_INFO.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Minimalist Editorial Index for Skills */}
            <div className="pt-6 border-t border-[#181818]/15">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs tracking-[0.26em] uppercase font-semibold text-[#181818]/75">
                  Skills & Herramientas
                </h3>
                <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#181818]/45">
                  Adobe Suite
                </span>
              </div>

              <div className="divide-y divide-[#181818]/12 border-y border-[#181818]/12">
                {SKILLS.map((skill) => (
                  <div
                    key={skill.code}
                    className="py-4 flex items-center justify-between gap-4 group"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`w-10 h-10 rounded-lg border flex items-center justify-center font-sans font-bold text-sm tracking-tight ${skill.accentBg} ${skill.accentText}`}
                      >
                        {skill.code}
                      </span>
                      <div>
                        <p className="font-sans text-sm sm:text-base font-medium tracking-wide text-[#181818]">
                          {skill.name}
                        </p>
                      </div>
                    </div>

                    <span className="font-serif italic text-base sm:text-lg text-[#181818]/70 group-hover:text-[#B952AD] transition-colors">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
