import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useEventify } from '../context/EventifyContext';
import { BookingRecord } from '../types';

interface TicketBookingPageProps {
  eventId: string;
}

export const TicketBookingPage: React.FC<TicketBookingPageProps> = ({ eventId }) => {
  const {
    events,
    checkoutDraft,
    completeBooking,
    navigate,
    showToast,
    user,
  } = useEventify();

  const event = useMemo(
    () => events.find((e) => e.id === (checkoutDraft?.eventId || eventId)) || events[0],
    [events, checkoutDraft, eventId]
  );

  const [fullName, setFullName] = useState(user.name || 'Aarav Mehta');
  const [email, setEmail] = useState(user.email || 'aarav.mehta@example.in');
  const [phone, setPhone] = useState('+91 98450 12345');
  const [payMethod, setPayMethod] = useState<'upi' | 'card' | 'netbanking' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState('aarav@okicici');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [bank, setBank] = useState('HDFC Bank');
  const [wallet, setWallet] = useState('Amazon Pay Balance');
  const [formError, setFormError] = useState<string | null>(null);

  if (!event) return null;

  const counts = checkoutDraft?.counts || { gen: 2, prem: 0, vip: 0 };
  const totalTickets = counts.gen + counts.prem + counts.vip;

  const genTier = event.tiers.find((t) => t.id === 'gen');
  const premTier = event.tiers.find((t) => t.id === 'prem');
  const vipTier = event.tiers.find((t) => t.id === 'vip');

  const subtotal =
    counts.gen * (genTier?.price ?? 0) +
    counts.prem * (premTier?.price ?? 0) +
    counts.vip * (vipTier?.price ?? 0);

  const fee = subtotal > 0 ? totalTickets * 60 : 0;
  const gst = subtotal > 0 ? Number((fee * 0.18).toFixed(2)) : 0;
  const total = Number((subtotal + fee + gst).toFixed(2));

  const summaryParts: string[] = [];
  if (counts.gen > 0) summaryParts.push(`${genTier?.name || 'General Admission'} × ${counts.gen}`);
  if (counts.prem > 0) summaryParts.push(`${premTier?.name || 'Premium Pass'} × ${counts.prem}`);
  if (counts.vip > 0) summaryParts.push(`${vipTier?.name || 'VIP Lounge'} × ${counts.vip}`);

  const fmt = (n: number) =>
    `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !email.includes('@') || !phone.trim()) {
      setFormError('Please fill in a valid name, email address, and mobile number.');
      showToast('Please complete attendee details');
      return;
    }
    setFormError(null);

    const methodMap: Record<typeof payMethod, BookingRecord['paymentMethod']> = {
      upi: 'UPI',
      card: 'Card',
      netbanking: 'Net Banking',
      wallet: 'Wallet',
    };

    const booking = completeBooking({
      attendeeName: fullName,
      attendeeEmail: email,
      attendeePhone: phone,
      paymentMethod: methodMap[payMethod],
    });

    if (booking) {
      navigate(`/booking-success/${booking.id}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      {/* Focused Task-Flow Header */}
      <header className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1120px] mx-auto px-md md:px-lg h-[72px] flex items-center justify-between gap-md">
          <button
            type="button"
            onClick={() => navigate(`/events/${event.id}`)}
            className="inline-flex items-center gap-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Event</span>
          </button>

          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                confirmation_number
              </span>
            </div>
            <span className="font-headline text-headline-sm text-light-on-surface whitespace-nowrap">
              Eventify Checkout
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-xs text-light-on-surface whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px] text-light-success" aria-hidden="true">
              lock
            </span>
            <span className="font-label text-label-md">256-bit SSL Secure</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1120px] w-full mx-auto px-md md:px-lg py-xl">
        {/* 5-Step Booking Progress Indicator */}
        <nav
          aria-label="Checkout Steps"
          className="bg-light-surface border border-light-outline-variant rounded-lg p-md mb-xl"
        >
          <ol className="grid grid-cols-2 sm:grid-cols-5 gap-sm">
            <li className="flex items-center gap-xs text-light-on-surface">
              <span className="w-6 h-6 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center font-label text-label-sm">
                1
              </span>
              <span className="font-label text-label-md">Tickets</span>
            </li>
            <li className="flex items-center gap-xs text-light-on-surface">
              <span className="w-6 h-6 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center font-label text-label-sm">
                2
              </span>
              <span className="font-label text-label-md">Attendee Info</span>
            </li>
            <li className="flex items-center gap-xs text-light-on-surface">
              <span className="w-6 h-6 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center font-label text-label-sm">
                3
              </span>
              <span className="font-label text-label-md">Review</span>
            </li>
            <li className="flex items-center gap-xs text-light-primary">
              <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm">
                4
              </span>
              <span className="font-label text-label-md">Payment</span>
            </li>
            <li className="flex items-center gap-xs text-light-on-surface-variant">
              <span className="w-6 h-6 rounded-full bg-light-surface-container text-light-on-surface-variant flex items-center justify-center font-label text-label-sm">
                5
              </span>
              <span className="font-label text-label-md">Confirmation</span>
            </li>
          </ol>
        </nav>

        <form onSubmit={handlePay} className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left Column: Attendee Info + Payment Method */}
          <div className="lg:col-span-7 flex flex-col gap-lg">
            {/* Attendee Summary Card */}
            <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
              <div className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Attendee Information
                </h2>
                <span className="font-label text-label-sm text-light-on-success-container bg-light-success-container px-sm py-xs rounded-full">
                  Verified
                </span>
              </div>

              {formError && (
                <div className="p-sm rounded-md bg-light-error-container text-light-on-error-container font-body text-body-sm">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-light-on-surface">Full Name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-xs sm:col-span-2">
                  <span className="font-label text-label-md text-light-on-surface">
                    WhatsApp / Mobile Number (for QR Ticket)
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
              </div>
            </section>

            {/* Step 4: Payment Method (Indian Market) */}
            <section className="bg-light-surface border border-light-outline-variant rounded-lg p-lg flex flex-col gap-md">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Select Payment Method
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm">
                {[
                  { id: 'upi', label: 'UPI', icon: 'qr_code_2' },
                  { id: 'card', label: 'Cards', icon: 'credit_card' },
                  { id: 'netbanking', label: 'Net Banking', icon: 'account_balance' },
                  { id: 'wallet', label: 'Wallets', icon: 'account_balance_wallet' },
                ].map((tab) => {
                  const active = payMethod === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPayMethod(tab.id as typeof payMethod)}
                      className={`p-sm rounded-md flex flex-col items-center gap-xs transition-colors ${
                        active
                          ? 'border-2 border-light-primary bg-light-primary-container/30 text-light-on-surface'
                          : 'border border-light-outline-variant bg-light-background text-light-on-surface-variant hover:border-light-primary'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          active ? 'text-light-primary' : ''
                        }`}
                        aria-hidden="true"
                      >
                        {tab.icon}
                      </span>
                      <span className="font-label text-label-md">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {payMethod === 'upi' && (
                <div className="p-md rounded-lg bg-light-background border border-light-outline-variant flex flex-col gap-md">
                  <p className="font-body text-body-md text-light-on-surface">
                    Pay instantly via Google Pay, PhonePe, Paytm, or BHIM UPI
                  </p>
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Enter UPI ID
                    </span>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="aarav@okicici"
                      className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </label>
                </div>
              )}

              {payMethod === 'card' && (
                <div className="p-md rounded-lg bg-light-background border border-light-outline-variant flex flex-col gap-md">
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Card Number
                    </span>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4532 •••• •••• 8910"
                      className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-md">
                    <label className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">
                        Expiry (MM/YY)
                      </span>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="08/29"
                        className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-xs">
                      <span className="font-label text-label-md text-light-on-surface">CVV</span>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                      />
                    </label>
                  </div>
                </div>
              )}

              {payMethod === 'netbanking' && (
                <div className="p-md rounded-lg bg-light-background border border-light-outline-variant flex flex-col gap-sm">
                  <span className="font-label text-label-md text-light-on-surface">
                    Popular Indian Banks
                  </span>
                  <select
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>State Bank of India (SBI)</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              {payMethod === 'wallet' && (
                <div className="p-md rounded-lg bg-light-background border border-light-outline-variant flex flex-col gap-sm">
                  <span className="font-label text-label-md text-light-on-surface">
                    Select Wallet
                  </span>
                  <select
                    value={wallet}
                    onChange={(e) => setWallet(e.target.value)}
                    className="px-md py-sm rounded-md bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option>Amazon Pay Balance</option>
                    <option>Paytm Wallet</option>
                    <option>PhonePe Wallet</option>
                  </select>
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-lg p-lg shadow-sm flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Order Summary</h2>

            <div className="flex items-center gap-md pb-md border-b border-light-outline-variant">
              <ResilientImage
                src={event.image}
                alt={event.title}
                className="w-16 h-16 rounded-md object-cover shrink-0"
                fallbackLabel={event.title}
              />
              <div className="min-w-0">
                <p className="font-title text-title-md text-light-on-surface truncate">
                  {event.title}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {event.dateShort.split('·')[0].trim()} · {event.venue}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-sm pb-md border-b border-light-outline-variant">
              <div className="flex items-center justify-between gap-sm">
                <span className="font-body text-body-md text-light-on-surface">
                  {summaryParts.join(', ')}
                </span>
                <span className="font-body text-body-md text-light-on-surface tabular-nums shrink-0">
                  {fmt(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Convenience Fee
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  {fmt(fee)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  GST (18% on fee)
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  {fmt(gst)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-title text-title-lg text-light-on-surface">Total Payable</span>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {fmt(total)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-sm px-lg py-sm min-h-11 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                lock
              </span>
              <span className="tabular-nums">
                {total === 0 ? 'Confirm Free Ticket' : `Pay ${fmt(total)}`}
              </span>
            </button>

            <p className="font-body text-body-sm text-light-on-surface-variant text-center">
              Instant QR ticket delivery to your email and WhatsApp after payment.
            </p>
          </aside>
        </form>
      </main>
    </div>
  );
};
