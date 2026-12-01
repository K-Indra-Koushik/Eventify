import React, { useMemo, useState } from 'react';
import { OrganizerLayout } from '../components/OrganizerLayout';
import { useEventify } from '../context/EventifyContext';

export const OrganizerMyEventsPage: React.FC = () => {
  const { events, navigate } = useEventify();
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft' | 'completed'>(
    'all'
  );

  const filteredEvents = useMemo(() => {
    if (statusFilter === 'all') return events;
    return events.filter((e) => e.status === statusFilter);
  }, [events, statusFilter]);

  const headerBack = (
    <button
      type="button"
      onClick={() => navigate('/organizer')}
      className="inline-flex items-center gap-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
    >
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
        arrow_back
      </span>
      <span>Overview</span>
    </button>
  );

  return (
    <OrganizerLayout active="events" headerContent={headerBack}>
      <main className="flex-1 p-md md:p-xl max-w-[1280px] w-full flex flex-col gap-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">My Events</h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
              Manage published events, jump to attendee lists, or launch QR check-in.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/organizer/create')}
            className="inline-flex items-center gap-xs px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 self-start sm:self-auto whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Create Event</span>
          </button>
        </div>

        {/* Status Tabs */}
        <div className="flex flex-wrap items-center gap-sm border-b border-light-outline-variant">
          {[
            { id: 'all', label: 'All Events' },
            { id: 'published', label: 'Published' },
            { id: 'draft', label: 'Drafts' },
            { id: 'completed', label: 'Completed' },
          ].map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id as typeof statusFilter)}
                className={`px-md py-sm font-label text-label-lg whitespace-nowrap ${
                  active
                    ? 'text-light-primary border-b-2 border-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Events Table */}
        <section className="bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden">
          {filteredEvents.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-background border-b border-light-outline-variant">
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Event Name
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Date
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Tickets Sold
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Revenue
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Status
                    </th>
                    <th className="px-lg py-sm font-label text-label-md text-light-on-surface-variant">
                      Workflow Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {filteredEvents.map((ev) => (
                    <tr key={ev.id}>
                      <td className="px-lg py-md font-title text-title-md text-light-on-surface">
                        <button
                          type="button"
                          onClick={() => navigate(`/events/${ev.id}`)}
                          className="text-left hover:text-light-primary transition-colors"
                        >
                          {ev.title}
                        </button>
                      </td>
                      <td className="px-lg py-md font-body text-body-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                        {ev.dateFull.replace(/^[A-Za-z]+,\s*/, '')}
                      </td>
                      <td className="px-lg py-md font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {ev.soldCount.toLocaleString('en-IN')} / {ev.capacity.toLocaleString('en-IN')}
                      </td>
                      <td className="px-lg py-md font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                        ₹{ev.revenue.toLocaleString('en-IN')}
                      </td>
                      <td className="px-lg py-md whitespace-nowrap">
                        <span
                          className={`px-sm py-xs rounded-full font-label text-label-sm ${
                            ev.status === 'published'
                              ? 'bg-light-success-container text-light-on-success-container'
                              : ev.status === 'draft'
                                ? 'bg-light-warning-container text-light-on-warning-container'
                                : 'bg-light-surface-container text-light-on-surface-variant'
                          }`}
                        >
                          {ev.status === 'published'
                            ? 'Published'
                            : ev.status === 'draft'
                              ? 'Draft'
                              : 'Completed'}
                        </span>
                      </td>
                      <td className="px-lg py-md">
                        {ev.status === 'draft' ? (
                          <button
                            type="button"
                            onClick={() => navigate('/organizer/create')}
                            className="px-sm py-xs rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container whitespace-nowrap"
                          >
                            Continue Setup
                          </button>
                        ) : (
                          <div className="flex flex-wrap items-center gap-xs">
                            <button
                              type="button"
                              onClick={() => navigate('/organizer/attendees')}
                              className="px-sm py-xs rounded bg-light-surface-container font-label text-label-sm text-light-on-surface hover:bg-light-primary-container whitespace-nowrap"
                            >
                              Attendees
                            </button>
                            <button
                              type="button"
                              onClick={() => navigate('/organizer/scanner')}
                              className="px-sm py-xs rounded bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap"
                            >
                              QR Check-in
                            </button>
                            <button
                              type="button"
                              onClick={() => navigate('/organizer/analytics')}
                              className="px-sm py-xs rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container whitespace-nowrap"
                            >
                              Analytics
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-2xl text-center flex flex-col items-center gap-md">
              <span className="material-symbols-outlined text-[32px] text-light-on-surface-variant" aria-hidden="true">
                event_note
              </span>
              <p className="font-title text-title-md text-light-on-surface">
                No {statusFilter} events yet
              </p>
              <button
                type="button"
                onClick={() => navigate('/organizer/create')}
                className="px-lg py-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Create Event
              </button>
            </div>
          )}
        </section>
      </main>
    </OrganizerLayout>
  );
};
