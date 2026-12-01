import React, { useState } from 'react';
import { useEventify } from '../context/EventifyContext';

export const AuthModal: React.FC = () => {
  const { authModal, closeAuthModal, signInAs } = useEventify();
  const [role, setRole] = useState<'attendee' | 'organizer'>('attendee');
  const [name, setName] = useState('Aarav Mehta');
  const [email, setEmail] = useState('aarav.mehta@example.in');

  if (!authModal) return null;

  const isSignup = authModal === 'signup';

  const handleRoleChange = (nextRole: 'attendee' | 'organizer') => {
    setRole(nextRole);
    if (nextRole === 'organizer') {
      setName('Rohan Kulkarni');
      setEmail('rohan@saasboomi.org');
    } else {
      setName('Aarav Mehta');
      setEmail('aarav.mehta@example.in');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInAs(role, name, email);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/50 p-md"
    >
      <div className="w-full max-w-md bg-light-surface border border-light-outline-variant rounded-xl shadow-lg p-lg flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                confirmation_number
              </span>
            </div>
            <h2 id="auth-modal-title" className="font-headline text-headline-sm text-light-on-surface">
              {isSignup ? 'Create Eventify Account' : 'Sign in to Eventify'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={closeAuthModal}
            className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-xs p-xs rounded-lg bg-light-surface-container">
          <button
            type="button"
            onClick={() => handleRoleChange('attendee')}
            className={`py-sm px-md rounded-md font-label text-label-md transition-colors whitespace-nowrap ${
              role === 'attendee'
                ? 'bg-light-surface text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Attendee
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('organizer')}
            className={`py-sm px-md rounded-md font-label text-label-md transition-colors whitespace-nowrap ${
              role === 'organizer'
                ? 'bg-light-surface text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Event Organizer
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-light-on-surface">Full Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-0"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-light-on-surface">Email Address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-md py-sm rounded-md bg-light-background border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-0"
            />
          </label>
          <button
            type="submit"
            className="w-full min-h-11 px-lg py-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
          >
            {isSignup
              ? `Continue as ${role === 'organizer' ? 'Organizer' : 'Attendee'}`
              : `Sign In as ${role === 'organizer' ? 'Organizer' : 'Attendee'}`}
          </button>
        </form>
      </div>
    </div>
  );
};
