import {
  buildGeneralWhatsAppLink,
  DISPLAY_PHONE,
  MaterialName,
  MATERIALS,
} from '../types/booking';

interface FooterProps {
  onSelectMaterial: (material: MaterialName) => void;
  onHireTruck: () => void;
}

export function Footer({ onSelectMaterial, onHireTruck }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const generalWhatsAppUrl = buildGeneralWhatsAppLink(
    'Hello Oresund Logistics, I would like to inquire about building sands or 21-tonne tipper truck hire in Bulawayo.'
  );

  return (
    <>
      <footer
        id="contact"
        className="bg-slate-950 text-slate-300 pt-16 pb-10 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-slate-800">
            {/* Brand Summary */}
            <div>
              <a
                href="#home"
                className="font-display text-lg font-extrabold tracking-tight text-white"
              >
                Oresund Logistics
              </a>
              <p className="text-xs font-medium text-amber-400 mt-1">
                Bulawayo, Zimbabwe · 21-Tonne Heavy Haulage
              </p>
              <p className="text-sm text-slate-400 leading-relaxed mt-3.5 max-w-sm">
                Dependable bulk supply of River Sand, Pit Sand, Quarry, and
                Filler alongside dedicated 21-tonne tipper truck hire across
                Bulawayo and Matabeleland.
              </p>
            </div>

            {/* Services Quick Links */}
            <div>
              <h4 className="font-display text-white font-bold text-sm mb-4">
                Core Services
              </h4>
              <ul className="space-y-2.5 text-sm">
                {MATERIALS.map((mat) => (
                  <li key={mat.id}>
                    <button
                      type="button"
                      onClick={() => onSelectMaterial(mat.name)}
                      className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer text-left"
                    >
                      {mat.name} Supply (21T)
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={onHireTruck}
                    className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer text-left"
                  >
                    21-Tonne Tipper Truck Hire
                  </button>
                </li>
              </ul>
            </div>

            {/* Dispatch & Contact Details */}
            <div>
              <h4 className="font-display text-white font-bold text-sm mb-4">
                Dispatch &amp; Contact
              </h4>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Service Area</dt>
                  <dd className="text-slate-200 mt-0.5">
                    Bulawayo &amp; Matabeleland, Zimbabwe
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Telephone</dt>
                  <dd className="mt-0.5">
                    <a
                      href="tel:+263788021030"
                      className="font-mono text-white hover:text-amber-400 transition-colors tabular-nums"
                    >
                      {DISPLAY_PHONE}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">WhatsApp Dispatch</dt>
                  <dd className="mt-0.5">
                    <a
                      href={generalWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-emerald-400 hover:text-emerald-300 transition-colors tabular-nums"
                    >
                      {DISPLAY_PHONE}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Operating Hours</dt>
                  <dd className="font-mono text-slate-300 mt-0.5 tabular-nums">
                    Mon-Sun 0700hrs to 2200hrs
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
            <p>
              &copy; {currentYear} Oresund Logistics · Bulawayo, Zimbabwe. All
              rights reserved.
            </p>
            <p className="font-mono">21-Tonne Tipper &amp; Aggregates Supply</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Oresund Logistics on WhatsApp ${DISPLAY_PHONE}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm px-4 py-3 rounded-lg shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="w-5 h-5 shrink-0"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43ZM12.08 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
        <span className="whitespace-nowrap">WhatsApp Us</span>
      </a>
    </>
  );
}
