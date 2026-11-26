import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  BookingRecord,
  buildWhatsAppLink,
  DISPLAY_PHONE,
  formatDispatchSlipText,
  TONNES_PER_LOAD,
} from '../types/booking';

interface ConfirmationModalProps {
  booking: BookingRecord | null;
  onClose: () => void;
}

export function ConfirmationModal({
  booking,
  onClose,
}: ConfirmationModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!booking) return;
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [booking, onClose]);

  if (!booking) return null;

  const waUrl = buildWhatsAppLink(booking);

  const handleCopySlip = async () => {
    try {
      await navigator.clipboard.writeText(formatDispatchSlipText(booking));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation dialog"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" aria-hidden="true" />
          <div>
            <h3
              id="confirm-modal-title"
              className="font-display text-xl font-extrabold text-slate-950"
            >
              Booking Slip Ready
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Reference:{' '}
              <span className="font-mono font-semibold text-slate-950">
                {booking.ref}
              </span>
            </p>
          </div>
        </div>

        <dl className="mt-5 bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm space-y-2 text-slate-700">
          {booking.serviceType === 'sands' ? (
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500 shrink-0">Material</dt>
              <dd className="font-semibold text-slate-950 text-right tabular-nums">
                {booking.material} ({booking.loads} × 21T ={' '}
                {booking.loads * TONNES_PER_LOAD} Tonnes)
              </dd>
            </div>
          ) : (
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500 shrink-0">Truck Hire</dt>
              <dd className="font-semibold text-slate-950 text-right tabular-nums">
                {booking.truckCount} × 21T Tipper ({booking.hireDuration} ·{' '}
                {booking.jobType})
              </dd>
            </div>
          )}
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500 shrink-0">Location</dt>
            <dd className="font-medium text-slate-900 text-right">
              {booking.area} — {booking.address}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500 shrink-0">Schedule</dt>
            <dd className="font-mono text-slate-900 text-right tabular-nums">
              {booking.date} · {booking.time}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500 shrink-0">Client</dt>
            <dd className="font-medium text-slate-900 text-right">
              {booking.clientName} ({booking.clientPhone})
            </dd>
          </div>
          {booking.notes && (
            <div className="pt-2 border-t border-slate-200">
              <dt className="text-slate-500 text-xs mb-0.5">Site Notes</dt>
              <dd className="text-slate-800 text-xs leading-relaxed">
                {booking.notes}
              </dd>
            </div>
          )}
        </dl>

        <p className="text-xs text-slate-600 mt-4 leading-relaxed">
          Send this dispatch slip directly to our Bulawayo WhatsApp desk (
          <span className="font-mono font-medium text-slate-900">
            {DISPLAY_PHONE}
          </span>
          ) for immediate truck allocation and quotation confirmation.
        </p>

        <div className="mt-5 space-y-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm text-center transition-colors inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Send Booking via WhatsApp Now
          </a>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopySlip}
              className="py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  Copied Slip
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy Slip
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-3 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MyBookingsModalProps {
  isOpen: boolean;
  bookings: BookingRecord[];
  onClose: () => void;
  onDeleteBooking: (ref: string) => void;
  onClearAll: () => void;
}

export function MyBookingsModal({
  isOpen,
  bookings,
  onClose,
  onDeleteBooking,
  onClearAll,
}: MyBookingsModalProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmClear(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (b: BookingRecord) => {
    try {
      await navigator.clipboard.writeText(formatDispatchSlipText(b));
      setCopiedRef(b.ref);
      window.setTimeout(() => setCopiedRef(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-bookings-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div>
            <h3
              id="my-bookings-title"
              className="font-display text-lg font-extrabold text-slate-950"
            >
              Saved Bookings
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {bookings.length}{' '}
              {bookings.length === 1 ? 'dispatch record' : 'dispatch records'}{' '}
              stored in this browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved bookings"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {bookings.length === 0 ? (
            <div className="text-center py-12 px-4">
              <Truck
                className="w-10 h-10 text-slate-300 mx-auto mb-3"
                aria-hidden="true"
              />
              <p className="font-display font-bold text-slate-900">
                No bookings saved yet
              </p>
              <p className="text-sm text-slate-600 mt-1 max-w-sm mx-auto">
                Once you submit a building sand order or 21-tonne tipper hire
                request, your booking reference and dispatch slip appear here.
              </p>
            </div>
          ) : (
            bookings.map((b) => {
              const title =
                b.serviceType === 'sands'
                  ? `${b.material} · ${b.loads} × 21T (${b.loads * TONNES_PER_LOAD} Tonnes)`
                  : `21T Tipper Hire · ${b.truckCount} Truck${b.truckCount > 1 ? 's' : ''} (${b.hireDuration})`;

              return (
                <article
                  key={b.ref}
                  className="border border-slate-200 rounded-lg p-4 bg-slate-50"
                >
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-amber-700">
                          {b.ref}
                        </span>
                        <span aria-hidden="true" className="text-slate-400">
                          ·
                        </span>
                        <span className="font-medium text-slate-600">
                          Pending Dispatch Confirmation
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-slate-950 text-base mt-1 tabular-nums">
                        {title}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteBooking(b.ref)}
                      aria-label={`Remove booking ${b.ref}`}
                      className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-2.5 space-y-1 text-xs text-slate-600">
                    <p>
                      <span className="text-slate-500">Site:</span> {b.area} —{' '}
                      {b.address}
                    </p>
                    <p className="font-mono tabular-nums">
                      <span className="font-sans text-slate-500">Schedule:</span>{' '}
                      {b.date} · {b.time}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-slate-200 flex flex-wrap justify-between items-center gap-3">
                    <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                      Saved {b.createdAt}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopy(b)}
                        className="text-xs font-semibold text-slate-700 hover:text-slate-950 inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedRef === b.ref ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            Copy Slip
                          </>
                        )}
                      </button>

                      <a
                        href={buildWhatsAppLink(b)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        Resend to WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap justify-between items-center gap-3">
          <div>
            {bookings.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="text-xs font-semibold text-red-700 hover:underline cursor-pointer"
              >
                Clear History
              </button>
            )}
            {bookings.length > 0 && confirmClear && (
              <div className="flex items-center gap-2.5 text-xs">
                <span className="text-slate-700 font-medium">
                  Remove all saved bookings?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2.5 py-1 rounded border border-slate-300 bg-white text-slate-700 font-medium cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
