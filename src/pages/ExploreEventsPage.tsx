import React, { useMemo } from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { ResilientImage } from '../components/ResilientImage';
import { useEventify } from '../context/EventifyContext';

const CATEGORIES = ['all', 'Technology', 'Music', 'Workshops', 'Business', 'Arts', 'Sports', 'Education'];

export const ExploreEventsPage: React.FC = () => {
  const {
    events,
    navigate,
    savedEventIds,
    toggleSaveEvent,
    exploreFilters,
    setExploreFilters,
  } = useEventify();

  const publishedEvents = useMemo(
    () => events.filter((e) => e.status === 'published'),
    [events]
  );

  const filteredEvents = useMemo(() => {
    const q = exploreFilters.query.trim().toLowerCase();
    const list = publishedEvents.filter((ev) => {
      const matchQ =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        ev.organizer.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q);
      const matchCat =
        exploreFilters.category === 'all' || ev.category === exploreFilters.category;
      const matchCity = exploreFilters.city === 'all' || ev.city === exploreFilters.city;
      const matchDate =
        exploreFilters.dateBucket === 'all' || ev.dateBucket === exploreFilters.dateBucket;
      const matchPrice =
        exploreFilters.price === 'all' ||
        (exploreFilters.price === 'free' ? ev.isFree : !ev.isFree);
      return matchQ && matchCat && matchCity && matchDate && matchPrice;
    });

    if (exploreFilters.sort === 'upcoming') {
      return [...list].sort((a, b) => Number(a.dayLabel) - Number(b.dayLabel));
    }
    if (exploreFilters.sort === 'recent') {
      return [...list].reverse();
    }
    return [...list].sort((a, b) => b.soldCount - a.soldCount);
  }, [exploreFilters, publishedEvents]);

  const resetFilters = () => {
    setExploreFilters({
      query: '',
      city: 'all',
      dateBucket: 'all',
      price: 'all',
      category: 'all',
      sort: 'popular',
    });
  };

  return (
    <PublicLayout activeNav="explore">
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-md md:px-lg py-xl">
        {/* Page Header & Search */}
        <div className="flex flex-col gap-lg mb-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div>
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                Explore Events
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
                Discover concerts, tech summits, workshops, and weekend experiences across India.
              </p>
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
            </span>
          </div>

          {/* Search & Filter Toolbar */}
          <section
            id="filters"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-md shadow-sm flex flex-col gap-md"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-sm">
              {/* Search Bar */}
              <div className="md:col-span-4 relative flex items-center bg-light-background rounded-md border border-light-outline-variant px-md py-sm">
                <span
                  className="material-symbols-outlined text-[20px] text-light-on-surface-variant mr-sm shrink-0"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={exploreFilters.query}
                  onChange={(e) =>
                    setExploreFilters((prev) => ({ ...prev, query: e.target.value }))
                  }
                  placeholder="Search by event, venue, or organizer..."
                  className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                />
              </div>

              {/* Location Filter */}
              <div className="md:col-span-2 relative flex items-center bg-light-background rounded-md border border-light-outline-variant px-md py-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant mr-xs shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <select
                  aria-label="Filter by location"
                  value={exploreFilters.city}
                  onChange={(e) =>
                    setExploreFilters((prev) => ({ ...prev, city: e.target.value }))
                  }
                  className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface focus:outline-none focus:ring-0"
                >
                  <option value="all">All Cities</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi NCR</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Pune">Pune</option>
                </select>
              </div>

              {/* Date Filter */}
              <div className="md:col-span-2 relative flex items-center bg-light-background rounded-md border border-light-outline-variant px-md py-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant mr-xs shrink-0"
                  aria-hidden="true"
                >
                  calendar_today
                </span>
                <select
                  aria-label="Filter by date"
                  value={exploreFilters.dateBucket}
                  onChange={(e) =>
                    setExploreFilters((prev) => ({ ...prev, dateBucket: e.target.value }))
                  }
                  className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface focus:outline-none focus:ring-0"
                >
                  <option value="all">Any Date</option>
                  <option value="weekend">This Weekend</option>
                  <option value="month">This Month</option>
                </select>
              </div>

              {/* Price Filter */}
              <div className="md:col-span-2 relative flex items-center bg-light-background rounded-md border border-light-outline-variant px-md py-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant mr-xs shrink-0"
                  aria-hidden="true"
                >
                  payments
                </span>
                <select
                  aria-label="Filter by price"
                  value={exploreFilters.price}
                  onChange={(e) =>
                    setExploreFilters((prev) => ({ ...prev, price: e.target.value }))
                  }
                  className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface focus:outline-none focus:ring-0"
                >
                  <option value="all">All Prices</option>
                  <option value="free">Free</option>
                  <option value="paid">Paid</option>
                </select>
              </div>

              {/* Sort */}
              <div className="md:col-span-2 relative flex items-center bg-light-background rounded-md border border-light-outline-variant px-md py-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant mr-xs shrink-0"
                  aria-hidden="true"
                >
                  sort
                </span>
                <select
                  aria-label="Sort events"
                  value={exploreFilters.sort}
                  onChange={(e) =>
                    setExploreFilters((prev) => ({ ...prev, sort: e.target.value }))
                  }
                  className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface focus:outline-none focus:ring-0"
                >
                  <option value="popular">Popular</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="recent">Recently Added</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-sm pt-sm border-t border-light-outline-variant">
              <span className="font-label text-label-md text-light-on-surface-variant mr-xs">
                Category:
              </span>
              {CATEGORIES.map((cat) => {
                const active = exploreFilters.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setExploreFilters((prev) => ({ ...prev, category: cat }))}
                    className={`px-md py-xs rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                    }`}
                  >
                    {cat === 'all' ? 'All' : cat}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Event Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {filteredEvents.map((ev) => {
              const isSaved = savedEventIds.includes(ev.id);
              return (
                <article
                  key={ev.id}
                  className="group bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md flex flex-col h-full"
                >
                  <div className="relative aspect-[16/10] bg-light-surface-container overflow-hidden">
                    <button
                      type="button"
                      onClick={() => navigate(`/events/${ev.id}`)}
                      className="block w-full h-full text-left"
                    >
                      <ResilientImage
                        src={ev.image}
                        alt={ev.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackLabel={ev.title}
                      />
                    </button>
                    <span className="absolute top-md left-md inline-flex items-center px-sm py-xs rounded-full bg-light-surface text-light-on-surface font-label text-label-sm shadow-sm">
                      {ev.category}
                    </span>
                    <button
                      type="button"
                      aria-label={`Save ${ev.title}`}
                      aria-pressed={isSaved}
                      onClick={() => toggleSaveEvent(ev.id, ev.title)}
                      className={`absolute top-md right-md w-9 h-9 rounded-full bg-light-surface flex items-center justify-center shadow-sm hover:text-light-accent transition-colors ${
                        isSaved ? 'text-light-accent' : 'text-light-on-surface-variant'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                        aria-hidden="true"
                      >
                        favorite
                      </span>
                    </button>
                  </div>

                  <div className="p-md flex flex-col gap-sm flex-1 justify-between">
                    <div className="flex flex-col gap-xs">
                      <button
                        type="button"
                        onClick={() => navigate(`/events/${ev.id}`)}
                        className="text-left font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors"
                      >
                        {ev.title}
                      </button>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {ev.dateShort}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {ev.venue}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-sm border-t border-light-outline-variant">
                      {ev.isFree ? (
                        <span className="font-label text-label-lg text-light-on-success-container bg-light-success-container px-sm py-xs rounded-full">
                          Free
                        </span>
                      ) : (
                        <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                          From ₹{ev.priceFrom.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        By {ev.organizer.replace(' Community', '')}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-2xl text-center flex flex-col items-center gap-md mt-lg">
            <div className="w-12 h-12 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface-variant">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                event_busy
              </span>
            </div>
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              No matching events found
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Try clearing one of your city, category, or price filters to see more events.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>
    </PublicLayout>
  );
};
