import React, { useMemo, useState } from 'react';
import { OrganizerLayout } from '../components/OrganizerLayout';
import { useEventify } from '../context/EventifyContext';
import { BookingRecord } from '../types';

type ScanViewState =
  | { kind: 'valid'; title: string; subtitle: string; code: string }
  | { kind: 'duplicate'; title: string; subtitle: string; code?: string }
  | { kind: 'invalid'; title: string; subtitle: string; code?: string };

export const QrScannerPage: React.FC = () => {
  const { events, bookings, checkInBooking, navigate } = useEventify();
  const publishedEvents = useMemo(
    () => events.filter((e) => e.status === 'published'),
    [events]
  );

  const [selectedEventId, setSelectedEventId] = useState(
    publishedEvents[0]?.id || 'evt-ai-saas-2026'
  );
  const [manualId, setManualId] = useState('');
  const [scanResult, setScanResult] = useState<ScanViewState>({
    kind: 'valid',
    title: 'Check-in Successful',
    subtitle: 'Aarav Mehta · General Admission (×2)',
    code: 'EVT-2026-8492 · Gate A',
  });

  const checkedInDynamic = bookings.filter(
    (b) => b.bucket === 'upcoming' && b.checkInStatus === 'Checked In'
  ).length;
  const pendingDynamic = bookings.filter(
    (b) => b.bucket === 'upcoming' && b.checkInStatus === 'Pending'
  ).length;

  const checkedInCount = 1123 + checkedInDynamic;
  const remainingCount = Math.max(0, 353 + pendingDynamic);

  const applyBookingResult = (
    res: { status: 'valid' | 'duplicate' | 'invalid'; booking?: BookingRecord }
  ) => {
    if (res.status === 'valid' && res.booking) {
      setScanResult({
        kind: 'valid',
        title: 'Check-in Successful',
        subtitle: `${res.booking.attendeeName} · ${res.booking.ticketSummary}`,
        code: `${res.booking.id} · ${res.booking.gate || 'Gate A'}`,
      });
    } else if (res.status === 'duplicate' && res.booking) {
      setScanResult({
        kind: 'duplicate',
        title: 'Already Checked In',
        subtitle: `${res.booking.attendeeName} was scanned at ${
          res.booking.checkInTime || '09:42 AM'
        } at ${res.booking.gate || 'Gate B'}.`,
        code: res.booking.id,
      });
    } else {
      setScanResult({
        kind: 'invalid',
        title: 'Invalid Ticket',
        subtitle: 'This QR code does not match any active booking for this event.',
      });
    }
  };

  const handleManualVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualId.trim()) {
      setScanResult({
        kind: 'invalid',
        title: 'Invalid Ticket',
        subtitle: 'Please enter a valid Booking ID (e.g. EVT-2026-8492).',
      });
      return;
    }
    const res = checkInBooking(manualId, 'Gate A');
    applyBookingResult(res);
  };

  const simulateScan = (mode: 'valid' | 'duplicate' | 'invalid') => {
    if (mode === 'valid') {
      const pendingBooking = bookings.find(
        (b) => b.bucket === 'upcoming' && b.checkInStatus === 'Pending'
      );
      if (pendingBooking) {
        const res = checkInBooking(pendingBooking.id, 'Gate A');
        applyBookingResult(res);
      } else {
        setScanResult({
          kind: 'valid',
          title: 'Check-in Successful',
          subtitle: 'Aarav Mehta · General Admission (×2)',
          code: 'EVT-2026-8492 · Gate A',
        });
      }
    } else if (mode === 'duplicate') {
      const checkedBooking = bookings.find((b) => b.id === 'EVT-2026-8491') || bookings[0];
      setScanResult({
        kind: 'duplicate',
        title: 'Already Checked In',
        subtitle: `${checkedBooking.attendeeName} was scanned at ${
          checkedBooking.checkInTime || '09:42 AM'
        } at ${checkedBooking.gate || 'Gate B'}.`,
        code: checkedBooking.id,
      });
    } else {
      setScanResult({
        kind: 'invalid',
        title: 'Invalid Ticket',
        subtitle: 'This QR code does not match any active booking for this event.',
      });
    }
  };

  const headerBack = (
    <button
      type="button"
      onClick={() => navigate('/organizer/attendees')}
      className="inline-flex items-center gap-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
    >
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
        arrow_back
      </span>
      <span>Back to Attendees</span>
    </button>
  );

  return (
    <OrganizerLayout active="scanner" headerContent={headerBack}>
      <main className="flex-1 p-md md:p-xl max-w-[1120px] w-full mx-auto flex flex-col gap-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              QR Code Check-in Scanner
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
              Scan attendee QR tickets or enter a Booking ID manually at the gate.
            </p>
          </div>
          <select
            aria-label="Select event"
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md font-label"
          >
            {publishedEvents.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          {/* Scanner Viewport */}
          <section className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-success-container text-light-on-success-container font-label text-label-sm">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  videocam
                </span>
                <span>Camera Active · Gate A</span>
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Auto-detect enabled
              </span>
            </div>

            {/* Realistic Scanning Frame */}
            <div className="bg-light-on-surface rounded-lg p-xl flex flex-col items-center justify-center min-h-[280px] relative">
              <div className="w-48 h-48 border-2 border-light-primary rounded-lg flex items-center justify-center relative">
                <span className="material-symbols-outlined text-[64px] text-light-surface" aria-hidden="true">
                  qr_code_2
                </span>
                <div className="absolute inset-x-2 top-1/2 h-0.5 bg-light-accent" />
              </div>
              <p className="font-body text-body-sm text-light-surface mt-md">
                Align QR code inside the frame
              </p>
            </div>

            {/* Manual Booking ID Entry */}
            <form onSubmit={handleManualVerify} className="flex flex-col sm:flex-row gap-sm">
              <input
                type="text"
                value={manualId}
                onChange={(e) => setManualId(e.target.value)}
                placeholder="Enter Booking ID (e.g. EVT-2026-8492)"
                className="flex-1 px-md py-sm rounded-md bg-light-background border border-light-outline-variant font-mono text-mono-md focus:border-light-primary focus:outline-none"
              />
              <button
                type="submit"
                className="px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 whitespace-nowrap"
              >
                Verify &amp; Check In
              </button>
            </form>

            {/* Demo State Triggers */}
            <div className="flex flex-wrap items-center gap-xs pt-sm border-t border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant mr-xs">
                Simulate scan:
              </span>
              <button
                type="button"
                onClick={() => simulateScan('valid')}
                className="px-sm py-xs rounded bg-light-success-container text-light-on-success-container font-label text-label-sm"
              >
                Valid Ticket
              </button>
              <button
                type="button"
                onClick={() => simulateScan('duplicate')}
                className="px-sm py-xs rounded bg-light-warning-container text-light-on-warning-container font-label text-label-sm"
              >
                Already Checked In
              </button>
              <button
                type="button"
                onClick={() => simulateScan('invalid')}
                className="px-sm py-xs rounded bg-light-error-container text-light-on-error-container font-label text-label-sm"
              >
                Invalid Ticket
              </button>
            </div>
          </section>

          {/* Right Column: Scan Result + Real-time Stats */}
          <aside className="lg:col-span-5 flex flex-col gap-lg">
            {/* Active Scan Result Card */}
            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-sm">
              <div className="flex items-center gap-sm">
                <span
                  className={`material-symbols-outlined text-[24px] ${
                    scanResult.kind === 'valid'
                      ? 'text-light-success'
                      : scanResult.kind === 'duplicate'
                        ? 'text-light-warning'
                        : 'text-light-error'
                  }`}
                  aria-hidden="true"
                >
                  {scanResult.kind === 'valid'
                    ? 'check_circle'
                    : scanResult.kind === 'duplicate'
                      ? 'warning'
                      : 'error'}
                </span>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  {scanResult.title}
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {scanResult.subtitle}
              </p>
              {scanResult.code && (
                <p
                  className={`font-mono text-mono-md tabular-nums ${
                    scanResult.kind === 'valid'
                      ? 'text-light-primary'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  {scanResult.code}
                </p>
              )}
            </div>

            {/* Real-time Stats */}
            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Live Check-in Stats
              </h2>
              <div className="grid grid-cols-2 gap-md">
                <div className="p-md rounded-md bg-light-background border border-light-outline-variant">
                  <p className="font-body text-body-sm text-light-on-surface-variant">Checked In</p>
                  <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    {checkedInCount.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="p-md rounded-md bg-light-background border border-light-outline-variant">
                  <p className="font-body text-body-sm text-light-on-surface-variant">Remaining</p>
                  <p className="font-headline text-headline-md text-light-primary tabular-nums">
                    {remainingCount.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('/organizer/analytics')}
                className="w-full px-md py-sm rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container"
              >
                View Full Event Analytics →
              </button>
            </div>
          </aside>
        </div>
      </main>
    </OrganizerLayout>
  );
};
