import React, { useMemo, useState } from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { ResilientImage } from '../components/ResilientImage';
import { useEventify } from '../context/EventifyContext';

interface EventDetailsPageProps {
  eventId: string;
}

export const EventDetailsPage: React.FC<EventDetailsPageProps> = ({ eventId }) => {
  const {
    events,
    navigate,
    savedEventIds,
    toggleSaveEvent,
    followedOrganizers,
    toggleFollowOrganizer,
    startCheckout,
    showToast,
  } = useEventify();

  const event = useMemo(
    () => events.find((e) => e.id === eventId) || events[0],
    [events, eventId]
  );

  const [counts, setCounts] = useState<{ gen: number; prem: number; vip: number }>({
    gen: 1,
    prem: 0,
    vip: 0,
  });

  if (!event) return null;

  const isSaved = savedEventIds.includes(event.id);
  const isFollowing = followedOrganizers.includes(event.organizer);

  const genTier = event.tiers.find((t) => t.id === 'gen') || event.tiers[0];
  const premTier = event.tiers.find((t) => t.id === 'prem') || event.tiers[1];
  const vipTier = event.tiers.find((t) => t.id === 'vip') || event.tiers[2];

  const totalTickets = counts.gen + counts.prem + counts.vip;
  const subtotal =
    counts.gen * (genTier?.price ?? 0) +
    counts.prem * (premTier?.price ?? 0) +
    counts.vip * (vipTier?.price ?? 0);

  const updateQty = (tier: 'gen' | 'prem' | 'vip', delta: number) => {
    const tierObj = tier === 'gen' ? genTier : tier === 'prem' ? premTier : vipTier;
    const maxAllowed = Math.min(event.maxTicketsPerUser || 10, tierObj?.remaining || 10);
    setCounts((prev) => ({
      ...prev,
      [tier]: Math.max(0, Math.min(maxAllowed, prev[tier] + delta)),
    }));
  };

  const handleBookTickets = () => {
    if (totalTickets === 0) {
      showToast('Please select at least 1 ticket to continue');
      return;
    }
    startCheckout({
      eventId: event.id,
      counts,
      subtotal,
      totalTickets,
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast('Event link copied to clipboard');
  };

  return (
    <PublicLayout activeNav="explore">
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-md md:px-lg py-xl">
        {/* Breadcrumb & Share Row */}
        <div className="flex flex-wrap items-center justify-between gap-md mb-lg">
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Explore Events</span>
          </button>

          <div className="flex items-center gap-sm">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-xs px-md py-xs rounded-md bg-light-surface border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                share
              </span>
              <span>Share</span>
            </button>
            <button
              type="button"
              onClick={() => toggleSaveEvent(event.id, event.title)}
              className="inline-flex items-center gap-xs px-md py-xs rounded-md bg-light-surface border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container"
            >
              <span
                className="material-symbols-outlined text-[18px] text-light-accent"
                style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                aria-hidden="true"
              >
                favorite
              </span>
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Large Event Banner */}
        <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container mb-xl">
          <ResilientImage
            src={event.image}
            alt={event.imageAlt}
            className="w-full h-[260px] md:h-[400px] object-cover"
            fallbackLabel={event.title}
          />
        </div>

        {/* Main 2-Column Content + Sticky Ticket Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left Column: Event Details */}
          <div className="lg:col-span-8 flex flex-col gap-xl">
            {/* Title, Category & Key Meta */}
            <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
              <div className="flex flex-wrap items-center gap-sm">
                <span className="font-label text-label-sm px-md py-xs rounded-full bg-light-primary-container text-light-on-primary-container">
                  {event.category}
                </span>
                <span className="font-label text-label-sm px-md py-xs rounded-full bg-light-accent-container text-light-on-accent-container">
                  Selling Fast
                </span>
              </div>

              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                {event.title}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-sm">
                <div className="flex items-start gap-md">
                  <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      calendar_today
                    </span>
                  </div>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">
                      {event.dateFull}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {event.timeRange}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-md">
                  <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      location_on
                    </span>
                  </div>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">
                      {event.venue.split(',')[0]}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {event.fullAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Organizer Card */}
              <div className="flex flex-wrap items-center justify-between gap-md pt-md border-t border-light-outline-variant">
                <div className="flex items-center gap-md">
                  <div className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
                    {event.organizerInitials}
                  </div>
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface">
                      {event.organizer}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Verified Organizer · {event.organizerEventsCount} events hosted
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFollowOrganizer(event.organizer)}
                  className={`px-md py-xs rounded-md border font-label text-label-md transition-colors ${
                    isFollowing
                      ? 'bg-light-primary-container border-light-primary text-light-on-primary-container'
                      : 'border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow Organizer'}
                </button>
              </div>
            </section>

            {/* Description & Highlights */}
            <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                About This Event
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                {event.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm pt-sm">
                {event.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="flex items-center gap-sm p-sm rounded-md bg-light-background border border-light-outline-variant"
                  >
                    <span className="material-symbols-outlined text-[18px] text-light-success shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">{hl}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Speakers */}
            <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Featured Speakers
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
                {event.speakers.map((sp) => (
                  <div
                    key={sp.name}
                    className="p-md rounded-lg bg-light-background border border-light-outline-variant flex items-center gap-md"
                  >
                    <ResilientImage
                      src={sp.avatar}
                      alt={sp.name}
                      className="w-12 h-12 rounded-full object-cover shrink-0"
                      fallbackIcon="person"
                    />
                    <div className="min-w-0">
                      <p className="font-label text-label-lg text-light-on-surface truncate">
                        {sp.name}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {sp.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Event Schedule */}
            <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Event Schedule
              </h2>
              <div className="flex flex-col gap-sm">
                {event.schedule.map((slot) => (
                  <div
                    key={slot.time}
                    className="flex flex-col sm:flex-row sm:items-center gap-sm p-md rounded-md bg-light-background border border-light-outline-variant"
                  >
                    <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0 w-32">
                      {slot.time}
                    </span>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface">{slot.title}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {slot.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Venue / Location */}
            <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Venue &amp; Directions
              </h2>
              <div className="p-lg rounded-lg bg-light-surface-container border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                <div className="flex items-start gap-md">
                  <span className="material-symbols-outlined text-[24px] text-light-primary" aria-hidden="true">
                    map
                  </span>
                  <div>
                    <p className="font-title text-title-md text-light-on-surface">
                      {event.venue.split(',')[0]}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {event.fullAddress}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => showToast(`Directions ready: ${event.fullAddress}`)}
                  className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container shrink-0"
                >
                  Get Directions
                </button>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Ticket Selection Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-light-surface border border-light-outline-variant rounded-lg p-lg shadow-sm flex flex-col gap-md">
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Select Tickets
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Prices inclusive of platform access
              </p>
            </div>

            <div className="flex flex-col gap-sm">
              {[genTier, premTier, vipTier].filter(Boolean).map((tier) => {
                const qty = counts[tier.id];
                const badgeClass =
                  tier.badgeTone === 'accent'
                    ? 'text-light-on-accent-container bg-light-accent-container'
                    : tier.badgeTone === 'primary'
                      ? 'text-light-on-primary-container bg-light-primary-container'
                      : 'text-light-on-success-container bg-light-success-container';

                return (
                  <div
                    key={tier.id}
                    className="p-md rounded-lg border border-light-outline-variant bg-light-background flex flex-col gap-sm"
                  >
                    <div className="flex items-start justify-between gap-sm">
                      <div>
                        <p className="font-title text-title-md text-light-on-surface">
                          {tier.name}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {tier.description}
                        </p>
                      </div>
                      <span className="font-label text-label-lg text-light-on-surface tabular-nums shrink-0">
                        {tier.price === 0 ? 'Free' : `₹${tier.price.toLocaleString('en-IN')}`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-xs">
                      <span
                        className={`font-label text-label-sm px-sm py-xs rounded-full tabular-nums ${badgeClass}`}
                      >
                        {tier.remaining} left
                      </span>
                      <div className="inline-flex items-center gap-sm bg-light-surface border border-light-outline-variant rounded-md px-xs py-xs">
                        <button
                          type="button"
                          aria-label={`Decrease ${tier.name}`}
                          onClick={() => updateQty(tier.id, -1)}
                          className="w-7 h-7 rounded flex items-center justify-center hover:bg-light-surface-container text-light-on-surface"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-mono text-mono-md tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${tier.name}`}
                          onClick={() => updateQty(tier.id, 1)}
                          className="w-7 h-7 rounded flex items-center justify-center hover:bg-light-surface-container text-light-on-surface"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total & CTA */}
            <div className="pt-md border-t border-light-outline-variant flex flex-col gap-md">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Subtotal (<span className="tabular-nums">{totalTickets}</span>{' '}
                  {totalTickets === 1 ? 'ticket' : 'tickets'})
                </span>
                <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                  {subtotal === 0 && totalTickets > 0
                    ? 'Free'
                    : `₹${subtotal.toLocaleString('en-IN')}`}
                </span>
              </div>

              <button
                type="button"
                onClick={handleBookTickets}
                className="w-full inline-flex items-center justify-center gap-sm px-lg py-sm min-h-11 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
              >
                <span>Book Tickets</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </aside>
        </div>
      </main>
    </PublicLayout>
  );
};
