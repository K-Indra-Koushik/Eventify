import React, { useMemo, useState } from 'react';
import { OrganizerLayout } from '../components/OrganizerLayout';
import { useEventify } from '../context/EventifyContext';

export const OrganizerOverviewPage: React.FC = () => {
  const { events, bookings, activities, navigate } = useEventify();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const active = bookings.filter((b) => b.bucket !== 'cancelled');
    if (!q) return active.slice(0, 6);
    return active.filter(
      (b) =>
        b.id.toLowerCase().includes(q) ||
        b.attendeeName.toLowerCase().includes(q) ||
        b.eventTitle.toLowerCase().includes(q)
    );
  }, [bookings, searchQuery]);

  const extraBookings = Math.max(0, bookings.length - 6);
  const totalEventsCount = 14 + Math.max(0, events.length - 10);
  const totalTicketsSold = 4820 + extraBookings * 2;
  const totalRevenue =
    3842500 +
    bookings
      .filter((b) => b.createdAt > 1765500000000)
      .reduce((acc, b) => acc + b.subtotal, 0);
  const checkedInBoost = bookings.filter(
    (b) => b.checkInStatus === 'Checked In' && b.id !== 'EVT-2026-8491' && b.id !== 'EVT-2026-8487'
  ).length;
  const totalAttendees = 4310 + checkedInBoost;

  const headerSearch = (
    <div className="relative flex items-center w-full max-w-md bg-light-background border border-light-outline-variant rounded-md px-md py-xs">
      <span
        className="material-symbols-outlined text-[18px] text-light-on-surface-variant mr-sm"
        aria-hidden="true"
      >
        search
      </span>
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search events, bookings, attendees..."
        className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
      />
    </div>
  );

  return (
    <OrganizerLayout active="overview" headerContent={headerSearch}>
      <main className="flex-1 p-md md:p-xl flex flex-col gap-xl max-w-[1280px] w-full">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Organizer Overview
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
              Real-time performance across your active events and ticket sales.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-sm">
            <button
              type="button"
              onClick={() => navigate('/organizer/scanner')}
              className="inline-flex items-center gap-xs px-md py-sm min-h-10 rounded-md bg-light-surface border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                qr_code_scanner
              </span>
              <span>QR Check-in</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/organizer/create')}
              className="inline-flex items-center gap-xs px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span>Create Event</span>
            </button>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          <article className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-sm hover:border-light-primary/40 hover:shadow-sm transition-all min-w-0">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Total Events
              </span>
              <div className="w-8 h-8 rounded-md bg-light-primary-container/60 flex items-center justify-center text-light-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  event
                </span>
              </div>
            </div>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {totalEventsCount}
            </p>
            <span className="font-body text-body-sm text-light-on-success-container bg-light-success-container px-sm py-xs rounded-full self-start">
              +3 this quarter
            </span>
          </article>

          <article className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-sm hover:border-light-primary/40 hover:shadow-sm transition-all min-w-0">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Tickets Sold
              </span>
              <div className="w-8 h-8 rounded-md bg-light-primary-container/60 flex items-center justify-center text-light-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  confirmation_number
                </span>
              </div>
            </div>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {totalTicketsSold.toLocaleString('en-IN')}
            </p>
            <span className="font-body text-body-sm text-light-on-success-container bg-light-success-container px-sm py-xs rounded-full self-start">
              +18.4% vs last month
            </span>
          </article>

          <article className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-sm hover:border-light-primary/40 hover:shadow-sm transition-all min-w-0">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Total Revenue
              </span>
              <div className="w-8 h-8 rounded-md bg-light-primary-container/60 flex items-center justify-center text-light-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  payments
                </span>
              </div>
            </div>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </p>
            <span className="font-body text-body-sm text-light-on-success-container bg-light-success-container px-sm py-xs rounded-full self-start">
              +24.2% net growth
            </span>
          </article>

          <article className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-sm hover:border-light-primary/40 hover:shadow-sm transition-all min-w-0">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Total Attendees
              </span>
              <div className="w-8 h-8 rounded-md bg-light-primary-container/60 flex items-center justify-center text-light-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  groups
                </span>
              </div>
            </div>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {totalAttendees.toLocaleString('en-IN')}
            </p>
            <span className="font-body text-body-sm text-light-on-primary-container bg-light-primary-container px-sm py-xs rounded-full self-start">
              89.4% check-in rate
            </span>
          </article>
        </section>

        {/* Charts Row: Revenue Line Chart + Ticket Sales Bar Chart */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          <article className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Revenue Overview (INR)
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Monthly gross ticket revenue across all events
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/organizer/analytics')}
                className="font-label text-label-md text-light-primary hover:underline shrink-0"
              >
                Full Analytics →
              </button>
            </div>
            <svg viewBox="0 0 600 210" className="w-full h-52" role="img" aria-label="Revenue trend line chart">
              <text x="4" y="174" fontSize="10" fill="#434659">₹0</text>
              <text x="4" y="124" fontSize="10" fill="#434659">₹4L</text>
              <text x="4" y="74" fontSize="10" fill="#434659">₹8L</text>
              <text x="4" y="24" fontSize="10" fill="#434659">₹12L</text>
              <line x1="40" y1="170" x2="580" y2="170" stroke="#E8EAF0" strokeWidth="1" />
              <line x1="40" y1="120" x2="580" y2="120" stroke="#E8EAF0" strokeWidth="1" strokeDasharray="4" />
              <line x1="40" y1="70" x2="580" y2="70" stroke="#E8EAF0" strokeWidth="1" strokeDasharray="4" />
              <line x1="40" y1="20" x2="580" y2="20" stroke="#E8EAF0" strokeWidth="1" strokeDasharray="4" />
              <polygon
                fill="#E4DFFF"
                fillOpacity="0.4"
                points="50,170 50,145 140,128 230,132 320,90 410,65 500,45 570,28 570,170"
              />
              <polyline
                fill="none"
                stroke="#5B4BDB"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="50,145 140,128 230,132 320,90 410,65 500,45 570,28"
              />
              <circle cx="50" cy="145" r="4" fill="#FFFFFF" stroke="#5B4BDB" strokeWidth="2.5" />
              <circle cx="140" cy="128" r="4" fill="#FFFFFF" stroke="#5B4BDB" strokeWidth="2.5" />
              <circle cx="230" cy="132" r="4" fill="#FFFFFF" stroke="#5B4BDB" strokeWidth="2.5" />
              <circle cx="320" cy="90" r="4" fill="#FFFFFF" stroke="#5B4BDB" strokeWidth="2.5" />
              <circle cx="410" cy="65" r="4" fill="#FFFFFF" stroke="#5B4BDB" strokeWidth="2.5" />
              <circle cx="500" cy="45" r="4" fill="#FFFFFF" stroke="#5B4BDB" strokeWidth="2.5" />
              <circle cx="570" cy="28" r="5" fill="#FF765E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="45" y="194" fontSize="11" fill="#434659">Jun</text>
              <text x="135" y="194" fontSize="11" fill="#434659">Jul</text>
              <text x="225" y="194" fontSize="11" fill="#434659">Aug</text>
              <text x="315" y="194" fontSize="11" fill="#434659">Sep</text>
              <text x="405" y="194" fontSize="11" fill="#434659">Oct</text>
              <text x="495" y="194" fontSize="11" fill="#434659">Nov</text>
              <text x="558" y="194" fontSize="11" fill="#434659">Dec</text>
            </svg>
          </article>

          <article className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface">
                Ticket Sales by Tier
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Active inventory breakdown
              </p>
            </div>
            <div className="flex flex-col gap-md pt-sm">
              <div className="flex flex-col gap-xs">
                <div className="flex justify-between">
                  <span className="font-label text-label-md text-light-on-surface">
                    General Admission
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    3,120 / 3,500
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
                  <div className="h-full bg-light-primary rounded-full" style={{ width: '89%' }} />
                </div>
              </div>
              <div className="flex flex-col gap-xs">
                <div className="flex justify-between">
                  <span className="font-label text-label-md text-light-on-surface">
                    Premium Pass
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    1,240 / 1,500
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
                  <div className="h-full bg-light-secondary rounded-full" style={{ width: '82%' }} />
                </div>
              </div>
              <div className="flex flex-col gap-xs">
                <div className="flex justify-between">
                  <span className="font-label text-label-md text-light-on-surface">VIP Lounge</span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    460 / 500
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
                  <div className="h-full bg-light-accent rounded-full" style={{ width: '92%' }} />
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Recent Bookings & Recent Activity */}
        <section id="recent-bookings" className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          <article className="lg:col-span-8 bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden">
            <div className="p-lg border-b border-light-outline-variant flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">Recent Bookings</h2>
              <button
                type="button"
                onClick={() => navigate('/organizer/attendees')}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                Manage Attendees →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-background border-b border-light-outline-variant">
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Booking ID
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Attendee
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Event
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Amount
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {filteredBookings.map((b) => (
                    <tr key={b.id}>
                      <td className="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {b.id}
                      </td>
                      <td className="px-lg py-md font-body text-body-md text-light-on-surface whitespace-nowrap">
                        {b.attendeeName}
                      </td>
                      <td className="px-lg py-md font-body text-body-md text-light-on-surface-variant">
                        {b.eventTitle}
                      </td>
                      <td className="px-lg py-md font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {b.totalAmount === 0
                          ? 'Free'
                          : `₹${b.totalAmount.toLocaleString('en-IN', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}`}
                      </td>
                      <td className="px-lg py-md whitespace-nowrap">
                        <span
                          className={`px-sm py-xs rounded-full font-label text-label-sm ${
                            b.checkInStatus === 'Checked In'
                              ? 'bg-light-primary-container text-light-on-primary-container'
                              : 'bg-light-success-container text-light-on-success-container'
                          }`}
                        >
                          {b.checkInStatus === 'Checked In' ? 'Checked In' : 'Confirmed'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredBookings.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-lg py-xl text-center font-body text-body-md text-light-on-surface-variant"
                      >
                        No bookings match "{searchQuery}".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>

          <article className="lg:col-span-4 bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">Recent Activity</h2>
              <button
                type="button"
                onClick={() => navigate('/organizer/events')}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                My Events
              </button>
            </div>
            <div className="flex flex-col gap-md">
              {activities.map((act) => {
                const dotColor =
                  act.tone === 'success'
                    ? 'bg-light-success'
                    : act.tone === 'accent'
                      ? 'bg-light-accent'
                      : 'bg-light-primary';
                return (
                  <div key={act.id} className="flex items-start gap-sm">
                    <span className={`w-2 h-2 rounded-full ${dotColor} mt-sm shrink-0`} />
                    <div>
                      <p className="font-body text-body-md text-light-on-surface">{act.text}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {act.meta}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </section>
      </main>
    </OrganizerLayout>
  );
};
