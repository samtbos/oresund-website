import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  bookingCount: number;
  onOpenMyBookings: () => void;
}

export function Header({ bookingCount, onOpenMyBookings }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileBookings = () => {
    setMobileMenuOpen(false);
    onOpenMyBookings();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-lg font-extrabold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 rounded-sm"
          >
            Oresund Logistics
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#materials"
              className="hover:text-slate-950 hover:underline underline-offset-8 decoration-amber-500 decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Building Sands
            </a>
            <a
              href="#pricing"
              className="hover:text-slate-950 hover:underline underline-offset-8 decoration-amber-500 decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Price Guide
            </a>
            <a
              href="#fleet"
              className="hover:text-slate-950 hover:underline underline-offset-8 decoration-amber-500 decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              21T Truck Hire
            </a>
            <a
              href="#booking"
              className="hover:text-slate-950 hover:underline underline-offset-8 decoration-amber-500 decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Book Online
            </a>
            <button
              type="button"
              onClick={onOpenMyBookings}
              className="hover:text-slate-950 hover:underline underline-offset-8 decoration-amber-500 decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              {bookingCount > 0 ? `My Bookings (${bookingCount})` : 'My Bookings'}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href="#booking"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              Book Dispatch
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1">
          <a
            href="#materials"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Building Sands
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Price Guide
          </a>
          <a
            href="#fleet"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            21T Truck Hire
          </a>
          <a
            href="#booking"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Book Online
          </a>
          <button
            type="button"
            onClick={handleMobileBookings}
            className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 tabular-nums"
          >
            {bookingCount > 0 ? `My Bookings (${bookingCount})` : 'My Bookings'}
          </button>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Contact
          </a>
          <div className="pt-3 mt-2 border-t border-slate-100">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 px-4 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-sm transition-colors"
            >
              Book Dispatch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
