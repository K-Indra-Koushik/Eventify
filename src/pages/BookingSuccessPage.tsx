import React, { useMemo } from 'react';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { useEventify } from '../context/EventifyContext';

interface BookingSuccessPageProps {
  bookingId: string;
}

export const BookingSuccessPage: React.FC<BookingSuccessPageProps> = ({ bookingId }) => {
  const { bookings, navigate, downloadTicketPass, downloadCalendarIcs } = useEventify();

  const booking = useMemo(
    () => bookings.find((b) => b.id === bookingId) || bookings[0],
    [bookings, bookingId]
  );

  if (!booking) return null;

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      {/* Header */}
      <header className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[960px] mx-auto px-md md:px-lg h-[72px] flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-sm"
          >
            <div className="w-9 h-9 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                confirmation_number
              </span>
            </div>
            <span className="font-headline text-headline-sm text-light-on-surface">Eventify</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/my-tickets')}
            className="font-label text-label-lg text-light-primary hover:underline"
          >
            Go to My Tickets
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-[760px] w-full mx-auto px-md md:px-lg py-2xl flex flex-col items-center gap-xl">
        {/* Success Hero */}
        <div className="text-center flex flex-col items-center gap-sm">
          <div className="w-16 h-16 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[34px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              check_circle
            </span>
          </div>
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Your tickets are confirmed!
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            We sent a copy of your QR pass to{' '}
            <span className="text-light-on-surface font-medium">{booking.attendeeEmail}</span>
          </p>
        </div>

        {/* Ticket Pass Card */}
        <section className="w-full bg-light-surface border border-light-outline-variant rounded-xl shadow-md overflow-hidden">
          <div className="bg-light-primary text-light-on-primary p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md">
            <div>
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary-container">
                E-Ticket Pass
              </span>
              <h2 className="font-headline text-headline-md text-light-on-primary text-balance">
                {booking.eventTitle}
              </h2>
            </div>
            <div className="bg-light-surface text-light-on-surface px-md py-xs rounded-md self-start sm:self-center">
              <span className="font-mono text-mono-md tabular-nums">{booking.id}</span>
            </div>
          </div>

          <div className="p-lg grid grid-cols-1 md:grid-cols-12 gap-lg items-center">
            {/* Event & Attendee Details */}
            <div className="md:col-span-8 flex flex-col gap-md">
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Date &amp; Time
                  </p>
                  <p className="font-title text-title-md text-light-on-surface text-balance">
                    {booking.eventShortDate}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Venue
                  </p>
                  <p className="font-title text-title-md text-light-on-surface text-balance">
                    {booking.eventVenueShort}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Attendee
                  </p>
                  <p className="font-title text-title-md text-light-on-surface">
                    {booking.attendeeName}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                    Ticket Type
                  </p>
                  <p className="font-title text-title-md text-light-on-surface tabular-nums text-balance">
                    {booking.ticketSummary}
                  </p>
                </div>
              </div>

              <div className="pt-md border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Amount Paid ({booking.paymentMethod})
                </span>
                <span className="font-title text-title-lg text-light-on-surface tabular-nums">
                  {booking.totalAmount === 0
                    ? 'Free'
                    : `₹${booking.totalAmount.toLocaleString('en-IN', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`}
                </span>
              </div>
            </div>

            {/* Crisp Inline SVG QR Code */}
            <div className="md:col-span-4 flex flex-col items-center justify-center p-md rounded-lg bg-light-background border border-light-outline-variant gap-xs">
              <QrCodeSvg code={booking.id} sizeClass="w-32 h-32" />
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Scan at venue gate
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-light-background px-lg py-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-sm">
            <div className="flex flex-wrap items-center gap-sm">
              <button
                type="button"
                onClick={() => downloadTicketPass(booking)}
                className="inline-flex items-center gap-xs px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  download
                </span>
                <span>Download Ticket</span>
              </button>
              <button
                type="button"
                onClick={() => downloadCalendarIcs(booking)}
                className="inline-flex items-center gap-xs px-md py-sm min-h-10 rounded-md bg-light-surface border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  event
                </span>
                <span>Add to Calendar</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('/my-tickets')}
              className="inline-flex items-center gap-xs px-md py-sm min-h-10 rounded-md font-label text-label-lg text-light-primary hover:underline"
            >
              <span>View My Tickets</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
