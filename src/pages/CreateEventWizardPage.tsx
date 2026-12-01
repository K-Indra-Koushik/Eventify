import React, { useState } from 'react';
import { OrganizerLayout } from '../components/OrganizerLayout';
import { ResilientImage } from '../components/ResilientImage';
import { useEventify } from '../context/EventifyContext';
import { IMAGES } from '../data/seedData';
import { EventCategory } from '../types';

const COVER_OPTIONS = [
  { label: 'event_tech_summit.jpg', url: IMAGES.techSummit },
  { label: 'event_music_indie.jpg', url: IMAGES.musicIndie },
  { label: 'event_design_workshop.jpg', url: IMAGES.designWorkshop },
  { label: 'event_business_mixer.jpg', url: IMAGES.businessMixer },
];

export const CreateEventWizardPage: React.FC = () => {
  const { createOrUpdateEvent, navigate } = useEventify();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  const [title, setTitle] = useState('India AI & SaaS Summit 2026');
  const [category, setCategory] = useState<EventCategory>('Technology');
  const [coverIndex, setCoverIndex] = useState(0);
  const [description, setDescription] = useState(
    'Join 1,500+ founders, product leaders, and AI engineers in Bengaluru for practical SaaS playbooks and networking.'
  );

  const [startDate, setStartDate] = useState('2026-12-12');
  const [startTime, setStartTime] = useState('09:30');
  const [venue, setVenue] = useState('KTPO Convention Centre');
  const [city, setCity] = useState('Bengaluru');
  const [format, setFormat] = useState('In-Person (Offline)');
  const [fullAddress, setFullAddress] = useState(
    'Plot 121, EPIP Industrial Area, Whitefield, Bengaluru 560066'
  );

  const [genPrice, setGenPrice] = useState(1999);
  const [genAlloc, setGenAlloc] = useState(1000);
  const [premPrice, setPremPrice] = useState(3999);
  const [premAlloc, setPremAlloc] = useState(350);
  const [vipPrice, setVipPrice] = useState(6999);
  const [vipAlloc, setVipAlloc] = useState(150);

  const [maxTickets, setMaxTickets] = useState(5);
  const [visibility, setVisibility] = useState('Public (Listed on Eventify)');
  const [cancellationPolicy, setCancellationPolicy] = useState(
    'Full refund up to 7 days before the event start date.'
  );

  const selectedCover = COVER_OPTIONS[coverIndex] || COVER_OPTIONS[0];
  const totalCapacity = genAlloc + premAlloc + vipAlloc;

  const handleSave = (status: 'published' | 'draft') => {
    createOrUpdateEvent({
      title,
      category,
      description,
      startDate,
      startTime,
      venue,
      city,
      format,
      fullAddress,
      image: selectedCover.url,
      genPrice,
      genAlloc,
      premPrice,
      premAlloc,
      vipPrice,
      vipAlloc,
      maxTicketsPerUser: maxTickets,
      visibility,
      cancellationPolicy,
      status,
    });
    navigate('/organizer/events');
  };

  const headerBack = (
    <button
      type="button"
      onClick={() => navigate('/organizer')}
      className="inline-flex items-center gap-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
    >
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
        arrow_back
      </span>
      <span>Back to Overview</span>
    </button>
  );

  const steps = [
    { id: 1 as const, label: 'Basic Info' },
    { id: 2 as const, label: 'Date & Venue' },
    { id: 3 as const, label: 'Tickets' },
    { id: 4 as const, label: 'Settings' },
    { id: 5 as const, label: 'Preview & Publish' },
  ];

  return (
    <OrganizerLayout active="create" headerContent={headerBack}>
      <main className="flex-1 p-md md:p-xl max-w-[960px] w-full mx-auto flex flex-col gap-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Create New Event
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-xs">
              Complete the 5 steps to configure tickets, preview, and publish your event.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleSave('draft')}
            className="px-md py-sm min-h-10 rounded-md border border-light-outline-variant bg-light-surface font-label text-label-lg text-light-on-surface hover:bg-light-surface-container self-start sm:self-auto whitespace-nowrap"
          >
            Save as Draft
          </button>
        </div>

        {/* 5-Step Stepper */}
        <nav
          aria-label="Event Creation Steps"
          className="bg-light-surface border border-light-outline-variant rounded-lg p-md"
        >
          <ol className="grid grid-cols-2 sm:grid-cols-5 gap-sm">
            {steps.map((s) => {
              const active = step === s.id;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setStep(s.id)}
                    className={`w-full flex items-center gap-xs text-left font-label text-label-md whitespace-nowrap ${
                      active ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-label-sm shrink-0 ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container text-light-on-surface-variant'
                      }`}
                    >
                      {s.id}
                    </span>
                    <span className="truncate">{s.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Step 1: Basic Information */}
        {step === 1 && (
          <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Step 1: Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">Event Name</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">Category</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as EventCategory)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                >
                  <option value="Technology">Technology</option>
                  <option value="Music">Music</option>
                  <option value="Business">Business</option>
                  <option value="Workshops">Workshops</option>
                  <option value="Arts">Arts</option>
                  <option value="Sports">Sports</option>
                  <option value="Education">Education</option>
                </select>
              </label>
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Event Cover Image
                </span>
                <button
                  type="button"
                  onClick={() => setCoverIndex((i) => (i + 1) % COVER_OPTIONS.length)}
                  className="flex items-center justify-between gap-md p-sm rounded-md bg-light-background border border-dashed border-light-outline-variant hover:border-light-primary text-left"
                >
                  <div className="flex items-center gap-md min-w-0">
                    <ResilientImage
                      src={selectedCover.url}
                      alt="Cover preview"
                      className="w-16 h-10 rounded object-cover shrink-0"
                    />
                    <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {selectedCover.label} uploaded
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-light-primary shrink-0">
                    Change
                  </span>
                </button>
              </div>
              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Short Description
                </span>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>
            </div>
            <div className="flex justify-end pt-md border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Next: Date &amp; Venue →
              </button>
            </div>
          </section>
        )}

        {/* Step 2: Date & Venue */}
        {step === 2 && (
          <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Step 2: Date &amp; Venue
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">Start Date</span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Start Time (IST)
                </span>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">Venue Name</span>
                <input
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">City</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                >
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi NCR</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Pune">Pune</option>
                </select>
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">Format</span>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                >
                  <option>In-Person (Offline)</option>
                  <option>Online Stream</option>
                  <option>Hybrid</option>
                </select>
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">Full Address</span>
                <input
                  type="text"
                  value={fullAddress}
                  onChange={(e) => setFullAddress(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                />
              </label>
            </div>
            <div className="flex justify-between pt-md border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-md py-sm min-h-10 rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Next: Configure Tickets →
              </button>
            </div>
          </section>
        )}

        {/* Step 3: Ticket Configuration */}
        {step === 3 && (
          <section
            id="tickets"
            className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md"
          >
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Step 3: Configure Tickets
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <div className="p-md rounded-lg bg-light-background border border-light-outline-variant flex flex-col gap-sm">
                <span className="font-title text-title-md text-light-on-surface">
                  General Admission
                </span>
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Price (₹)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={genPrice}
                    onChange={(e) => setGenPrice(Number(e.target.value) || 0)}
                    className="px-sm py-xs rounded bg-light-surface border border-light-outline-variant font-headline text-headline-sm text-light-primary tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Allocation
                  </span>
                  <input
                    type="number"
                    min={1}
                    value={genAlloc}
                    onChange={(e) => setGenAlloc(Number(e.target.value) || 0)}
                    className="px-sm py-xs rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-light-on-surface tabular-nums"
                  />
                </label>
              </div>

              <div className="p-md rounded-lg bg-light-background border border-light-outline-variant flex flex-col gap-sm">
                <span className="font-title text-title-md text-light-on-surface">Premium Pass</span>
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Price (₹)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={premPrice}
                    onChange={(e) => setPremPrice(Number(e.target.value) || 0)}
                    className="px-sm py-xs rounded bg-light-surface border border-light-outline-variant font-headline text-headline-sm text-light-primary tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Allocation
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={premAlloc}
                    onChange={(e) => setPremAlloc(Number(e.target.value) || 0)}
                    className="px-sm py-xs rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-light-on-surface tabular-nums"
                  />
                </label>
              </div>

              <div className="p-md rounded-lg bg-light-background border border-light-outline-variant flex flex-col gap-sm">
                <span className="font-title text-title-md text-light-on-surface">
                  VIP Lounge Pass
                </span>
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Price (₹)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={vipPrice}
                    onChange={(e) => setVipPrice(Number(e.target.value) || 0)}
                    className="px-sm py-xs rounded bg-light-surface border border-light-outline-variant font-headline text-headline-sm text-light-primary tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Allocation
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={vipAlloc}
                    onChange={(e) => setVipAlloc(Number(e.target.value) || 0)}
                    className="px-sm py-xs rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-light-on-surface tabular-nums"
                  />
                </label>
              </div>
            </div>
            <div className="flex justify-between pt-md border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-md py-sm min-h-10 rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Next: Settings →
              </button>
            </div>
          </section>
        )}

        {/* Step 4: Additional Settings */}
        {step === 4 && (
          <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Step 4: Additional Settings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Max Tickets Per User
                </span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={maxTickets}
                  onChange={(e) => setMaxTickets(Number(e.target.value) || 1)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Event Visibility
                </span>
                <select
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                >
                  <option>Public (Listed on Eventify)</option>
                  <option>Private (Invite Link Only)</option>
                </select>
              </label>
              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Cancellation Policy
                </span>
                <input
                  type="text"
                  value={cancellationPolicy}
                  onChange={(e) => setCancellationPolicy(e.target.value)}
                  className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md"
                />
              </label>
            </div>
            <div className="flex justify-between pt-md border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-md py-sm min-h-10 rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Next: Preview &amp; Publish →
              </button>
            </div>
          </section>
        )}

        {/* Step 5: Preview & Publish */}
        {step === 5 && (
          <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Step 5: Preview &amp; Publish
            </h2>
            <div className="rounded-lg border border-light-outline-variant overflow-hidden bg-light-background flex flex-col md:flex-row">
              <ResilientImage
                src={selectedCover.url}
                alt="Event preview"
                className="w-full md:w-64 h-44 object-cover shrink-0"
                fallbackLabel={title}
              />
              <div className="p-md flex flex-col justify-between gap-sm flex-1">
                <div>
                  <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container">
                    {category} · {visibility.startsWith('Public') ? 'Public' : 'Private'}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface mt-xs">{title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {startDate} · {startTime} IST · {venue}, {city}
                  </p>
                </div>
                <p className="font-label text-label-md text-light-on-surface tabular-nums">
                  3 Ticket Tiers · Starting{' '}
                  {genPrice === 0 ? 'Free' : `₹${genPrice.toLocaleString('en-IN')}`} ·{' '}
                  {totalCapacity.toLocaleString('en-IN')} Total Capacity
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-sm pt-md border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setStep(4)}
                className="px-md py-sm min-h-10 rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface"
              >
                ← Back
              </button>
              <div className="flex items-center gap-sm">
                <button
                  type="button"
                  onClick={() => handleSave('draft')}
                  className="px-md py-sm min-h-10 rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => handleSave('published')}
                  className="inline-flex items-center gap-xs px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    rocket_launch
                  </span>
                  <span>Publish Event</span>
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </OrganizerLayout>
  );
};
