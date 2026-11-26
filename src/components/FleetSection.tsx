import { useState } from 'react';
import { ArrowRight, Calculator, Phone } from 'lucide-react';
import {
  CUBIC_METERS_PER_LOAD,
  DISPLAY_PHONE,
  TONNES_PER_LOAD,
} from '../types/booking';

interface FleetSectionProps {
  onHireTruck: () => void;
  onApplyLoadsToBooking: (loads: number) => void;
}

const CAPABILITIES = [
  {
    title: 'Full 21-Tonne Payload',
    body: 'Move higher tonnage per run to reduce site trips and lower per-cubic-meter haulage costs.',
  },
  {
    title: 'Experienced Bulawayo Drivers',
    body: 'Safety-compliant tipper operators familiar with residential stands, industrial yards, and Matabeleland gravel roads.',
  },
  {
    title: 'Flexible Hire Terms',
    body: 'Available on per-load trips, daily hire, weekly schedules, or long-term civil construction contracts.',
  },
  {
    title: 'Multi-Sector Operations',
    body: 'Built for bulk sand delivery, earthmoving, excavation haulage, rubble clearing, and quarry support.',
  },
];

const FLEET_SPECS = [
  { label: 'Standard Payload', value: '21 Tonnes (Approx. 14–15 m³)' },
  { label: 'Tipping Mechanism', value: 'Heavy-Duty Hydraulic Rear Tipper' },
  { label: 'Primary Operations', value: 'Bulk Haulage, Site Clearing, Mining' },
  { label: 'Operating Base', value: 'Bulawayo, Zimbabwe' },
];

export function FleetSection({
  onHireTruck,
  onApplyLoadsToBooking,
}: FleetSectionProps) {
  const [calcLoads, setCalcLoads] = useState<number>(3);

  const totalTonnes = calcLoads * TONNES_PER_LOAD;
  const totalCubic = calcLoads * CUBIC_METERS_PER_LOAD;

  return (
    <section id="fleet" className="py-20 lg:py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Fleet Overview & Capabilities */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-amber-400 mb-2">
                Dedicated Heavy Haulage Fleet
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                21-Tonne Tipper Truck Hire Across Bulawayo
              </h2>
              <p className="text-slate-300 mt-4 text-base leading-relaxed max-w-xl tracking-[0.01em]">
                Every vehicle in the Oresund Logistics fleet is a maintained
                21-tonne hydraulic rear tipper truck, dispatched with an
                experienced operator for reliable site turnaround.
              </p>

              {/* Hairline 2x2 capability grid (no nested card soup) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mt-10 pt-8 border-t border-slate-800">
                {CAPABILITIES.map((cap, idx) => (
                  <div key={cap.title}>
                    <h3 className="font-display font-bold text-white text-base">
                      <span className="font-mono text-xs text-amber-400 mr-2">
                        0{idx + 1}.
                      </span>
                      {cap.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                      {cap.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-800 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onHireTruck}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                Hire a 21T Tipper Truck
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="tel:+263788021030"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-sm transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-amber-400" aria-hidden="true" />
                Call Fleet Desk · {DISPLAY_PHONE}
              </a>
            </div>
          </div>

          {/* Right Column: Spec Sheet + Interactive Load Tonnage Calculator */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="pb-5 mb-6 border-b border-slate-800">
                <p className="text-xs font-medium text-amber-400">
                  Fleet Specification · Heavy Tipper
                </p>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  21-Tonne Rear Tipper
                </h3>
              </div>

              <dl className="divide-y divide-slate-800 text-sm">
                {FLEET_SPECS.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-slate-400 shrink-0">{row.label}</dt>
                    <dd className="font-medium text-white text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Interactive Quick Load Tonnage Calculator */}
            <div className="mt-8 pt-6 border-t border-slate-800">
              <div className="flex items-center justify-between gap-2 mb-3">
                <label
                  htmlFor="fleet-load-slider"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  Quick Load Tonnage Calculator
                </label>
                <span className="font-mono text-sm font-semibold text-white tabular-nums">
                  {calcLoads} {calcLoads === 1 ? 'Load' : 'Loads'}
                </span>
              </div>

              <input
                id="fleet-load-slider"
                type="range"
                min={1}
                max={20}
                value={calcLoads}
                onChange={(e) => setCalcLoads(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 tabular-nums">
                <span>1 Load (21T)</span>
                <span>10 Loads (210T)</span>
                <span>20 Loads (420T)</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-5 pt-5 border-t border-slate-800">
                <div>
                  <span className="block text-xs text-slate-400">
                    Total Tonnage
                  </span>
                  <span className="font-mono text-2xl font-semibold text-amber-400 tabular-nums mt-0.5 block">
                    {totalTonnes} Tonnes
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400">
                    Estimated Volume
                  </span>
                  <span className="font-mono text-2xl font-semibold text-white tabular-nums mt-0.5 block">
                    ~{totalCubic} m³
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onApplyLoadsToBooking(calcLoads)}
                className="mt-5 w-full py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Use {calcLoads} {calcLoads === 1 ? 'Load' : 'Loads'} ({totalTonnes}T) in Booking Form
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
