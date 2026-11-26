import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  buildGeneralWhatsAppLink,
  DISPLAY_PHONE,
  MaterialName,
} from '../types/booking';

interface PriceListSectionProps {
  onSelectMaterial: (material: MaterialName) => void;
  onSelectWhiteStones: () => void;
}

interface PriceGuideItem {
  id: string;
  index: string;
  name: string;
  priceRange: string;
  unitNote: string;
  highlightNote?: string;
  materialKey?: MaterialName;
}

const PRICE_GUIDE_ITEMS: PriceGuideItem[] = [
  {
    id: 'riversand',
    index: '01.',
    name: 'Riversand',
    priceRange: 'US$240 – US$260',
    unitNote: 'Per 21-tonne tipper load · Varies by Bulawayo suburb',
    materialKey: 'River Sand',
  },
  {
    id: 'pitsand',
    index: '02.',
    name: 'Pitsand',
    priceRange: 'US$220 – US$240',
    unitNote: 'Per 21-tonne tipper load · Varies by Bulawayo suburb',
    materialKey: 'Pit Sand',
  },
  {
    id: 'quarry',
    index: '03.',
    name: 'Quarry',
    priceRange: 'US$80 – US$150',
    unitNote: 'Price for quarry is only for transport (excludes stone cost)',
    highlightNote: 'Transport Only',
    materialKey: 'Quarry',
  },
  {
    id: 'filler',
    index: '04.',
    name: 'Filler',
    priceRange: 'US$130 – US$160',
    unitNote: 'Per 21-tonne tipper load · Varies by Bulawayo suburb',
    materialKey: 'Filler',
  },
  {
    id: 'whitestones',
    index: '05.',
    name: 'Whitestones',
    priceRange: 'US$2.50 / kg',
    unitNote: 'Decorative white stones · Priced per kilogram',
  },
];

export function PriceListSection({
  onSelectMaterial,
  onSelectWhiteStones,
}: PriceListSectionProps) {
  const quoteHref = buildGeneralWhatsAppLink(
    'Hello Oresund Logistics, I checked your price ranges and would like an exact quote for my Bulawayo delivery address.'
  );

  return (
    <section
      id="pricing"
      className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 mb-2">
              Guide Price Ranges · USD Estimates
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950"
              style={{ textWrap: 'balance' }}
            >
              Material &amp; Transport Price Ranges
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md leading-relaxed">
            Indicative price ranges for Bulawayo deliveries. Exact quotations
            are confirmed based on your stand location and load count.
          </p>
        </div>

        {/* Single-Elevation Structured Price Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {/* Desktop Column Labels */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3.5 bg-slate-100/80 border-b border-slate-200 text-xs font-semibold text-slate-500">
            <div className="col-span-3">Material</div>
            <div className="col-span-5">Pricing Basis &amp; Notes</div>
            <div className="col-span-2 text-right">Price Range</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <ul className="divide-y divide-slate-200">
            {PRICE_GUIDE_ITEMS.map((item) => {
              const handleAction = () => {
                if (item.materialKey) {
                  onSelectMaterial(item.materialKey);
                } else {
                  onSelectWhiteStones();
                }
              };

              return (
                <li
                  key={item.id}
                  className="px-5 py-5 sm:px-6 md:grid md:grid-cols-12 md:items-center gap-4 hover:bg-slate-50/80 transition-colors"
                >
                  {/* Material Name */}
                  <div className="md:col-span-3 flex items-baseline gap-2">
                    <span className="font-mono text-xs text-slate-400">
                      {item.index}
                    </span>
                    <span className="font-display font-bold text-lg text-slate-950">
                      {item.name}
                    </span>
                  </div>

                  {/* Notes & Basis */}
                  <div className="md:col-span-5 mt-1 md:mt-0">
                    <p
                      className={`text-sm leading-snug ${
                        item.highlightNote
                          ? 'text-amber-800 font-medium'
                          : 'text-slate-600'
                      }`}
                    >
                      {item.highlightNote && (
                        <span className="font-semibold text-amber-900">
                          {item.highlightNote} ·{' '}
                        </span>
                      )}
                      {item.unitNote}
                    </p>
                  </div>

                  {/* Price Range + Mobile Action Row */}
                  <div className="md:col-span-2 mt-3 md:mt-0 flex items-center justify-between md:block md:text-right">
                    <span className="font-mono text-lg sm:text-xl font-semibold text-slate-950 tabular-nums whitespace-nowrap">
                      {item.priceRange}
                    </span>

                    <button
                      type="button"
                      onClick={handleAction}
                      className="md:hidden inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {item.materialKey ? 'Book' : 'Inquire'}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Desktop Action */}
                  <div className="hidden md:flex md:col-span-2 justify-end">
                    <button
                      type="button"
                      onClick={handleAction}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-amber-500 hover:text-slate-950 border border-slate-200 hover:border-amber-500 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                    >
                      {item.materialKey ? 'Book Load' : 'Inquire'}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Quiet Footer Note & Direct Quote Link */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-slate-600">
          <p className="leading-relaxed">
            Note: Prices shown are indicative ranges and may vary by delivery
            distance across Bulawayo &amp; Matabeleland. Quarry pricing covers
            21-tonne tipper transport only.
          </p>
          <a
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-emerald-700 hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Confirm exact quote ({DISPLAY_PHONE})
          </a>
        </div>
      </div>
    </section>
  );
}
