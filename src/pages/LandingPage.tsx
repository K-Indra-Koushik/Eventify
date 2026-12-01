import React, { useState } from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { ResilientImage } from '../components/ResilientImage';
import { useEventify } from '../context/EventifyContext';
import { CATEGORY_LIST, IMAGES, TESTIMONIALS } from '../data/seedData';

export const LandingPage: React.FC = () => {
  const {
    events,
    navigate,
    savedEventIds,
    toggleSaveEvent,
    setExploreFilters,
    showToast,
  } = useEventify();

  const [heroQuery, setHeroQuery] = useState('');
  const [heroCity, setHeroCity] = useState('Bengaluru');
  const [heroDate, setHeroDate] = useState('This Weekend');
  const [activeCategory, setActiveCategory] = useState<string>('Music');
  const [upcomingCity, setUpcomingCity] = useState('Bengaluru');

  const publishedEvents = events.filter((e) => e.status === 'published');
  const featuredEvents = publishedEvents.filter((e) => e.isFeatured).slice(0, 3);
  const trendingEvents = publishedEvents.filter((e) => e.isTrending).slice(0, 3);
  const upcomingNearEvents = publishedEvents
    .filter((e) => e.isUpcomingNear || e.city === upcomingCity)
    .slice(0, 2);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const dateBucket =
      heroDate === 'This Weekend' || heroDate === 'Today'
        ? 'weekend'
        : heroDate === 'This Month'
          ? 'month'
          : 'all';
    const cityFilter = heroCity === 'Delhi NCR' ? 'Delhi' : heroCity;
    setExploreFilters({
      query: heroQuery.trim(),
      city: cityFilter,
      dateBucket,
      price: 'all',
      category: 'all',
      sort: 'popular',
    });
    showToast(
      heroQuery.trim()
        ? `Searching "${heroQuery.trim()}" in ${heroCity}`
        : `Exploring events in ${heroCity}`
    );
    navigate('/explore');
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    setExploreFilters((prev) => ({
      ...prev,
      category,
    }));
    showToast(`Filtered discovery by ${category}`);
  };

  return (
    <PublicLayout activeNav="home">
      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-[1280px] mx-auto px-md md:px-lg py-xl md:py-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
              {/* Hero Copy & Search */}
              <div className="lg:col-span-7 flex flex-col gap-lg">
                <div className="inline-flex items-center gap-sm self-start px-md py-xs rounded-full bg-light-primary-container text-light-on-primary-container">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    auto_awesome
                  </span>
                  <span className="font-label text-label-md">
                    2,400+ live events across 18 Indian cities
                  </span>
                </div>

                <div className="flex flex-col gap-md">
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                    Discover Experiences. Create Memories.
                  </h1>
                  <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                    Find and book the events that bring people together.
                  </p>
                </div>

                {/* Prominent Event Search Bar */}
                <form
                  onSubmit={handleHeroSearch}
                  className="bg-light-background border border-light-outline-variant rounded-lg p-sm shadow-sm"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-sm items-center">
                    <div className="md:col-span-5 relative flex items-center bg-light-surface rounded-md border border-light-outline-variant px-md py-sm">
                      <span
                        className="material-symbols-outlined text-[20px] text-light-on-surface-variant mr-sm shrink-0"
                        aria-hidden="true"
                      >
                        search
                      </span>
                      <input
                        type="search"
                        aria-label="Event name or artist"
                        value={heroQuery}
                        onChange={(e) => setHeroQuery(e.target.value)}
                        placeholder="Search events, artists..."
                        className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                      />
                    </div>

                    <div className="md:col-span-3 relative flex items-center bg-light-surface rounded-md border border-light-outline-variant px-md py-sm">
                      <span
                        className="material-symbols-outlined text-[20px] text-light-on-surface-variant mr-sm shrink-0"
                        aria-hidden="true"
                      >
                        location_on
                      </span>
                      <select
                        aria-label="Location"
                        value={heroCity}
                        onChange={(e) => setHeroCity(e.target.value)}
                        className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface focus:outline-none focus:ring-0"
                      >
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Delhi NCR">Delhi NCR</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Pune">Pune</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 relative flex items-center bg-light-surface rounded-md border border-light-outline-variant px-md py-sm">
                      <span
                        className="material-symbols-outlined text-[18px] text-light-on-surface-variant mr-xs shrink-0"
                        aria-hidden="true"
                      >
                        calendar_today
                      </span>
                      <select
                        aria-label="Date"
                        value={heroDate}
                        onChange={(e) => setHeroDate(e.target.value)}
                        className="w-full bg-transparent border-0 p-0 text-body-md text-light-on-surface focus:outline-none focus:ring-0"
                      >
                        <option>This Weekend</option>
                        <option>Today</option>
                        <option>This Month</option>
                        <option>Any Date</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center px-md py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity whitespace-nowrap"
                      >
                        Search
                      </button>
                    </div>
                  </div>
                </form>

                {/* Quick Trust Stats */}
                <div className="flex flex-wrap items-center gap-lg pt-xs text-light-on-surface-variant">
                  <div className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-[18px] text-light-success" aria-hidden="true">
                      verified
                    </span>
                    <span className="font-body text-body-sm">Instant QR-code tickets</span>
                  </div>
                  <div className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                      payments
                    </span>
                    <span className="font-body text-body-sm">UPI, Cards &amp; Net Banking</span>
                  </div>
                  <div className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-[18px] text-light-accent" aria-hidden="true">
                      bolt
                    </span>
                    <span className="font-body text-body-sm">Zero-friction check-in</span>
                  </div>
                </div>
              </div>

              {/* Hero Visual */}
              <div className="lg:col-span-5 relative">
                <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md bg-light-surface-container">
                  <ResilientImage
                    src={IMAGES.heroFestival}
                    alt="Crowd enjoying an outdoor live music and cultural festival at dusk"
                    className="w-full aspect-[4/3] object-cover"
                    fallbackIcon="festival"
                    fallbackLabel="Echoes of Earth Festival"
                  />
                </div>

                {/* Floating Highlight Card */}
                <button
                  type="button"
                  onClick={() => navigate('/events/evt-echoes-earth')}
                  className="w-full sm:w-auto text-left mt-md sm:mt-0 sm:absolute sm:-bottom-lg sm:left-lg sm:right-lg bg-light-surface border border-light-outline-variant rounded-lg p-md shadow-md flex items-center justify-between gap-md hover:border-light-primary transition-colors"
                >
                  <div className="flex items-center gap-md min-w-0">
                    <div className="w-11 h-11 rounded-md bg-light-accent-container text-light-on-accent-container flex flex-col items-center justify-center shrink-0">
                      <span className="font-label text-label-sm uppercase leading-none">DEC</span>
                      <span className="font-title text-title-md tabular-nums leading-none">14</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-light-on-surface truncate">
                        Echoes of Earth Festival
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                        Embassy Riding School, Bengaluru
                      </p>
                    </div>
                  </div>
                  <span className="font-label text-label-lg text-light-primary tabular-nums shrink-0">
                    ₹2,499
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Events Section */}
        <section id="featured" className="max-w-[1280px] mx-auto px-md md:px-lg py-2xl md:py-3xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
            <div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Featured Events
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
                Handpicked conferences, concerts, and workshops happening soon.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-xs font-label text-label-lg text-light-primary hover:underline shrink-0 self-start sm:self-auto"
            >
              <span>View all events</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {featuredEvents.map((ev) => {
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
                      <div className="flex items-center gap-xs text-light-on-surface-variant">
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          calendar_today
                        </span>
                        <span className="font-body text-body-sm">{ev.dateShort}</span>
                      </div>
                      <div className="flex items-center gap-xs text-light-on-surface-variant">
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          location_on
                        </span>
                        <span className="font-body text-body-sm">{ev.venue}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-sm border-t border-light-outline-variant">
                      <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                        {ev.isFree ? 'From ₹799' : `From ₹${ev.priceFrom.toLocaleString('en-IN')}`}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        By {ev.organizer.replace(' Community', '')}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Browse by Category Section */}
        <section id="categories" className="bg-light-surface border-y border-light-outline-variant">
          <div className="max-w-[1280px] mx-auto px-md md:px-lg py-2xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
              <div>
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  Browse by Category
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
                  Explore curated experiences across seven vibrant interest areas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setExploreFilters((prev) => ({ ...prev, category: activeCategory }));
                  navigate('/explore');
                }}
                className="inline-flex items-center gap-xs font-label text-label-lg text-light-primary hover:underline self-start sm:self-auto"
              >
                <span>Explore {activeCategory}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-md">
              {CATEGORY_LIST.map((cat) => {
                const selected = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => handleCategoryClick(cat.name)}
                    className={`rounded-lg p-md flex flex-col items-center text-center gap-sm transition-colors border ${
                      selected
                        ? 'bg-light-surface border-light-primary'
                        : 'bg-light-background border-light-outline-variant hover:border-light-primary hover:bg-light-surface'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center ${
                        selected
                          ? 'bg-light-primary-container text-light-on-primary-container'
                          : 'bg-light-surface border border-light-outline-variant text-light-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {cat.icon}
                      </span>
                    </div>
                    <span className="font-label text-label-lg text-light-on-surface">{cat.name}</span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trending Events Section */}
        <section id="trending" className="max-w-[1280px] mx-auto px-md md:px-lg py-2xl md:py-3xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
            <div>
              <div className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-accent-container text-light-on-accent-container mb-xs">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  local_fire_department
                </span>
                <span className="font-label text-label-sm">Selling Fast</span>
              </div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Trending Events
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-xs font-label text-label-lg text-light-primary hover:underline shrink-0 self-start sm:self-auto"
            >
              <span>See all trending</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            {trendingEvents.map((ev) => (
              <article
                key={ev.id}
                onClick={() => navigate(`/events/${ev.id}`)}
                className="cursor-pointer group bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-transform duration-150 flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] bg-light-surface-container overflow-hidden">
                  <ResilientImage
                    src={ev.image}
                    alt={ev.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={ev.title}
                  />
                  <span className="absolute top-md left-md inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-accent-container text-light-on-accent-container font-label text-label-sm">
                    Trending
                  </span>
                </div>
                <div className="p-md flex flex-col gap-sm flex-1 justify-between">
                  <div className="flex flex-col gap-xs">
                    <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                      {ev.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {ev.dateShort} · {ev.venue}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-sm border-t border-light-outline-variant">
                    <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                      ₹{ev.priceFrom.toLocaleString('en-IN')}
                    </span>
                    <span className="font-label text-label-sm text-light-on-success-container bg-light-success-container px-sm py-xs rounded-full">
                      {ev.remainingLabel || 'Available'}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Upcoming Events Near You */}
        <section id="upcoming" className="bg-light-surface border-t border-light-outline-variant">
          <div className="max-w-[1280px] mx-auto px-md md:px-lg py-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md mb-xl">
              <div className="flex flex-wrap items-center gap-sm">
                <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface">
                  Upcoming Near You
                </h2>
                <label className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-primary-container text-light-on-primary-container cursor-pointer">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    location_on
                  </span>
                  <select
                    aria-label="Choose city"
                    value={upcomingCity}
                    onChange={(e) => {
                      setUpcomingCity(e.target.value);
                      showToast(`Showing upcoming events in ${e.target.value}`);
                    }}
                    className="bg-transparent border-0 p-0 pr-md font-headline text-headline-sm text-light-on-primary-container focus:outline-none focus:ring-0"
                  >
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi NCR</option>
                    <option value="Hyderabad">Hyderabad</option>
                  </select>
                </label>
              </div>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Updated live for this week
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {upcomingNearEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-light-background border border-light-outline-variant rounded-lg p-md flex items-center justify-between gap-md hover:border-light-primary transition-colors"
                >
                  <div className="flex items-center gap-md min-w-0">
                    <div className="w-16 h-16 rounded-md bg-light-surface border border-light-outline-variant flex flex-col items-center justify-center shrink-0">
                      <span className="font-label text-label-sm text-light-primary uppercase">
                        {ev.monthLabel}
                      </span>
                      <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                        {ev.dayLabel}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="font-label text-label-sm text-light-primary">
                        {ev.category}
                      </span>
                      <h3 className="font-title text-title-md text-light-on-surface truncate">
                        {ev.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {ev.timeShort} · {ev.venue}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-xs shrink-0">
                    {ev.isFree ? (
                      <span className="font-label text-label-lg text-light-on-success-container bg-light-success-container px-sm py-xs rounded-full tabular-nums">
                        Free
                      </span>
                    ) : (
                      <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                        ₹{ev.priceFrom.toLocaleString('en-IN')}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate(`/events/${ev.id}`)}
                      className={`px-md py-xs rounded-md font-label text-label-md whitespace-nowrap ${
                        ev.isFree
                          ? 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                          : 'bg-light-primary text-light-on-primary hover:opacity-95'
                      }`}
                    >
                      {ev.isFree ? 'Reserve' : 'Book'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Organizer Promotional Banner */}
        <section id="organizers" className="max-w-[1280px] mx-auto px-md md:px-lg py-2xl">
          <div className="bg-light-primary rounded-xl p-xl md:p-2xl text-light-on-primary grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-md">
              <span className="font-label text-label-md uppercase tracking-wider text-light-primary-container">
                For Event Organizers
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
                Host Your Next Event with Eventify.
              </h2>
              <p className="font-body text-body-lg text-light-primary-container max-w-prose">
                Launch ticketing in minutes, accept UPI and cards, track real-time revenue
                analytics, and check in guests seamlessly with our built-in QR scanner.
              </p>
              <div className="flex flex-wrap items-center gap-md pt-sm">
                <button
                  type="button"
                  onClick={() => navigate('/organizer/create')}
                  className="inline-flex items-center gap-sm px-lg py-sm min-h-11 rounded-md bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    add_circle
                  </span>
                  <span>Create an Event</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/organizer')}
                  className="inline-flex items-center gap-sm px-lg py-sm min-h-11 rounded-md border border-light-primary-container text-light-on-primary font-label text-label-lg hover:bg-light-on-primary/10 transition-colors whitespace-nowrap"
                >
                  <span>Explore Organizer Tools</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-md">
              <div className="bg-light-surface text-light-on-surface rounded-lg p-md flex flex-col gap-xs">
                <span className="material-symbols-outlined text-light-primary text-[24px]" aria-hidden="true">
                  qr_code_scanner
                </span>
                <span className="font-headline text-headline-sm tabular-nums">1.2s</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Average QR door check-in
                </span>
              </div>
              <div className="bg-light-surface text-light-on-surface rounded-lg p-md flex flex-col gap-xs">
                <span className="material-symbols-outlined text-light-success text-[24px]" aria-hidden="true">
                  account_balance_wallet
                </span>
                <span className="font-headline text-headline-sm tabular-nums">T+1</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Fast INR bank settlements
                </span>
              </div>
              <div className="bg-light-surface text-light-on-surface rounded-lg p-md flex flex-col gap-xs">
                <span className="material-symbols-outlined text-light-primary text-[24px]" aria-hidden="true">
                  insights
                </span>
                <span className="font-headline text-headline-sm tabular-nums">Live</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Real-time sales &amp; conversion
                </span>
              </div>
              <div className="bg-light-surface text-light-on-surface rounded-lg p-md flex flex-col gap-xs">
                <span className="material-symbols-outlined text-light-accent text-[24px]" aria-hidden="true">
                  confirmation_number
                </span>
                <span className="font-headline text-headline-sm tabular-nums">99.9%</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Ticket delivery uptime
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="max-w-[1280px] mx-auto px-md md:px-lg pb-3xl">
          <div className="mb-xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Community Stories
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
              Trusted by thousands of attendees and festival teams across India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col justify-between gap-lg h-full"
              >
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {t.quote}
                </p>
                <div className="flex items-center gap-md pt-md border-t border-light-outline-variant">
                  <ResilientImage
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover shrink-0"
                    fallbackIcon="person"
                  />
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface">{t.name}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </PublicLayout>
  );
};
