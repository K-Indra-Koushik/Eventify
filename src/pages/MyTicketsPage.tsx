import React, { useMemo, useState } from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { useEventify } from '../context/EventifyContext';

export const MyTicketsPage: React.FC = () => {
  const { bookings, navigate, downloadTicketPass, showToast, user } = useEventify();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');

  const userTickets = useMemo(() => {
    // Show Aarav Mehta's tickets + any newly created tickets
    return bookings.filter(
      (b) =>
        b.attendeeName === user.name ||
        b.attendeeEmail === user.email ||
        b.id === 'EVT-2026-8492' ||
        b.id === 'EVT-2026-7910' ||
        b.createdAt > 1765500000000
    );
  }, [bookings, user.email, user.name]);

  const upcomingTickets = useMemo(
    () => userTickets.filter((b) => b.bucket === 'upcoming'),
    [userTickets]
  );
  const pastTickets = useMemo(
    () => userTickets.filter((b) => b.bucket === 'past'),
    [userTickets]
  );
  const cancelledTickets = useMemo(
    () => userTickets.filter((b) => b.bucket === 'cancelled'),
    [userTickets]
  );

  return (
    <PublicLayout activeNav="tickets" showUserChip>
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-md md:px-lg py-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">My Tickets</h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
              Access your QR passes, download receipts, and manage upcoming bookings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-xs px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 self-start sm:self-auto"
          >
            Discover More Events
          </button>
        </div>

        {/* Tabs */}
        <div
          className="flex items-center gap-sm border-b border-light-outline-variant mb-xl"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'upcoming'}
            onClick={() => setActiveTab('upcoming')}
            className={`px-md py-sm font-label text-label-lg whitespace-nowrap ${
              activeTab === 'upcoming'
                ? 'text-light-primary border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Upcoming ({upcomingTickets.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'past'}
            onClick={() => setActiveTab('past')}
            className={`px-md py-sm font-label text-label-lg whitespace-nowrap ${
              activeTab === 'past'
                ? 'text-light-primary border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Past ({pastTickets.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cancelled'}
            onClick={() => setActiveTab('cancelled')}
            className={`px-md py-sm font-label text-label-lg whitespace-nowrap ${
              activeTab === 'cancelled'
                ? 'text-light-primary border-b-2 border-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Cancelled ({cancelledTickets.length})
          </button>
        </div>

        {/* Tab Panel: Upcoming */}
        {activeTab === 'upcoming' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
            {upcomingTickets.map((ticket) => (
              <article
                key={ticket.id}
                className="bg-light-surface border border-light-outline-variant rounded-lg p-lg shadow-sm flex flex-col sm:flex-row gap-lg items-center justify-between"
              >
                <div className="flex flex-col gap-sm flex-1">
                  <div className="flex items-center gap-sm">
                    <span
                      className={`font-label text-label-sm px-sm py-xs rounded-full ${
                        ticket.checkInStatus === 'Checked In'
                          ? 'bg-light-primary-container text-light-on-primary-container'
                          : 'bg-light-success-container text-light-on-success-container'
                      }`}
                    >
                      {ticket.checkInStatus === 'Checked In' ? 'Checked In' : 'Confirmed'}
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {ticket.id}
                    </span>
                  </div>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {ticket.eventTitle}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {ticket.eventDateLine}
                  </p>
                  <p className="font-label text-label-md text-light-on-surface tabular-nums">
                    {ticket.ticketSummary} ·{' '}
                    {ticket.totalAmount === 0
                      ? 'Free'
                      : `₹${ticket.totalAmount.toLocaleString('en-IN', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`}
                  </p>
                  <div className="flex flex-wrap items-center gap-sm pt-sm">
                    <button
                      type="button"
                      onClick={() => downloadTicketPass(ticket)}
                      className="px-md py-xs rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95"
                    >
                      Download Ticket
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/booking-success/${ticket.id}`)}
                      className="px-md py-xs rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container"
                    >
                      View Details
                    </button>
                  </div>
                </div>
                <div className="p-sm rounded-lg bg-light-background border border-light-outline-variant shrink-0">
                  <QrCodeSvg code={ticket.id} sizeClass="w-24 h-24" />
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tab Panel: Past */}
        {activeTab === 'past' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
            {pastTickets.map((ticket) => (
              <article
                key={ticket.id}
                className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex items-center justify-between gap-md"
              >
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant bg-light-surface-container px-sm py-xs rounded-full self-start">
                    Attended
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {ticket.eventTitle}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {ticket.eventDateLine}
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {ticket.id}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    downloadTicketPass(ticket);
                    showToast('Downloading GST invoice');
                  }}
                  className="px-md py-xs rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container shrink-0"
                >
                  Receipt
                </button>
              </article>
            ))}
          </div>
        )}

        {/* Tab Panel: Cancelled */}
        {activeTab === 'cancelled' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
            {cancelledTickets.map((ticket) => (
              <article
                key={ticket.id}
                className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex items-center justify-between gap-md"
              >
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-light-on-error-container bg-light-error-container px-sm py-xs rounded-full self-start">
                    {ticket.status}
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {ticket.eventTitle}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {ticket.eventDateLine}
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {ticket.id} · ₹{ticket.totalAmount.toLocaleString('en-IN')} refunded
                  </p>
                </div>
                <span className="font-label text-label-md text-light-success shrink-0">
                  Refund Settled
                </span>
              </article>
            ))}
          </div>
        )}
      </main>
    </PublicLayout>
  );
};
