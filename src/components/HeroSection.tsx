import { useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  buildGeneralWhatsAppLink,
  DISPLAY_PHONE,
  HERO_IMAGE_URL,
} from '../types/booking';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const quoteWhatsappHref = buildGeneralWhatsAppLink(
    'Hello Oresund Logistics, I would like to get a quote for your building sands or 21-tonne tipper truck hire in Bulawayo.'
  );

  return (
    <section
      id="home"
      className="relative bg-slate-950 text-white overflow-hidden"
    >
      {/* Full-bleed background photograph with resilient fallback */}
      <div className="absolute inset-0">
        {!heroImgFailed ? (
          <img
            src={HERO_IMAGE_URL}
            alt="Oresund Logistics 21-tonne hydraulic rear tipper truck at aggregates depot in Bulawayo"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900" />
        )}
        {/* Measured contrast scrim ensuring >= 4.5:1 legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/82 to-slate-950/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/35"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-24 lg:pb-16">
        <div className="max-w-3xl">
          {/* Unboxed regional metadata line with typographic separators */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-amber-400 font-medium tracking-wide mb-5">
            <span>Bulawayo &amp; Matabeleland</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <a
              href="tel:+263788021030"
              className="text-slate-200 hover:text-amber-400 transition-colors inline-flex items-center gap-1.5 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              {DISPLAY_PHONE}
            </a>
          </div>

          <h1
            className="font-display font-extrabold tracking-tight text-white leading-[1.08] mb-6 max-w-2xl"
            style={{
              fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
              textWrap: 'balance',
            }}
          >
            Heavy-Duty 21-Tonne Tipper Logistics &amp; Building Sands
          </h1>

          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl mb-9 tracking-[0.01em]">
            Oresund Logistics delivers full 21-tonne tipper loads of River Sand,
            Pit Sand, Quarry, and Filler directly to residential stands and civil
            works across Bulawayo, alongside dedicated tipper truck hire.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 max-w-3xl">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              Book Sand or Tipper Truck
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={quoteWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-600/80 text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              WhatsApp {DISPLAY_PHONE}
            </a>

            <a
              href="https://www.facebook.com/share/1CPSgV3Dge/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Oresund Logistics on Facebook"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-600/80 text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="w-4 h-4 text-blue-400 shrink-0"
              >
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
              </svg>
              Facebook
            </a>
          </div>
        </div>

        {/* Full-width 4-column specification row below hero copy */}
        <div className="mt-14 lg:mt-20 pt-8 border-t border-slate-700/70 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-amber-400 tabular-nums">
              21 Tonnes
            </p>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Standard payload per tipper load
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              4 Aggregates
            </p>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              River, Pit, Quarry stone &amp; Filler
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
              Mon–Sun
            </p>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              0700hrs to 2200hrs
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white">
              Flexible Hire
            </p>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Per-load, daily, weekly or contract
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
