import React, { useMemo, useState } from 'react';
import { OrganizerLayout } from '../components/OrganizerLayout';
import { useEventify } from '../context/EventifyContext';

export const AttendeeManagementPage: React.FC = () => {
  const { bookings, checkInBooking, navigate, downloadCsv } = useEventify();
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState('all');

  const activeAttendees = useMemo(
    () => bookings.filter((b) => b.bucket === 'upcoming'),
    [bookings]
  );

  const filteredAttendees = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeAttendees.filter((b) => {
      const matchQ =
        !q ||
        b.attendeeName.toLowerCase().includes(q) ||
        b.attendeeEmail.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.eventTitle.toLowerCase().includes(q);
      const matchTier = tierFilter === 'all' || b.primaryTier === tierFilter;
      return matchQ && matchTier;
    });
  }, [activeAttendees, search, tierFilter]);

  const checkedInDynamic = activeAttendees.filter((b) => b.checkInStatus === 'Checked In').length;
  const pendingDynamic = activeAttendees.filter((b) => b.checkInStatus === 'Pending').length;

  const totalRegistered = 1480 + Math.max(0, activeAttendees.length - 4);
  const checkedInCount = 1122 + checkedInDynamic;
  const pendingCount = Math.max(0, 354 + pendingDynamic);

  const handleExport = () => {
    const rows = [
      ['Booking ID', 'Attendee Name', 'Email', 'Event', 'Ticket Type', 'Status', 'Check-in Time'],
      ...filteredAttendees.map((a) => [
        a.id,
        a.attendeeName,
        a.attendeeEmail,
        a.eventTitle,
        a.ticketSummary,
        a.checkInStatus,
        a.checkInTime || '-',
      ]),
    ];
    downloadCsv('eventify-attendees.csv', rows);
  };

  const headerBack = (
    <button
      type="button"
      onClick={() => navigate('/organizer/events')}
      className="inline-flex items-center gap-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary min-w-0 whitespace-nowrap"
    >
      <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
        arrow_back
      </span>
      <span className="truncate">My Events</span>
    </button>
  );

  return (
    <OrganizerLayout active="attendees" headerContent={headerBack}>
      <main className="flex-1 p-md md:p-xl max-w-[1280px] w-full flex flex-col gap-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Attendee Management
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
              India AI &amp; SaaS Summit 2026 · Track registrations and gate check-ins.
            </p>
          </div>
          <div className="flex items-center gap-sm self-start sm:self-auto">
            <button
              type="button"
              onClick={handleExport}
              className="px-md py-sm min-h-10 rounded-md bg-light-surface border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container whitespace-nowrap"
            >
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => navigate('/organizer/scanner')}
              className="inline-flex items-center gap-xs px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                qr_code_scanner
              </span>
              <span>QR Scan</span>
            </button>
          </div>
        </div>

        {/* 3 KPIs */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-md">
          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-lg">
            <p className="font-label text-label-md text-light-on-surface-variant">
              Total Registered
            </p>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-xs">
              {totalRegistered.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-lg">
            <p className="font-label text-label-md text-light-on-surface-variant">Checked-in</p>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-xs">
              {checkedInCount.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-lg">
            <p className="font-label text-label-md text-light-on-surface-variant">
              Pending Check-ins
            </p>
            <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-xs">
              {pendingCount.toLocaleString('en-IN')}
            </p>
          </div>
        </section>

        {/* Search & Filter */}
        <div className="bg-light-surface border border-light-outline-variant rounded-lg p-md flex flex-col sm:flex-row gap-sm">
          <div className="flex-1 flex items-center bg-light-background border border-light-outline-variant rounded-md px-md py-sm">
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant mr-sm"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search attendee name, email, or booking ID..."
              className="w-full bg-transparent border-0 p-0 text-body-md focus:outline-none focus:ring-0"
            />
          </div>
          <select
            aria-label="Filter by ticket type"
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
          >
            <option value="all">All Ticket Types</option>
            <option value="General">General Admission</option>
            <option value="Premium">Premium Pass</option>
            <option value="VIP">VIP Lounge</option>
          </select>
        </div>

        {/* Attendee Table */}
        <section className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-background border-b border-light-outline-variant">
                  <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                    Attendee
                  </th>
                  <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                    Booking ID
                  </th>
                  <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                    Ticket Type
                  </th>
                  <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                    Status
                  </th>
                  <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filteredAttendees.map((att) => (
                  <tr key={att.id}>
                    <td className="px-lg py-md">
                      <p className="font-title text-title-md text-light-on-surface">
                        {att.attendeeName}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {att.attendeeEmail}
                      </p>
                    </td>
                    <td className="px-lg py-md font-mono text-mono-md tabular-nums whitespace-nowrap">
                      {att.id}
                    </td>
                    <td className="px-lg py-md font-body text-body-md">{att.ticketSummary}</td>
                    <td className="px-lg py-md whitespace-nowrap">
                      {att.checkInStatus === 'Checked In' ? (
                        <span className="px-sm py-xs rounded-full bg-light-success-container text-light-on-success-container font-label text-label-sm">
                          Checked In
                        </span>
                      ) : (
                        <span className="px-sm py-xs rounded-full bg-light-warning-container text-light-on-warning-container font-label text-label-sm">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-lg py-md whitespace-nowrap">
                      {att.checkInStatus === 'Checked In' ? (
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {att.checkInTime || 'Just now'}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => checkInBooking(att.id, 'Gate A')}
                          className="px-md py-xs rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95"
                        >
                          Check In
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {filteredAttendees.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-lg py-xl text-center font-body text-body-md text-light-on-surface-variant"
                    >
                      No attendees match the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </OrganizerLayout>
  );
};
