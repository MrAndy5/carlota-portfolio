import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ArtworkItem } from '../data/portfolio';

interface LightboxProps {
  items: ArtworkItem[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({
  items,
  currentIndex,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const activeItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((currentIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((currentIndex - 1 + items.length) % items.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && currentIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#110E0E]/95 backdrop-blur-md flex flex-col"
        >
          {/* Top toolbar */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/10">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase">
              <span className="font-mono text-[#F2A2E8]">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <span className="text-white/25">|</span>
              <span className="text-[#F5F5F0]/75 hidden sm:inline">
                {activeItem.section}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Reducir zoom' : 'Ampliar imagen'}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-[#F2A2E8]/60 px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase text-[#F5F5F0]/85 hover:text-[#F2A2E8] transition-colors"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="w-3.5 h-3.5" strokeWidth={1.25} />
                    <span className="hidden sm:inline">100%</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.25} />
                    <span className="hidden sm:inline">Zoom</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar visor"
                className="p-2 rounded-full border border-white/15 hover:border-[#F2A2E8]/60 text-[#F5F5F0]/85 hover:text-[#F2A2E8] transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>
          </div>

          {/* Main viewport + editorial caption panel */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12">
            {/* Image stage */}
            <div
              className="lg:col-span-9 relative flex items-center justify-center p-4 sm:p-8 overflow-auto"
              onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
              }}
            >
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex(
                      (currentIndex - 1 + items.length) % items.length
                    )
                  }
                  aria-label="Obra anterior"
                  className="absolute left-3 sm:left-6 z-10 p-2.5 rounded-full bg-[#161212]/80 border border-white/15 hover:border-[#F2A2E8]/70 text-[#F5F5F0] hover:text-[#F2A2E8] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.25} />
                </button>
              )}

              <motion.img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: zoomed ? 1.55 : 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[72vh] lg:max-h-[82vh] w-auto object-contain select-none shadow-2xl ${
                  zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              />

              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex((currentIndex + 1) % items.length)
                  }
                  aria-label="Obra siguiente"
                  className="absolute right-3 sm:right-6 z-10 p-2.5 rounded-full bg-[#161212]/80 border border-white/15 hover:border-[#F2A2E8]/70 text-[#F5F5F0] hover:text-[#F2A2E8] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={1.25} />
                </button>
              )}
            </div>

            {/* Technical sheet & conceptual text */}
            <aside className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#161212]/90 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
              <div className="space-y-4">
                <span className="inline-block text-[10px] tracking-[0.24em] uppercase px-2.5 py-1 border border-[#F2A2E8]/35 text-[#F2A2E8]">
                  {activeItem.section}
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F5F0] leading-tight">
                  {activeItem.title}
                </h3>

                <p className="text-xs tracking-[0.18em] uppercase text-[#F5F5F0]/55">
                  {activeItem.subtitle}
                </p>

                <div className="h-px w-12 bg-[#F2A2E8]/40 my-3" />

                <p className="font-sans text-sm leading-[1.8] text-[#F5F5F0]/80">
                  {activeItem.caption}
                </p>
              </div>

              <div className="text-[10px] tracking-[0.2em] uppercase text-[#F5F5F0]/40 pt-4 border-t border-white/10">
                Haz clic en la obra para alternar zoom · Usa ← → para navegar
              </div>
            </aside>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
