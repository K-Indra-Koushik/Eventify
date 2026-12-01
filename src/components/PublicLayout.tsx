import React, { useState } from 'react';
import { useEventify } from '../context/EventifyContext';

interface PublicLayoutProps {
  activeNav?: 'home' | 'explore' | 'categories' | 'tickets' | 'organizers';
  showUserChip?: boolean;
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({
  activeNav = 'home',
  showUserChip = false,
  children,
}) => {
  const { path, navigate, openAuthModal, user } = useEventify();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (to: string) => {
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation Shell */}
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-md md:px-lg h-[72px] flex items-center justify-between gap-lg">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleLink('/')}
            className="flex items-center gap-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-md whitespace-nowrap"
          >
            <div className="w-9 h-9 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                confirmation_number
              </span>
            </div>
            <span className="font-headline text-headline-sm text-light-on-surface tracking-tight">
              Eventify
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-xl">
            <button
              type="button"
              onClick={() => handleLink('/explore')}
              className={`font-label text-label-lg transition-colors py-xs whitespace-nowrap shrink-0 ${
                activeNav === 'explore'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Explore Events
            </button>
            <button
              type="button"
              onClick={() => handleLink(path === '/' ? '/#categories' : '/explore#filters')}
              className={`font-label text-label-lg transition-colors py-xs whitespace-nowrap shrink-0 ${
                activeNav === 'categories'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              Categories
            </button>
            <button
              type="button"
              onClick={() => handleLink('/my-tickets')}
              className={`font-label text-label-lg transition-colors py-xs whitespace-nowrap shrink-0 ${
                activeNav === 'tickets'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              My Tickets
            </button>
            <button
              type="button"
              onClick={() => handleLink(path === '/' ? '/#organizers' : '/organizer')}
              className={`font-label text-label-lg transition-colors py-xs whitespace-nowrap shrink-0 ${
                activeNav === 'organizers'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              For Organizers
            </button>
          </nav>

          {/* Right Auth / User Zone */}
          {showUserChip ? (
            <div className="flex items-center gap-sm shrink-0">
              <button
                type="button"
                onClick={() => handleLink('/organizer')}
                className="hidden sm:inline-flex items-center gap-xs px-md py-xs rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container whitespace-nowrap shrink-0"
              >
                Organizer Studio
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="flex items-center gap-sm shrink-0 rounded-md hover:bg-light-surface-container px-xs py-xs"
              >
                <div className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center font-label text-label-md">
                  {user.initials}
                </div>
                <span className="hidden sm:inline font-label text-label-md text-light-on-surface whitespace-nowrap">
                  {user.name}
                </span>
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-sm shrink-0">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-10 rounded-md bg-transparent text-light-on-surface-variant font-label text-label-lg transition-colors hover:bg-light-surface-container hover:text-light-on-surface whitespace-nowrap shrink-0"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('signup')}
                className="inline-flex items-center justify-center gap-sm px-lg py-sm min-h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg transition-opacity hover:opacity-95 whitespace-nowrap shrink-0"
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-light-surface border-t border-light-outline-variant px-md py-md">
            <nav className="flex flex-col gap-sm">
              <button
                type="button"
                onClick={() => handleLink('/explore')}
                className={`text-left px-md py-sm rounded-md font-label text-label-lg ${
                  activeNav === 'explore'
                    ? 'text-light-primary bg-light-primary-container/40'
                    : 'text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                Explore Events
              </button>
              <button
                type="button"
                onClick={() => handleLink('/explore#filters')}
                className="text-left px-md py-sm rounded-md font-label text-label-lg text-light-on-surface-variant hover:bg-light-surface-container"
              >
                Categories
              </button>
              <button
                type="button"
                onClick={() => handleLink('/my-tickets')}
                className={`text-left px-md py-sm rounded-md font-label text-label-lg ${
                  activeNav === 'tickets'
                    ? 'text-light-primary bg-light-primary-container/40'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                My Tickets
              </button>
              <button
                type="button"
                onClick={() => handleLink('/organizer')}
                className="text-left px-md py-sm rounded-md font-label text-label-lg text-light-on-surface-variant hover:bg-light-surface-container"
              >
                For Organizers
              </button>
              <div className="grid grid-cols-2 gap-sm pt-sm border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal('login');
                  }}
                  className="px-md py-sm rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal('signup');
                  }}
                  className="px-md py-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg"
                >
                  Sign Up
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <div className="flex-1 flex flex-col">{children}</div>

      {/* Footer */}
      {path === '/' ? (
        <footer className="bg-light-surface border-t border-light-outline-variant">
          <div className="max-w-[1280px] mx-auto px-md md:px-lg py-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-xl pb-xl border-b border-light-outline-variant">
              <div className="md:col-span-4 flex flex-col gap-md">
                <div className="flex items-center gap-sm">
                  <div className="w-8 h-8 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      confirmation_number
                    </span>
                  </div>
                  <span className="font-headline text-headline-sm text-light-on-surface">
                    Eventify
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                  Modern event discovery, seamless INR ticketing, and organizer analytics built for
                  unforgettable live experiences.
                </p>
              </div>

              <div className="md:col-span-2 flex flex-col gap-sm items-start">
                <h3 className="font-label text-label-lg text-light-on-surface">Discover</h3>
                <button
                  type="button"
                  onClick={() => handleLink('/#featured')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Featured Events
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/#categories')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Categories
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/#trending')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Trending Now
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/#upcoming')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Near You
                </button>
              </div>

              <div className="md:col-span-3 flex flex-col gap-sm items-start">
                <h3 className="font-label text-label-lg text-light-on-surface">For Organizers</h3>
                <button
                  type="button"
                  onClick={() => handleLink('/organizer/create')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Create an Event
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/organizer/scanner')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  QR Check-in App
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/organizer')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Organizer Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/organizer/analytics')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Analytics Suite
                </button>
              </div>

              <div className="md:col-span-3 flex flex-col gap-sm items-start">
                <h3 className="font-label text-label-lg text-light-on-surface">Support &amp; Legal</h3>
                <button
                  type="button"
                  onClick={() => handleLink('/explore')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Explore Events
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/my-tickets')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  My Tickets
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/organizer/attendees')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Attendee Check-in
                </button>
                <button
                  type="button"
                  onClick={() => handleLink('/organizer/events')}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Manage Events
                </button>
              </div>
            </div>

            <div className="pt-lg flex flex-col sm:flex-row items-center justify-between gap-md">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                © 2026 Eventify Technologies Pvt. Ltd. All rights reserved.
              </p>
              <div className="flex items-center gap-md">
                <button
                  type="button"
                  aria-label="Eventify Community"
                  onClick={() => handleLink('/explore')}
                  className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    public
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Organizer Portal"
                  onClick={() => handleLink('/organizer')}
                  className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    share
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="My Tickets"
                  onClick={() => handleLink('/my-tickets')}
                  className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    mail
                  </span>
                </button>
              </div>
            </div>
          </div>
        </footer>
      ) : (
        <footer className="bg-light-surface border-t border-light-outline-variant mt-2xl">
          <div className="max-w-[1280px] mx-auto px-md md:px-lg py-xl flex flex-col sm:flex-row items-center justify-between gap-md">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              © 2026 Eventify Technologies Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-lg">
              <button
                type="button"
                onClick={() => handleLink('/')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleLink('/explore')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
              >
                Explore
              </button>
              <button
                type="button"
                onClick={() => handleLink('/my-tickets')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
              >
                My Tickets
              </button>
              <button
                type="button"
                onClick={() => handleLink('/organizer')}
                className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
              >
                Organizer Studio
              </button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
