/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AuthModal } from './components/AuthModal';
import { Toast } from './components/Toast';
import { EventifyProvider, useEventify } from './context/EventifyContext';
import { AttendeeManagementPage } from './pages/AttendeeManagementPage';
import { BookingSuccessPage } from './pages/BookingSuccessPage';
import { CreateEventWizardPage } from './pages/CreateEventWizardPage';
import { EventAnalyticsPage } from './pages/EventAnalyticsPage';
import { EventDetailsPage } from './pages/EventDetailsPage';
import { ExploreEventsPage } from './pages/ExploreEventsPage';
import { LandingPage } from './pages/LandingPage';
import { MyTicketsPage } from './pages/MyTicketsPage';
import { OrganizerMyEventsPage } from './pages/OrganizerMyEventsPage';
import { OrganizerOverviewPage } from './pages/OrganizerOverviewPage';
import { QrScannerPage } from './pages/QrScannerPage';
import { TicketBookingPage } from './pages/TicketBookingPage';

const AppRouter: React.FC = () => {
  const { path } = useEventify();

  if (path === '/explore') {
    return <ExploreEventsPage />;
  }
  if (path.startsWith('/events/')) {
    const eventId = path.replace('/events/', '');
    return <EventDetailsPage eventId={eventId} />;
  }
  if (path.startsWith('/booking/')) {
    const eventId = path.replace('/booking/', '');
    return <TicketBookingPage eventId={eventId} />;
  }
  if (path.startsWith('/booking-success/')) {
    const bookingId = path.replace('/booking-success/', '');
    return <BookingSuccessPage bookingId={bookingId} />;
  }
  if (path === '/my-tickets') {
    return <MyTicketsPage />;
  }
  if (path === '/organizer') {
    return <OrganizerOverviewPage />;
  }
  if (path === '/organizer/events') {
    return <OrganizerMyEventsPage />;
  }
  if (path === '/organizer/create') {
    return <CreateEventWizardPage />;
  }
  if (path === '/organizer/attendees') {
    return <AttendeeManagementPage />;
  }
  if (path === '/organizer/scanner') {
    return <QrScannerPage />;
  }
  if (path === '/organizer/analytics') {
    return <EventAnalyticsPage />;
  }

  return <LandingPage />;
};

export default function App() {
  return (
    <EventifyProvider>
      <AppRouter />
      <AuthModal />
      <Toast />
    </EventifyProvider>
  );
}
