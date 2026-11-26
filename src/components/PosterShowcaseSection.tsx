import { useEffect, useState } from 'react';
import { ArrowRight, Maximize2, MessageCircle, X } from 'lucide-react';
import {
  buildGeneralWhatsAppLink,
  DISPLAY_PHONE,
  POSTER_IMAGE_URL,
} from '../types/booking';

export function PosterShowcaseSection() {
  const [imgFailed, setImgFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const weekendWhatsappHref = buildGeneralWhatsAppLink(
    'Hello Oresund Logistics, I saw your materials poster and would like to inquire about delivery in Bulawayo.'
  );

  return (
    <>
      <section
        id="catalogue"
        className="relative bg-slate-950 text-white overflow-hidden border-b border-slate-800"
      >
        {/* Subtle atmospheric poster backdrop on the left side of the section */}
        {!imgFailed && (
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <img
              src={POSTER_IMAGE_URL}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-20 scale-105 blur-[2px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/88 to-slate-950/60" />
          </div>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Copy & Extended Material Shortcuts */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-amber-400 mb-3">
                <span>Full Supply Catalogue</span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="text-slate-200">Weekend Delivery Available</span>
              </div>

              <h2
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Quality Building &amp; Landscaping Materials Delivered to Site
              </h2>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed mt-4 max-w-xl tracking-[0.01em]">
                Alongside our core 21-tonne River Sand, Pit Sand, Quarry Stone,
                and Filler deliveries, Oresund Logistics supplies Quarry Dust,
                Top Soil, Manure, White Decorative Stones, and Natural Stone
                Tiles across Bulawayo and surrounding areas — seven days a week.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  Request Material Delivery
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={weekendWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle
                    className="w-4 h-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  WhatsApp {DISPLAY_PHONE}
                </a>
              </div>
            </div>

            {/* Right Column: Crystal-Clear Full-Clarity Poster Panel */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[460px] rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl">
                {!imgFailed ? (
                  <>
                    <img
                      src={POSTER_IMAGE_URL}
                      alt="Oresund Logistics Services poster featuring Scania tipper trucks, weekend delivery availability, Riversand, Pit Sand, Quarry Dust, Quarry Stones, Top Soil, Manure, White Decorative Stones, Natural Stone Tiles, and WhatsApp +263 788 021 030"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-auto block"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Expand Oresund Logistics poster full screen"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/85 hover:bg-slate-950 text-white text-xs font-semibold border border-slate-700 backdrop-blur-xs transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      View Full Poster
                    </button>
                  </>
                ) : (
                  <div className="aspect-[3/4] flex flex-col items-center justify-center p-8 text-center bg-slate-900 text-slate-300">
                    <p className="font-display font-bold text-xl text-white">
                      Oresund Logistics Services
                    </p>
                    <p className="text-sm text-amber-400 mt-1">
                      Weekend Delivery Available · Bulawayo
                    </p>
                    <p className="text-xs text-slate-400 mt-3">
                      Riversand · Pit Sand · Quarry Dust · Quarry Stones · Top
                      Soil · Manure · Decorative Stones · Natural Stone Tiles
                    </p>
                    <p className="font-mono text-sm text-emerald-400 mt-4">
                      {DISPLAY_PHONE}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Poster Lightbox */}
      {lightboxOpen && !imgFailed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Oresund Logistics full poster view"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full max-h-[92vh] flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full poster view"
              className="absolute -top-2 -right-2 z-10 w-10 h-10 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <img
              src={POSTER_IMAGE_URL}
              alt="Oresund Logistics Services full-size promotional poster"
              referrerPolicy="no-referrer"
              className="max-h-[90vh] w-auto rounded-xl border border-slate-700 shadow-2xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
