import { useState } from 'react';
import { Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { ARTIST_INFO } from '../data/portfolio';
import { LaceBorder } from './EditorialStar';

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FooterConnect() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST_INFO.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#161212] text-[#F5F5F0] pt-24 pb-8 overflow-hidden border-t border-white/10"
    >
      {/* Subtle botanical background echoing Page 20 */}
      <div className="absolute inset-0">
        <img
          src={ARTIST_INFO.heroBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161212] via-[#161212]/88 to-[#161212]/95" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className="bg-[#161212]/80 backdrop-blur-md border border-white/10 p-8 sm:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs tracking-[0.26em] uppercase text-[#F5F5F0]/55">
                {ARTIST_INFO.years}
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl tracking-[0.08em] uppercase font-normal text-[#F2A2E8]">
                CONNECT
              </h2>
              <p className="font-serif italic text-2xl text-[#F5F5F0]/90">
                {ARTIST_INFO.name}
              </p>
              <p className="text-xs tracking-[0.24em] uppercase text-[#F5F5F0]/60">
                [{ARTIST_INFO.role}]
              </p>

              <div className="pt-4">
                <a
                  href={ARTIST_INFO.pdfPath}
                  download={ARTIST_INFO.pdfDownloadName}
                  className="inline-flex items-center gap-2.5 border border-[#F2A2E8]/45 bg-[#F2A2E8]/10 hover:bg-[#F2A2E8] text-[#F5F5F0] hover:text-[#161212] px-5 py-2.5 text-xs tracking-[0.2em] uppercase transition-all duration-300"
                >
                  <Download className="w-4 h-4" strokeWidth={1.25} />
                  Descargar PORTFOLIO.pdf
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
              {/* Email + copy button */}
              <div className="py-5 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`mailto:${ARTIST_INFO.contact.email}`}
                  className="group flex items-center gap-3.5 text-[#F5F5F0] hover:text-[#F2A2E8] transition-colors"
                >
                  <Mail
                    className="w-4 h-4 text-[#F2A2E8]"
                    strokeWidth={1.25}
                  />
                  <div>
                    <span className="block text-[10px] tracking-[0.22em] uppercase text-[#F5F5F0]/50">
                      Email
                    </span>
                    <span className="font-sans text-base sm:text-lg">
                      {ARTIST_INFO.contact.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-[#F2A2E8]/60 px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase text-[#F5F5F0]/80 hover:text-[#F2A2E8] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F2A2E8]" strokeWidth={1.25} />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.25} />
                      Copiar
                    </>
                  )}
                </button>
              </div>

              {/* Phone / WhatsApp */}
              <div className="py-5 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={ARTIST_INFO.contact.phoneHref}
                  className="group flex items-center gap-3.5 text-[#F5F5F0] hover:text-[#F2A2E8] transition-colors"
                >
                  <Phone
                    className="w-4 h-4 text-[#F2A2E8]"
                    strokeWidth={1.25}
                  />
                  <div>
                    <span className="block text-[10px] tracking-[0.22em] uppercase text-[#F5F5F0]/50">
                      Teléfono
                    </span>
                    <span className="font-sans text-base sm:text-lg">
                      {ARTIST_INFO.contact.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={ARTIST_INFO.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-white/15 hover:border-[#F2A2E8]/60 px-3.5 py-1.5 text-[11px] tracking-[0.16em] uppercase text-[#F5F5F0]/80 hover:text-[#F2A2E8] transition-colors"
                >
                  WhatsApp
                </a>
              </div>

              {/* Instagram */}
              <div className="py-5 flex items-center justify-between gap-4">
                <a
                  href={ARTIST_INFO.contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 text-[#F5F5F0] hover:text-[#F2A2E8] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#F2A2E8]" />
                  <div>
                    <span className="block text-[10px] tracking-[0.22em] uppercase text-[#F5F5F0]/50">
                      Instagram
                    </span>
                    <span className="font-sans text-base sm:text-lg">
                      {ARTIST_INFO.contact.instagramHandle}
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase text-[#F5F5F0]/45">
          <span>
            © {ARTIST_INFO.years} {ARTIST_INFO.name}
          </span>
          <span>Portfolio Editorial · Visual Artist</span>
        </div>
      </div>

      <LaceBorder className="mt-8" />
    </footer>
  );
}
