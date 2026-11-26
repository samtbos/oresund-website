import { FormEvent, useState } from 'react';
import {
  ClipboardList,
  MessageCircle,
  Minus,
  Plus,
  Send,
  Truck,
  Layers,
} from 'lucide-react';
import {
  BookingFormState,
  BULAWAYO_AREAS,
  buildGeneralWhatsAppLink,
  CUBIC_METERS_PER_LOAD,
  DISPLAY_PHONE,
  getTodayIsoDate,
  HIRE_DURATIONS,
  JOB_TYPES,
  MaterialName,
  MATERIALS,
  ServiceType,
  TIME_WINDOWS,
  TONNES_PER_LOAD,
} from '../types/booking';

interface BookingSectionProps {
  form: BookingFormState;
  onUpdateForm: (patch: Partial<BookingFormState>) => void;
  onSubmitBooking: () => void;
  bookingCount: number;
  onOpenMyBookings: () => void;
}

interface ValidationErrors {
  address?: string;
  date?: string;
  clientName?: string;
  clientPhone?: string;
}

export function BookingSection({
  form,
  onUpdateForm,
  onSubmitBooking,
  bookingCount,
  onOpenMyBookings,
}: BookingSectionProps) {
  const [errors, setErrors] = useState<ValidationErrors>({});
  const todayIso = getTodayIsoDate();

  const totalTonnes = form.loads * TONNES_PER_LOAD;
  const estVolume = form.loads * CUBIC_METERS_PER_LOAD;

  const adjustLoads = (delta: number) => {
    const next = Math.min(50, Math.max(1, form.loads + delta));
    onUpdateForm({ loads: next });
  };

  const adjustTrucks = (delta: number) => {
    const next = Math.min(10, Math.max(1, form.truckCount + delta));
    onUpdateForm({ truckCount: next });
  };

  const handleServiceChange = (serviceType: ServiceType) => {
    onUpdateForm({ serviceType });
  };

  const validate = (): boolean => {
    const nextErrors: ValidationErrors = {};

    if (form.address.trim().length < 3) {
      nextErrors.address = 'Please enter a stand number or site directions.';
    }

    if (!form.date) {
      nextErrors.date = 'Please select a preferred dispatch date.';
    }

    if (form.clientName.trim().length < 2) {
      nextErrors.clientName = 'Please enter your full name or company name.';
    }

    const cleanedPhone = form.clientPhone.replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{9,15}$/.test(cleanedPhone)) {
      nextErrors.clientPhone =
        'Enter a valid phone or WhatsApp number (e.g. +263 77 123 4567 or 0771234567).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmitBooking();
  };

  const directChatHref = buildGeneralWhatsAppLink(
    'Hello Oresund Logistics, I would like to book a 21-tonne tipper service in Bulawayo.'
  );

  return (
    <section id="booking" className="py-20 lg:py-24 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Saved Bookings Shortcut */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 mb-2">
              Online Dispatch Request · Bulawayo Desk
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950"
              style={{ textWrap: 'balance' }}
            >
              Book Building Sands or a 21-Tonne Tipper
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Configure your load tonnage or truck hire schedule below. Your
              dispatch slip is saved locally and formatted for instant WhatsApp
              confirmation.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenMyBookings}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            <ClipboardList className="w-4 h-4 text-amber-700" aria-hidden="true" />
            {bookingCount > 0 ? `Saved Bookings (${bookingCount})` : 'View Saved Bookings'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Dynamic Booking Form */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {/* Segmented Service Switcher */}
            <div
              role="tablist"
              aria-label="Service type"
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-lg mb-8"
            >
              <button
                type="button"
                role="tab"
                aria-selected={form.serviceType === 'sands'}
                onClick={() => handleServiceChange('sands')}
                className={`py-2.5 px-4 rounded-md font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                  form.serviceType === 'sands'
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                Order Building Sands
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={form.serviceType === 'truck'}
                onClick={() => handleServiceChange('truck')}
                className={`py-2.5 px-4 rounded-md font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                  form.serviceType === 'truck'
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Truck className="w-4 h-4" aria-hidden="true" />
                Hire 21T Tipper Truck
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Conditional Service Fields */}
              {form.serviceType === 'sands' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="materialSelect"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Select Material
                    </label>
                    <select
                      id="materialSelect"
                      value={form.material}
                      onChange={(e) =>
                        onUpdateForm({ material: e.target.value as MaterialName })
                      }
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    >
                      {MATERIALS.map((mat) => (
                        <option key={mat.id} value={mat.name}>
                          {mat.selectLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="sandLoads"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Number of 21-Tonne Loads
                    </label>
                    <div className="flex items-stretch h-11">
                      <button
                        type="button"
                        onClick={() => adjustLoads(-1)}
                        aria-label="Decrease number of loads"
                        className="w-11 flex items-center justify-center bg-slate-100 hover:bg-slate-200 border border-r-0 border-slate-300 rounded-l-lg text-slate-800 transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <input
                        id="sandLoads"
                        type="number"
                        min={1}
                        max={50}
                        value={form.loads}
                        onChange={(e) => {
                          const parsed = parseInt(e.target.value, 10);
                          if (!Number.isNaN(parsed)) {
                            onUpdateForm({
                              loads: Math.min(50, Math.max(1, parsed)),
                            });
                          }
                        }}
                        className="flex-1 min-w-0 text-center border border-slate-300 font-mono font-semibold text-slate-950 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500"
                      />
                      <button
                        type="button"
                        onClick={() => adjustLoads(1)}
                        aria-label="Increase number of loads"
                        className="w-11 flex items-center justify-center bg-slate-100 hover:bg-slate-200 border border-l-0 border-slate-300 rounded-r-lg text-slate-800 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 font-mono tabular-nums">
                      Total payload:{' '}
                      <strong className="text-amber-700 font-semibold">
                        {totalTonnes} Tonnes
                      </strong>{' '}
                      (approx. {estVolume} m³)
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="truckCount"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      No. of 21T Trucks
                    </label>
                    <div className="flex items-stretch h-11">
                      <button
                        type="button"
                        onClick={() => adjustTrucks(-1)}
                        aria-label="Decrease truck count"
                        className="w-11 flex items-center justify-center bg-slate-100 hover:bg-slate-200 border border-r-0 border-slate-300 rounded-l-lg text-slate-800 transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <input
                        id="truckCount"
                        type="number"
                        min={1}
                        max={10}
                        value={form.truckCount}
                        onChange={(e) => {
                          const parsed = parseInt(e.target.value, 10);
                          if (!Number.isNaN(parsed)) {
                            onUpdateForm({
                              truckCount: Math.min(10, Math.max(1, parsed)),
                            });
                          }
                        }}
                        className="flex-1 min-w-0 text-center border border-slate-300 font-mono font-semibold text-slate-950 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500"
                      />
                      <button
                        type="button"
                        onClick={() => adjustTrucks(1)}
                        aria-label="Increase truck count"
                        className="w-11 flex items-center justify-center bg-slate-100 hover:bg-slate-200 border border-l-0 border-slate-300 rounded-r-lg text-slate-800 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hireDuration"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Hire Basis
                    </label>
                    <select
                      id="hireDuration"
                      value={form.hireDuration}
                      onChange={(e) =>
                        onUpdateForm({ hireDuration: e.target.value })
                      }
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    >
                      {HIRE_DURATIONS.map((basis) => (
                        <option key={basis} value={basis}>
                          {basis}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="jobType"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Nature of Work
                    </label>
                    <select
                      id="jobType"
                      value={form.jobType}
                      onChange={(e) => onUpdateForm({ jobType: e.target.value })}
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    >
                      {JOB_TYPES.map((job) => (
                        <option key={job} value={job}>
                          {job}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Delivery Location & Schedule */}
              <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="deliveryArea"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Bulawayo Suburb / Site Area
                  </label>
                  <select
                    id="deliveryArea"
                    value={form.area}
                    onChange={(e) => onUpdateForm({ area: e.target.value })}
                    className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  >
                    {BULAWAYO_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="exactAddress"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Stand Number / Exact Directions <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="exactAddress"
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => {
                      onUpdateForm({ address: e.target.value });
                      if (errors.address) {
                        setErrors((prev) => ({ ...prev, address: undefined }));
                      }
                    }}
                    placeholder="e.g. Stand 4521, near Main Road"
                    aria-invalid={Boolean(errors.address)}
                    className={`w-full h-11 rounded-lg border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                      errors.address ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.address && (
                    <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="bookingDate"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Preferred Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="bookingDate"
                    type="date"
                    min={todayIso}
                    required
                    value={form.date}
                    onChange={(e) => {
                      onUpdateForm({ date: e.target.value });
                      if (errors.date) {
                        setErrors((prev) => ({ ...prev, date: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.date)}
                    className={`w-full h-11 rounded-lg border px-3.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                      errors.date ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.date && (
                    <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="bookingTime"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Preferred Time Window
                  </label>
                  <select
                    id="bookingTime"
                    value={form.time}
                    onChange={(e) => onUpdateForm({ time: e.target.value })}
                    className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Client Details */}
              <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="clientName"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Full Name / Company Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="clientName"
                    type="text"
                    required
                    value={form.clientName}
                    onChange={(e) => {
                      onUpdateForm({ clientName: e.target.value });
                      if (errors.clientName) {
                        setErrors((prev) => ({ ...prev, clientName: undefined }));
                      }
                    }}
                    placeholder="e.g. Tatenda Moyo / ZimBuild"
                    aria-invalid={Boolean(errors.clientName)}
                    className={`w-full h-11 rounded-lg border px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                      errors.clientName ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.clientName && (
                    <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                      {errors.clientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="clientPhone"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Phone / WhatsApp Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="clientPhone"
                    type="tel"
                    required
                    value={form.clientPhone}
                    onChange={(e) => {
                      onUpdateForm({ clientPhone: e.target.value });
                      if (errors.clientPhone) {
                        setErrors((prev) => ({ ...prev, clientPhone: undefined }));
                      }
                    }}
                    placeholder="e.g. +263 77 123 4567"
                    aria-invalid={Boolean(errors.clientPhone)}
                    className={`w-full h-11 rounded-lg border px-3.5 text-sm font-mono tabular-nums text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                      errors.clientPhone ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.clientPhone && (
                    <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                      {errors.clientPhone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="extraNotes"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Additional Notes / Site Access Info (Optional)
                </label>
                <textarea
                  id="extraNotes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => onUpdateForm({ notes: e.target.value })}
                  placeholder="Mention gate clearance, overhead power lines, or multiple tipping spots..."
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Confirm Booking &amp; Generate Dispatch Slip
              </button>
            </form>
          </div>

          {/* Right 4 Columns: Live Booking Summary & Direct WhatsApp */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-slate-950 text-white rounded-xl p-6 border border-slate-800">
              <div className="pb-4 mb-5 border-b border-slate-800 flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white">
                  Booking Summary
                </h3>
                <span className="text-xs font-mono text-amber-400">
                  Live Estimate
                </span>
              </div>

              <dl className="space-y-3 text-sm">
                {form.serviceType === 'sands' ? (
                  <>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Service</dt>
                      <dd className="font-semibold text-amber-400 text-right">
                        Building Sand Supply
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Material</dt>
                      <dd className="font-semibold text-white text-right">
                        {form.material}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Quantity</dt>
                      <dd className="font-mono font-semibold text-white text-right tabular-nums">
                        {form.loads} × 21T ({totalTonnes}T)
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Est. Volume</dt>
                      <dd className="font-mono text-slate-200 text-right tabular-nums">
                        ~{estVolume} m³
                      </dd>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Service</dt>
                      <dd className="font-semibold text-amber-400 text-right">
                        21T Tipper Truck Hire
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Fleet Requested</dt>
                      <dd className="font-mono font-semibold text-white text-right tabular-nums">
                        {form.truckCount} × 21-Tonne Tipper
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Hire Basis</dt>
                      <dd className="font-semibold text-white text-right">
                        {form.hireDuration}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-400">Work Type</dt>
                      <dd className="font-semibold text-white text-right">
                        {form.jobType}
                      </dd>
                    </div>
                  </>
                )}

                <div className="pt-3.5 mt-3.5 border-t border-slate-800 space-y-2.5">
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-400 shrink-0">Area</dt>
                    <dd className="font-medium text-white text-right">
                      {form.area}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-400 shrink-0">Site / Stand</dt>
                    <dd className="font-medium text-slate-200 text-right truncate max-w-[190px]">
                      {form.address.trim() || 'Not entered yet'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-400 shrink-0">Date</dt>
                    <dd className="font-mono text-white text-right tabular-nums">
                      {form.date || 'Not selected'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-400 shrink-0">Time Slot</dt>
                    <dd className="text-slate-200 text-right">{form.time}</dd>
                  </div>
                </div>
              </dl>

              <p className="mt-6 pt-5 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
                Final quotation depends on exact Bulawayo haulage distance and
                current aggregate or contract rates. Our dispatch desk confirms
                pricing immediately via WhatsApp or phone.
              </p>
            </div>

            {/* Direct WhatsApp Office Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h4 className="font-display font-bold text-slate-950 text-base">
                Need Urgent Same-Day Dispatch?
              </h4>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Message our Bulawayo office directly on WhatsApp to check live
                21-tonne tipper availability.
              </p>
              <a
                href={directChatHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Chat on {DISPLAY_PHONE}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
