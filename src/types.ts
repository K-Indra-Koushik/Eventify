export type EventCategory =
  | 'Technology'
  | 'Music'
  | 'Workshops'
  | 'Business'
  | 'Arts'
  | 'Sports'
  | 'Education';

export interface TicketTier {
  id: 'gen' | 'prem' | 'vip';
  name: string;
  description: string;
  price: number;
  remaining: number;
  total: number;
  sold: number;
  badgeTone?: 'success' | 'primary' | 'accent';
}

export interface Speaker {
  name: string;
  role: string;
  avatar: string;
}

export interface ScheduleSlot {
  time: string;
  title: string;
  location: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  dateShort: string;
  monthLabel: string;
  dayLabel: string;
  timeShort: string;
  timeRange: string;
  dateFull: string;
  city: string;
  venue: string;
  fullAddress: string;
  organizer: string;
  organizerInitials: string;
  organizerEventsCount: number;
  priceFrom: number;
  isFree: boolean;
  image: string;
  imageAlt: string;
  isFeatured?: boolean;
  isTrending?: boolean;
  isUpcomingNear?: boolean;
  trendingBadge?: string;
  remainingLabel?: string;
  dateBucket: 'weekend' | 'month';
  description: string;
  highlights: string[];
  speakers: Speaker[];
  schedule: ScheduleSlot[];
  tiers: TicketTier[];
  status: 'published' | 'draft' | 'completed';
  soldCount: number;
  capacity: number;
  revenue: number;
  format?: string;
  maxTicketsPerUser?: number;
  visibility?: string;
  cancellationPolicy?: string;
}

export interface BookingRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDateLine: string;
  eventShortDate: string;
  eventVenueShort: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string;
  ticketSummary: string;
  primaryTier: 'General' | 'Premium' | 'VIP';
  ticketCount: number;
  subtotal: number;
  fee: number;
  gst: number;
  totalAmount: number;
  paymentMethod: 'UPI' | 'Card' | 'Net Banking' | 'Wallet' | 'Free';
  status: 'Confirmed' | 'Checked In' | 'Attended' | 'Cancelled · Refunded';
  checkInStatus: 'Pending' | 'Checked In';
  checkInTime?: string;
  gate?: string;
  bucket: 'upcoming' | 'past' | 'cancelled';
  createdAt: number;
}

export interface CheckoutDraft {
  eventId: string;
  counts: {
    gen: number;
    prem: number;
    vip: number;
  };
  subtotal: number;
  totalTickets: number;
}

export interface ActivityItem {
  id: string;
  text: string;
  meta: string;
  tone: 'success' | 'primary' | 'accent';
}

export interface UserSession {
  loggedIn: boolean;
  role: 'attendee' | 'organizer';
  name: string;
  initials: string;
  email: string;
  orgName: string;
  avatar?: string;
}
