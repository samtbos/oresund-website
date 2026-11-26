import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { MaterialName, MATERIALS } from '../types/booking';

interface MaterialsSectionProps {
  onSelectMaterial: (material: MaterialName) => void;
}

export function MaterialsSection({ onSelectMaterial }: MaterialsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="materials" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 mb-2">
              Construction Aggregates · Bulawayo Delivery
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950"
              style={{ textWrap: 'balance' }}
            >
              Building Sands Supplied in Full 21-Tonne Loads
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md leading-relaxed">
            Tipped directly on residential stands, commercial developments, and
            civil engineering sites across Bulawayo and surrounding districts.
          </p>
        </div>

        {/* 4-Column Material Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MATERIALS.map((item) => {
            const hasFailed = Boolean(failedImages[item.id]);

            return (
              <article
                key={item.id}
                className="group bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-colors hover:border-slate-300"
              >
                {/* 4:3 Material Photograph with Resilient Fallback */}
                <div className="aspect-[4/3] bg-slate-900 relative overflow-hidden">
                  {!hasFailed ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(item.id)}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-slate-300 p-6 text-center">
                      <Layers className="w-8 h-8 text-amber-400 mb-2" aria-hidden="true" />
                      <span className="font-display font-bold text-base text-white">
                        {item.name}
                      </span>
                      <span className="text-xs text-slate-400 mt-1">
                        21-Tonne Tipper Load
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
                    <span className="font-mono text-amber-700 font-semibold">21T Load</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.useCategory}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-950 tracking-tight">
                    <span className="font-mono text-sm font-medium text-slate-400 mr-1.5">
                      {item.index}
                    </span>
                    {item.name}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mt-2.5 flex-1">
                    {item.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-slate-200 space-y-1.5 text-xs text-slate-600 mb-5">
                    {item.specs.map((spec) => (
                      <li key={spec} className="leading-snug">
                        — {spec}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectMaterial(item.name)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                  >
                    Order {item.name}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
