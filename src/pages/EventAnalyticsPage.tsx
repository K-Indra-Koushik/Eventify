import React from 'react';
import { OrganizerLayout } from '../components/OrganizerLayout';
import { useEventify } from '../context/EventifyContext';

export const EventAnalyticsPage: React.FC = () => {
  const { bookings, navigate, downloadCsv } = useEventify();

  const extraBookings = Math.max(0, bookings.length - 6);
  const totalSales = 4820 + extraBookings * 2;
  const netRevenue =
    3842500 +
    bookings
      .filter((b) => b.createdAt > 1765500000000)
      .reduce((acc, b) => acc + b.subtotal, 0);

  const handleDownloadReport = () => {
    downloadCsv('eventify-analytics-report.csv', [
      ['Metric', 'Value'],
      ['Total Ticket Sales', String(totalSales)],
      ['Net Revenue (INR)', `₹${netRevenue.toLocaleString('en-IN')}`],
      ['Conversion Rate', '6.8%'],
      ['Average Order Value (INR)', '₹2,480'],
      ['Bengaluru Share', '52%'],
      ['Mumbai Share', '24%'],
      ['Delhi NCR Share', '15%'],
    ]);
  };

  const headerBack = (
    <button
      type="button"
      onClick={() => navigate('/organizer/scanner')}
      className="inline-flex items-center gap-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
    >
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
        arrow_back
      </span>
      <span>Back to QR Scanner</span>
    </button>
  );

  return (
    <OrganizerLayout active="analytics" headerContent={headerBack}>
      <main className="flex-1 p-md md:p-xl max-w-[1280px] w-full flex flex-col gap-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Event Analytics &amp; Payouts
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
              Track ticket conversion, revenue trends, attendee demographics, and INR settlements.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadReport}
            className="inline-flex items-center gap-xs px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 self-start sm:self-auto whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            <span>Download Report</span>
          </button>
        </div>

        {/* 4 Analytics KPIs */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          <article className="bg-light-surface border border-light-outline-variant rounded-lg p-lg hover:border-light-primary/40 hover:shadow-sm transition-all min-w-0">
            <p className="font-label text-label-md text-light-on-surface-variant">
              Total Ticket Sales
            </p>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-xs">
              {totalSales.toLocaleString('en-IN')}
            </p>
          </article>
          <article className="bg-light-surface border border-light-outline-variant rounded-lg p-lg hover:border-light-primary/40 hover:shadow-sm transition-all min-w-0">
            <p className="font-label text-label-md text-light-on-surface-variant">Net Revenue</p>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-xs">
              ₹{netRevenue.toLocaleString('en-IN')}
            </p>
          </article>
          <article className="bg-light-surface border border-light-outline-variant rounded-lg p-lg hover:border-light-primary/40 hover:shadow-sm transition-all min-w-0">
            <p className="font-label text-label-md text-light-on-surface-variant">
              Conversion Rate
            </p>
            <p className="font-headline text-headline-md text-light-primary tabular-nums mt-xs">
              6.8%
            </p>
          </article>
          <article className="bg-light-surface border border-light-outline-variant rounded-lg p-lg hover:border-light-primary/40 hover:shadow-sm transition-all min-w-0">
            <p className="font-label text-label-md text-light-on-surface-variant">
              Avg. Order Value
            </p>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-xs">
              ₹2,480
            </p>
          </article>
        </section>

        {/* Demographics & Daily Bookings */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          <article className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Daily Booking Velocity
              </h2>
              <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container">
                Last 7 Days
              </span>
            </div>
            <svg viewBox="0 0 560 190" className="w-full h-48" role="img" aria-label="Daily booking bar chart">
              <line x1="20" y1="160" x2="530" y2="160" stroke="#E8EAF0" strokeWidth="1" />
              <line x1="20" y1="110" x2="530" y2="110" stroke="#E8EAF0" strokeWidth="1" strokeDasharray="4" />
              <line x1="20" y1="60" x2="530" y2="60" stroke="#E8EAF0" strokeWidth="1" strokeDasharray="4" />
              <rect x="30" y="90" width="44" height="70" rx="6" fill="#E4DFFF" />
              <rect x="100" y="65" width="44" height="95" rx="6" fill="#E4DFFF" />
              <rect x="170" y="50" width="44" height="110" rx="6" fill="#8067F5" />
              <rect x="240" y="75" width="44" height="85" rx="6" fill="#E4DFFF" />
              <rect x="310" y="35" width="44" height="125" rx="6" fill="#5B4BDB" />
              <rect x="380" y="25" width="44" height="135" rx="6" fill="#5B4BDB" />
              <rect x="450" y="45" width="44" height="115" rx="6" fill="#FF765E" />
              <text x="42" y="83" fontSize="10" fill="#434659">140</text>
              <text x="112" y="58" fontSize="10" fill="#434659">190</text>
              <text x="182" y="43" fontSize="10" fill="#434659">220</text>
              <text x="252" y="68" fontSize="10" fill="#434659">170</text>
              <text x="322" y="28" fontSize="10" fill="#434659">250</text>
              <text x="392" y="18" fontSize="10" fill="#434659">270</text>
              <text x="462" y="38" fontSize="10" fill="#434659">230</text>
              <text x="40" y="180" fontSize="11" fill="#434659">Mon</text>
              <text x="110" y="180" fontSize="11" fill="#434659">Tue</text>
              <text x="180" y="180" fontSize="11" fill="#434659">Wed</text>
              <text x="250" y="180" fontSize="11" fill="#434659">Thu</text>
              <text x="320" y="180" fontSize="11" fill="#434659">Fri</text>
              <text x="390" y="180" fontSize="11" fill="#434659">Sat</text>
              <text x="460" y="180" fontSize="11" fill="#434659">Sun</text>
            </svg>
          </article>

          <article
            id="payouts"
            className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md justify-between"
          >
            <div className="flex flex-col gap-md">
              <h2 className="font-title text-title-lg text-light-on-surface">Attendee Cities</h2>
              <div className="flex flex-col gap-sm">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md">Bengaluru</span>
                  <span className="font-mono text-mono-md tabular-nums">52%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container">
                  <div className="h-full bg-light-primary rounded-full" style={{ width: '52%' }} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md">Mumbai</span>
                  <span className="font-mono text-mono-md tabular-nums">24%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container">
                  <div className="h-full bg-light-secondary rounded-full" style={{ width: '24%' }} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md">Delhi NCR</span>
                  <span className="font-mono text-mono-md tabular-nums">15%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container">
                  <div className="h-full bg-light-accent rounded-full" style={{ width: '15%' }} />
                </div>
              </div>
            </div>

            <div className="pt-md border-t border-light-outline-variant flex items-center justify-between">
              <div>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  Next T+1 Settlement
                </p>
                <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  HDFC Bank •••• 4821
                </p>
              </div>
              <span className="font-label text-label-md text-light-success tabular-nums">
                ₹4,82,000 Scheduled
              </span>
            </div>
          </article>
        </section>
      </main>
    </OrganizerLayout>
  );
};
