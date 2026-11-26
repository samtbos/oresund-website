/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MaterialsSection } from './components/MaterialsSection';
import { PriceListSection } from './components/PriceListSection';
import { PosterShowcaseSection } from './components/PosterShowcaseSection';
import { FleetSection } from './components/FleetSection';
import { BookingSection } from './components/BookingSection';
import { ConfirmationModal, MyBookingsModal } from './components/BookingModals';
import { Footer } from './components/Footer';
import {
  BookingFormState,
  BookingRecord,
  BULAWAYO_AREAS,
  generateBookingRef,
  getTodayIsoDate,
  HIRE_DURATIONS,
  JOB_TYPES,
  loadSavedBookings,
  MaterialName,
  saveBookingsToStorage,
  TIME_WINDOWS,
} from './types/booking';

const INITIAL_FORM = (): BookingFormState => ({
  serviceType: 'sands',
  material: 'River Sand',
  loads: 1,
  truckCount: 1,
  hireDuration: HIRE_DURATIONS[0],
  jobType: JOB_TYPES[0],
  area: BULAWAYO_AREAS[0],
  address: '',
  date: getTodayIsoDate(),
  time: TIME_WINDOWS[0],
  clientName: '',
  clientPhone: '',
  notes: '',
});

export default function App() {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>([]);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(
    null
  );
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);

  useEffect(() => {
    setSavedBookings(loadSavedBookings());
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdateForm = (patch: Partial<BookingFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectMaterial = (material: MaterialName) => {
    setForm((prev) => ({
      ...prev,
      serviceType: 'sands',
      material,
    }));
    scrollToBooking();
  };

  const handleSelectWhiteStones = () => {
    setForm((prev) => ({
      ...prev,
      serviceType: 'sands',
      notes: 'Inquiry for Whitestones (US$2.50/kg) — please confirm quantity & delivery.',
    }));
    scrollToBooking();
  };

  const handleHireTruck = () => {
    setForm((prev) => ({
      ...prev,
      serviceType: 'truck',
    }));
    scrollToBooking();
  };

  const handleApplyLoadsToBooking = (loads: number) => {
    setForm((prev) => ({
      ...prev,
      serviceType: 'sands',
      loads,
    }));
    scrollToBooking();
  };

  const handleSubmitBooking = () => {
    const record: BookingRecord = {
      ref: generateBookingRef(),
      createdAt: new Date().toLocaleString(),
      serviceType: form.serviceType,
      material: form.material,
      loads: form.loads,
      truckCount: form.truckCount,
      hireDuration: form.hireDuration,
      jobType: form.jobType,
      area: form.area,
      address: form.address.trim(),
      date: form.date,
      time: form.time,
      clientName: form.clientName.trim(),
      clientPhone: form.clientPhone.trim(),
      notes: form.notes.trim(),
    };

    const nextBookings = [record, ...savedBookings];
    setSavedBookings(nextBookings);
    saveBookingsToStorage(nextBookings);
    setConfirmedBooking(record);
  };

  const handleDeleteBooking = (ref: string) => {
    const nextBookings = savedBookings.filter((item) => item.ref !== ref);
    setSavedBookings(nextBookings);
    saveBookingsToStorage(nextBookings);
  };

  const handleClearAllBookings = () => {
    setSavedBookings([]);
    saveBookingsToStorage([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        bookingCount={savedBookings.length}
        onOpenMyBookings={() => setMyBookingsOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <MaterialsSection onSelectMaterial={handleSelectMaterial} />
        <PriceListSection
          onSelectMaterial={handleSelectMaterial}
          onSelectWhiteStones={handleSelectWhiteStones}
        />
        <PosterShowcaseSection />
        <FleetSection
          onHireTruck={handleHireTruck}
          onApplyLoadsToBooking={handleApplyLoadsToBooking}
        />
        <BookingSection
          form={form}
          onUpdateForm={handleUpdateForm}
          onSubmitBooking={handleSubmitBooking}
          bookingCount={savedBookings.length}
          onOpenMyBookings={() => setMyBookingsOpen(true)}
        />
      </main>

      <Footer
        onSelectMaterial={handleSelectMaterial}
        onHireTruck={handleHireTruck}
      />

      <ConfirmationModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
      />

      <MyBookingsModal
        isOpen={myBookingsOpen}
        bookings={savedBookings}
        onClose={() => setMyBookingsOpen(false)}
        onDeleteBooking={handleDeleteBooking}
        onClearAll={handleClearAllBookings}
      />
    </div>
  );
}
