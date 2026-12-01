import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  IMAGES,
  INITIAL_ACTIVITIES,
  INITIAL_BOOKINGS,
  INITIAL_EVENTS,
} from '../data/seedData';
import {
  ActivityItem,
  BookingRecord,
  CheckoutDraft,
  EventCategory,
  EventItem,
  UserSession,
} from '../types';

export interface ExploreFilters {
  query: string;
  city: string;
  dateBucket: string;
  price: string;
  category: string;
  sort: string;
}

interface EventifyContextValue {
  path: string;
  navigate: (to: string) => void;
  events: EventItem[];
  bookings: BookingRecord[];
  activities: ActivityItem[];
  savedEventIds: string[];
  followedOrganizers: string[];
  checkoutDraft: CheckoutDraft | null;
  exploreFilters: ExploreFilters;
  setExploreFilters: React.Dispatch<React.SetStateAction<ExploreFilters>>;
  user: UserSession;
  authModal: 'login' | 'signup' | null;
  openAuthModal: (mode: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  signInAs: (role: 'attendee' | 'organizer', name?: string, email?: string) => void;
  signOut: () => void;
  toggleSaveEvent: (eventId: string, title: string) => void;
  toggleFollowOrganizer: (organizer: string) => void;
  startCheckout: (draft: CheckoutDraft) => void;
  completeBooking: (payload: {
    attendeeName: string;
    attendeeEmail: string;
    attendeePhone: string;
    paymentMethod: BookingRecord['paymentMethod'];
  }) => BookingRecord | null;
  checkInBooking: (
    bookingId: string,
    gate?: string
  ) => { status: 'valid' | 'duplicate' | 'invalid'; booking?: BookingRecord };
  createOrUpdateEvent: (input: {
    id?: string;
    title: string;
    category: EventCategory;
    description: string;
    startDate: string;
    startTime: string;
    venue: string;
    city: string;
    format: string;
    fullAddress: string;
    image: string;
    genPrice: number;
    genAlloc: number;
    premPrice: number;
    premAlloc: number;
    vipPrice: number;
    vipAlloc: number;
    maxTicketsPerUser: number;
    visibility: string;
    cancellationPolicy: string;
    status: 'published' | 'draft';
  }) => EventItem;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  downloadTicketPass: (booking: BookingRecord) => void;
  downloadCalendarIcs: (booking: BookingRecord) => void;
  downloadCsv: (filename: string, rows: string[][]) => void;
}

const EventifyContext = createContext<EventifyContextValue | null>(null);

const STORAGE_KEY = 'eventify_state_v1';

const DEFAULT_USER: UserSession = {
  loggedIn: true,
  role: 'attendee',
  name: 'Aarav Mehta',
  initials: 'AM',
  email: 'aarav.mehta@example.in',
  orgName: 'SaaSBoomi Org',
  avatar: IMAGES.avatarRohan,
};

export const EventifyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => window.location.pathname || '/');
  const [events, setEvents] = useState<EventItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.events) && parsed.events.length > 0) return parsed.events;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_EVENTS;
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.bookings) && parsed.bookings.length > 0) return parsed.bookings;
      }
    } catch {
      // ignore
    }
    return INITIAL_BOOKINGS;
  });

  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);

  const [savedEventIds, setSavedEventIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.savedEventIds)) return parsed.savedEventIds;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [followedOrganizers, setFollowedOrganizers] = useState<string[]>([]);
  const [checkoutDraft, setCheckoutDraft] = useState<CheckoutDraft | null>(null);
  const [exploreFilters, setExploreFilters] = useState<ExploreFilters>({
    query: '',
    city: 'all',
    dateBucket: 'all',
    price: 'all',
    category: 'all',
    sort: 'popular',
  });

  const [user, setUser] = useState<UserSession>(DEFAULT_USER);
  const [authModal, setAuthModal] = useState<'login' | 'signup' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ events, bookings, savedEventIds })
      );
    } catch {
      // ignore quota errors
    }
  }, [events, bookings, savedEventIds]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback((to: string) => {
    const [cleanPath, hash] = to.split('#');
    const target = cleanPath || '/';
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', to);
    }
    setPath(target);
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const openAuthModal = useCallback((mode: 'login' | 'signup') => {
    setAuthModal(mode);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModal(null);
  }, []);

  const signInAs = useCallback(
    (role: 'attendee' | 'organizer', name?: string, email?: string) => {
      const resolvedName =
        name?.trim() || (role === 'organizer' ? 'Rohan Kulkarni' : 'Aarav Mehta');
      const resolvedEmail =
        email?.trim() ||
        (role === 'organizer' ? 'rohan@saasboomi.org' : 'aarav.mehta@example.in');
      const initials = resolvedName
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || '')
        .join('');
      setUser({
        loggedIn: true,
        role,
        name: resolvedName,
        initials: initials || 'EV',
        email: resolvedEmail,
        orgName: 'SaaSBoomi Org',
        avatar: IMAGES.avatarRohan,
      });
      setAuthModal(null);
      showToast(`Signed in as ${resolvedName} (${role === 'organizer' ? 'Organizer' : 'Attendee'})`);
      if (role === 'organizer') {
        navigate('/organizer');
      }
    },
    [navigate, showToast]
  );

  const signOut = useCallback(() => {
    setUser((prev) => ({ ...prev, loggedIn: false }));
    showToast('Signed out of Eventify');
  }, [showToast]);

  const toggleSaveEvent = useCallback(
    (eventId: string, title: string) => {
      setSavedEventIds((prev) => {
        const exists = prev.includes(eventId);
        showToast(exists ? `Removed "${title}" from favourites` : `Saved "${title}" to favourites`);
        return exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      });
    },
    [showToast]
  );

  const toggleFollowOrganizer = useCallback(
    (organizer: string) => {
      setFollowedOrganizers((prev) => {
        const exists = prev.includes(organizer);
        showToast(exists ? `Unfollowed ${organizer}` : `Following ${organizer}`);
        return exists ? prev.filter((o) => o !== organizer) : [...prev, organizer];
      });
    },
    [showToast]
  );

  const startCheckout = useCallback(
    (draft: CheckoutDraft) => {
      setCheckoutDraft(draft);
      navigate(`/booking/${draft.eventId}`);
    },
    [navigate]
  );

  const completeBooking = useCallback(
    (payload: {
      attendeeName: string;
      attendeeEmail: string;
      attendeePhone: string;
      paymentMethod: BookingRecord['paymentMethod'];
    }) => {
      const draft = checkoutDraft;
      const ev = events.find((e) => e.id === (draft?.eventId || 'evt-ai-saas-2026')) || events[0];
      if (!ev) return null;

      const counts = draft?.counts || { gen: 2, prem: 0, vip: 0 };
      const totalTickets = counts.gen + counts.prem + counts.vip;
      if (totalTickets <= 0) return null;

      const genTier = ev.tiers.find((t) => t.id === 'gen');
      const premTier = ev.tiers.find((t) => t.id === 'prem');
      const vipTier = ev.tiers.find((t) => t.id === 'vip');

      const subtotal =
        counts.gen * (genTier?.price ?? 0) +
        counts.prem * (premTier?.price ?? 0) +
        counts.vip * (vipTier?.price ?? 0);
      const fee = subtotal > 0 ? totalTickets * 60 : 0;
      const gst = subtotal > 0 ? Number((fee * 0.18).toFixed(2)) : 0;
      const totalAmount = Number((subtotal + fee + gst).toFixed(2));

      const parts: string[] = [];
      if (counts.gen > 0) parts.push(`${genTier?.name || 'General'} (×${counts.gen})`);
      if (counts.prem > 0) parts.push(`${premTier?.name || 'Premium'} (×${counts.prem})`);
      if (counts.vip > 0) parts.push(`${vipTier?.name || 'VIP'} (×${counts.vip})`);

      const primaryTier: BookingRecord['primaryTier'] =
        counts.vip > 0 ? 'VIP' : counts.prem > 0 ? 'Premium' : 'General';

      const codeNum = Math.floor(8500 + Math.random() * 1400);
      const bookingId = `EVT-2026-${codeNum}`;

      const newBooking: BookingRecord = {
        id: bookingId,
        eventId: ev.id,
        eventTitle: ev.title,
        eventDateLine: `${ev.dateShort} · ${ev.venue}`,
        eventShortDate: `${ev.dayLabel} ${ev.monthLabel[0] + ev.monthLabel.slice(1).toLowerCase()} · ${ev.timeShort.replace(' IST', '')}`,
        eventVenueShort: ev.venue,
        attendeeName: payload.attendeeName.trim(),
        attendeeEmail: payload.attendeeEmail.trim(),
        attendeePhone: payload.attendeePhone.trim(),
        ticketSummary: parts.join(', '),
        primaryTier,
        ticketCount: totalTickets,
        subtotal,
        fee,
        gst,
        totalAmount,
        paymentMethod: subtotal === 0 ? 'Free' : payload.paymentMethod,
        status: 'Confirmed',
        checkInStatus: 'Pending',
        bucket: 'upcoming',
        createdAt: Date.now(),
      };

      setBookings((prev) => [newBooking, ...prev]);

      setEvents((prev) =>
        prev.map((item) => {
          if (item.id !== ev.id) return item;
          return {
            ...item,
            soldCount: item.soldCount + totalTickets,
            revenue: item.revenue + subtotal,
            tiers: item.tiers.map((tier) => {
              const delta =
                tier.id === 'gen' ? counts.gen : tier.id === 'prem' ? counts.prem : counts.vip;
              return {
                ...tier,
                remaining: Math.max(0, tier.remaining - delta),
                sold: tier.sold + delta,
              };
            }),
          };
        })
      );

      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          text: `${totalTickets} ticket${totalTickets > 1 ? 's' : ''} booked by ${newBooking.attendeeName}`,
          meta: `Just now · ${newBooking.paymentMethod} Settlement`,
          tone: 'success',
        },
        ...prev.slice(0, 5),
      ]);

      setCheckoutDraft(null);
      return newBooking;
    },
    [checkoutDraft, events]
  );

  const checkInBooking = useCallback(
    (bookingId: string, gate = 'Gate A') => {
      const normalized = bookingId.trim().toUpperCase();
      const target = bookings.find((b) => b.id.toUpperCase() === normalized);
      if (!target) {
        return { status: 'invalid' as const };
      }
      if (target.checkInStatus === 'Checked In') {
        return { status: 'duplicate' as const, booking: target };
      }

      const nowTime = new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      });

      const updated: BookingRecord = {
        ...target,
        status: 'Checked In',
        checkInStatus: 'Checked In',
        checkInTime: nowTime,
        gate,
      };

      setBookings((prev) => prev.map((b) => (b.id === target.id ? updated : b)));
      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          text: `${updated.attendeeName} checked in at ${gate}`,
          meta: `Just now · ${updated.id}`,
          tone: 'primary',
        },
        ...prev.slice(0, 5),
      ]);
      showToast(`${updated.attendeeName} checked in successfully`);
      return { status: 'valid' as const, booking: updated };
    },
    [bookings, showToast]
  );

  const createOrUpdateEvent = useCallback(
    (input: {
      id?: string;
      title: string;
      category: EventCategory;
      description: string;
      startDate: string;
      startTime: string;
      venue: string;
      city: string;
      format: string;
      fullAddress: string;
      image: string;
      genPrice: number;
      genAlloc: number;
      premPrice: number;
      premAlloc: number;
      vipPrice: number;
      vipAlloc: number;
      maxTicketsPerUser: number;
      visibility: string;
      cancellationPolicy: string;
      status: 'published' | 'draft';
    }) => {
      const parsedDate = input.startDate ? new Date(`${input.startDate}T12:00:00`) : new Date();
      const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      const monthLabel = monthNames[parsedDate.getMonth()] || 'DEC';
      const dayLabel = String(parsedDate.getDate()).padStart(2, '0');
      const dateFull = parsedDate.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      const capacity = input.genAlloc + input.premAlloc + input.vipAlloc;
      const newEvent: EventItem = {
        id: input.id || `evt-${Date.now()}`,
        title: input.title.trim() || 'Untitled Event',
        category: input.category,
        dateShort: `${parsedDate.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: '2-digit',
          month: 'short',
        })} · ${input.startTime} IST`,
        monthLabel,
        dayLabel,
        timeShort: `${input.startTime} IST`,
        timeRange: `${input.startTime} IST onwards`,
        dateFull,
        city: input.city || 'Bengaluru',
        venue: input.venue.trim() || 'Convention Centre',
        fullAddress: input.fullAddress.trim() || `${input.venue}, ${input.city}`,
        organizer: user.orgName || 'SaaSBoomi Community',
        organizerInitials: 'SB',
        organizerEventsCount: 43,
        priceFrom: input.genPrice,
        isFree: input.genPrice === 0,
        image: input.image || IMAGES.techSummit,
        imageAlt: input.title,
        isFeatured: input.status === 'published',
        dateBucket: 'month',
        description: input.description,
        highlights: [
          'Instant Eventify QR-code gate pass',
          'Seamless UPI, Card & Net Banking checkout',
          input.format,
          input.cancellationPolicy,
        ],
        speakers: INITIAL_EVENTS[0].speakers,
        schedule: [
          {
            time: `${input.startTime} – Opening`,
            title: 'Doors Open & QR Pass Verification',
            location: `${input.venue} · Main Entrance`,
          },
        ],
        tiers: [
          {
            id: 'gen',
            name: 'General Admission',
            description: 'Standard event access',
            price: input.genPrice,
            remaining: input.genAlloc,
            total: input.genAlloc,
            sold: 0,
            badgeTone: 'success',
          },
          {
            id: 'prem',
            name: 'Premium Pass',
            description: 'Priority seating & breakout sessions',
            price: input.premPrice,
            remaining: input.premAlloc,
            total: input.premAlloc,
            sold: 0,
            badgeTone: 'primary',
          },
          {
            id: 'vip',
            name: 'VIP Lounge Pass',
            description: 'VIP hospitality & speaker networking',
            price: input.vipPrice,
            remaining: input.vipAlloc,
            total: input.vipAlloc,
            sold: 0,
            badgeTone: 'accent',
          },
        ],
        status: input.status,
        soldCount: 0,
        capacity,
        revenue: 0,
        format: input.format,
        maxTicketsPerUser: input.maxTicketsPerUser,
        visibility: input.visibility,
        cancellationPolicy: input.cancellationPolicy,
      };

      setEvents((prev) => {
        const exists = prev.some((e) => e.id === newEvent.id);
        if (exists) {
          return prev.map((e) => (e.id === newEvent.id ? newEvent : e));
        }
        return [newEvent, ...prev];
      });

      showToast(
        input.status === 'published'
          ? `Published "${newEvent.title}" to Eventify`
          : `Saved "${newEvent.title}" as draft`
      );
      return newEvent;
    },
    [showToast, user.orgName]
  );

  const downloadTicketPass = useCallback(
    (booking: BookingRecord) => {
      const content = [
        'EVENTIFY E-TICKET PASS',
        '====================================',
        `Booking ID: ${booking.id}`,
        `Event:      ${booking.eventTitle}`,
        `Date:       ${booking.eventDateLine}`,
        `Attendee:   ${booking.attendeeName} (${booking.attendeeEmail})`,
        `Tickets:    ${booking.ticketSummary}`,
        `Amount:     ₹${booking.totalAmount.toLocaleString('en-IN')}`,
        `Status:     ${booking.status}`,
        '====================================',
        'Present this pass or QR code at the venue gate.',
      ].join('\n');

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${booking.id}-ticket.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Downloading ticket ${booking.id}`);
    },
    [showToast]
  );

  const downloadCalendarIcs = useCallback(
    (booking: BookingRecord) => {
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Eventify//Event Pass//EN',
        'BEGIN:VEVENT',
        `UID:${booking.id}@eventify.in`,
        'DTSTAMP:20261201T090000Z',
        'DTSTART:20261212T040000Z',
        'DTEND:20261212T123000Z',
        `SUMMARY:${booking.eventTitle}`,
        `LOCATION:${booking.eventVenueShort}`,
        `DESCRIPTION:Booking ID ${booking.id} - ${booking.ticketSummary}`,
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');

      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${booking.id}.ics`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Added event to your calendar (.ics)');
    },
    [showToast]
  );

  const downloadCsv = useCallback(
    (filename: string, rows: string[][]) => {
      const csv = rows
        .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Exported ${filename}`);
    },
    [showToast]
  );

  return (
    <EventifyContext.Provider
      value={{
        path,
        navigate,
        events,
        bookings,
        activities,
        savedEventIds,
        followedOrganizers,
        checkoutDraft,
        exploreFilters,
        setExploreFilters,
        user,
        authModal,
        openAuthModal,
        closeAuthModal,
        signInAs,
        signOut,
        toggleSaveEvent,
        toggleFollowOrganizer,
        startCheckout,
        completeBooking,
        checkInBooking,
        createOrUpdateEvent,
        toastMessage,
        showToast,
        downloadTicketPass,
        downloadCalendarIcs,
        downloadCsv,
      }}
    >
      {children}
    </EventifyContext.Provider>
  );
};

export function useEventify() {
  const ctx = useContext(EventifyContext);
  if (!ctx) throw new Error('useEventify must be used within EventifyProvider');
  return ctx;
}
