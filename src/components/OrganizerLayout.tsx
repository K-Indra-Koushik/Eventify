import React, { useState } from 'react';
import { useEventify } from '../context/EventifyContext';
import { ResilientImage } from './ResilientImage';
import { IMAGES } from '../data/seedData';

export type OrganizerSection =
  | 'overview'
  | 'events'
  | 'create'
  | 'bookings'
  | 'attendees'
  | 'tickets'
  | 'scanner'
  | 'payments'
  | 'analytics';

interface OrganizerLayoutProps {
  active: OrganizerSection;
  headerContent?: React.ReactNode;
  children: React.ReactNode;
}

export const OrganizerLayout: React.FC<OrganizerLayoutProps> = ({
  active,
  headerContent,
  children,
}) => {
  const { navigate, showToast, bookings, user } = useEventify();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const navItems: Array<{
    key: OrganizerSection;
    label: string;
    icon: string;
    to: string;
  }> = [
    { key: 'overview', label: 'Overview', icon: 'dashboard', to: '/organizer' },
    { key: 'events', label: 'My Events', icon: 'event', to: '/organizer/events' },
    { key: 'create', label: 'Create Event', icon: 'add_box', to: '/organizer/create' },
    {
      key: 'bookings',
      label: 'Bookings',
      icon: 'receipt_long',
      to: '/organizer#recent-bookings',
    },
    { key: 'attendees', label: 'Attendees', icon: 'groups', to: '/organizer/attendees' },
    {
      key: 'tickets',
      label: 'Ticket Management',
      icon: 'local_activity',
      to: '/organizer/create#tickets',
    },
    { key: 'scanner', label: 'QR Scanner', icon: 'qr_code_scanner', to: '/organizer/scanner' },
    {
      key: 'payments',
      label: 'Payments',
      icon: 'payments',
      to: '/organizer/analytics#payouts',
    },
    { key: 'analytics', label: 'Analytics', icon: 'analytics', to: '/organizer/analytics' },
  ];

  const handleNav = (to: string) => {
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <div className="min-h-screen flex bg-light-background">
      {/* Persistent Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 min-h-screen bg-light-surface border-r border-light-outline-variant">
        <div className="h-[72px] px-lg flex items-center justify-between border-b border-light-outline-variant">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-sm whitespace-nowrap"
          >
            <div className="w-8 h-8 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                confirmation_number
              </span>
            </div>
            <span className="font-headline text-headline-sm text-light-on-surface">Eventify</span>
          </button>
          <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container">
            Organizer
          </span>
        </div>

        <nav aria-label="Organizer Navigation" className="flex-1 p-md flex flex-col gap-xs">
          {navItems.map((item) => {
            const isCurrent = active === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNav(item.to)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`flex items-center gap-md px-md py-sm rounded-md font-label text-label-lg text-left transition-colors whitespace-nowrap ${
                  isCurrent
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="flex items-center gap-md px-md py-sm rounded-md text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-lg text-left whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              settings
            </span>
            <span>Settings</span>
          </button>
        </nav>

        <div className="p-md border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="w-full flex items-center gap-sm px-md py-sm rounded-md border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-md"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              open_in_new
            </span>
            <span>Public Website</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-[72px] bg-light-surface border-b border-light-outline-variant px-md md:px-xl flex items-center justify-between gap-md">
          <div className="flex items-center gap-md flex-1 min-w-0">
            <button
              type="button"
              aria-label="Toggle sidebar"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-10 h-10 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
            {headerContent}
          </div>

          <div className="flex items-center gap-sm shrink-0 relative">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative w-10 h-10 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                notifications
              </span>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-light-accent" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-12 w-72 bg-light-surface border border-light-outline-variant rounded-lg shadow-lg p-md z-50 flex flex-col gap-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface">
                    Recent Bookings
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-body-sm text-light-primary hover:underline"
                  >
                    Close
                  </button>
                </div>
                {bookings.slice(0, 3).map((b) => (
                  <div
                    key={b.id}
                    className="p-sm rounded-md bg-light-background border border-light-outline-variant"
                  >
                    <p className="font-label text-label-sm text-light-on-surface truncate">
                      {b.attendeeName} · {b.ticketSummary}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {b.eventTitle}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              aria-label="Help"
              onClick={() => showToast('Organizer guide: use QR Scanner for instant gate check-in')}
              className="hidden sm:flex w-10 h-10 rounded-md border border-light-outline-variant items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                help
              </span>
            </button>

            <div className="flex items-center gap-sm pl-sm border-l border-light-outline-variant">
              <ResilientImage
                src={user.avatar || IMAGES.avatarRohan}
                alt="Rohan Kulkarni"
                className="w-9 h-9 rounded-full object-cover"
                fallbackIcon="person"
              />
              <div className="hidden md:block">
                <p className="font-label text-label-md text-light-on-surface leading-tight">
                  Rohan Kulkarni
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-tight">
                  SaaSBoomi Org
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-light-surface border-b border-light-outline-variant p-md">
            <nav className="grid grid-cols-2 gap-sm">
              <button
                type="button"
                onClick={() => handleNav('/organizer')}
                className={`text-left px-md py-sm rounded-md font-label text-label-md ${
                  active === 'overview'
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-background text-light-on-surface'
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => handleNav('/organizer/events')}
                className={`text-left px-md py-sm rounded-md font-label text-label-md ${
                  active === 'events'
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-background text-light-on-surface'
                }`}
              >
                My Events
              </button>
              <button
                type="button"
                onClick={() => handleNav('/organizer/create')}
                className={`text-left px-md py-sm rounded-md font-label text-label-md ${
                  active === 'create'
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-background text-light-on-surface'
                }`}
              >
                Create Event
              </button>
              <button
                type="button"
                onClick={() => handleNav('/organizer/attendees')}
                className={`text-left px-md py-sm rounded-md font-label text-label-md ${
                  active === 'attendees'
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-background text-light-on-surface'
                }`}
              >
                Attendees
              </button>
              <button
                type="button"
                onClick={() => handleNav('/organizer/scanner')}
                className={`text-left px-md py-sm rounded-md font-label text-label-md ${
                  active === 'scanner'
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-background text-light-on-surface'
                }`}
              >
                QR Scanner
              </button>
              <button
                type="button"
                onClick={() => handleNav('/organizer/analytics')}
                className={`text-left px-md py-sm rounded-md font-label text-label-md ${
                  active === 'analytics'
                    ? 'bg-light-primary-container text-light-on-primary-container'
                    : 'bg-light-background text-light-on-surface'
                }`}
              >
                Analytics
              </button>
            </nav>
          </div>
        )}

        {children}
      </div>

      {/* Organizer Settings Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="org-settings-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/50 p-md"
        >
          <div className="w-full max-w-md bg-light-surface border border-light-outline-variant rounded-xl shadow-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 id="org-settings-title" className="font-headline text-headline-sm text-light-on-surface">
                Organizer Workspace Settings
              </h2>
              <button
                type="button"
                aria-label="Close settings"
                onClick={() => setSettingsOpen(false)}
                className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="flex flex-col gap-sm">
              <div className="p-md rounded-md bg-light-background border border-light-outline-variant">
                <p className="font-label text-label-md text-light-on-surface">Organization</p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  SaaSBoomi Community (Verified)
                </p>
              </div>
              <div className="p-md rounded-md bg-light-background border border-light-outline-variant">
                <p className="font-label text-label-md text-light-on-surface">Payout Bank Account</p>
                <p className="font-mono text-mono-md text-light-on-surface-variant">
                  HDFC Bank •••• 4821 · T+1 INR Settlement
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-sm pt-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => {
                  setSettingsOpen(false);
                  showToast('Workspace settings saved');
                }}
                className="px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
